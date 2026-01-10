"""
ICT Trade Assistant - Backend Server
Complete trading assistant with MT5 integration, pattern detection, and real-time alerts
"""

from flask import Flask, jsonify, request
from flask_cors import CORS
from flask_socketio import SocketIO, emit
import MetaTrader5 as mt5
from datetime import datetime, timedelta
import pytz
import numpy as np
import json
import threading
import time

app = Flask(__name__)
CORS(app)
socketio = SocketIO(app, cors_allowed_origins="*")

# Configuration
class Config:
    SYMBOLS = ['EURUSD', 'GBPUSD', 'USDJPY', 'AUDUSD']
    TIMEFRAMES = {
        '1H': mt5.TIMEFRAME_H1,
        '4H': mt5.TIMEFRAME_H4,
        '1D': mt5.TIMEFRAME_D1
    }
    EST_TIMEZONE = pytz.timezone('America/New_York')
    UPDATE_INTERVAL = 5  # seconds
    
config = Config()

# Global state
market_data = {}
alerts = []
settings = {
    'audio_alerts': True,
    'notification_types': ['urgent', 'warning', 'info'],
    'active_symbols': config.SYMBOLS,
    'alert_distance': 10  # pips
}

# MT5 Connection
class MT5Handler:
    def __init__(self):
        self.connected = False
        
    def connect(self):
        """Initialize MT5 connection"""
        try:
            if not mt5.initialize():
                print("MT5 initialization failed")
                return False
        except AttributeError:
            print("MetaTrader5 module not properly installed. Please run: pip install MetaTrader5")
            return False
        
        self.connected = True
        print("MT5 initialized successfully")
        return True
    
    def disconnect(self):
        """Shutdown MT5 connection"""
        try:
            mt5.shutdown()
        except AttributeError:
            print("Warning: MT5 shutdown method not available")
        self.connected = False
    
    def get_current_price(self, symbol):
        """Get current bid/ask prices"""
        if not self.connected:
            return None
        try:
            tick = mt5.symbol_info_tick(symbol)
        except AttributeError:
            # Fallback: try alternative method or return None
            print(f"Warning: symbol_info_tick not available for {symbol}")
            return None
        if tick is None:
            return None
        return {
            'bid': tick.bid,
            'ask': tick.ask,
            'time': datetime.fromtimestamp(tick.time)
        }
    
    def get_rates(self, symbol, timeframe, count=100):
        """Get historical OHLC data"""
        rates = mt5.copy_rates_from(symbol, timeframe, datetime.now(pytz.UTC), count)
        if rates is None:
            return None
        return rates

mt5_handler = MT5Handler()

# Level Calculator
class LevelCalculator:
    @staticmethod
    def get_session_levels(rates, session_start_hour, session_end_hour, timezone='America/New_York'):
        """Calculate high/low for a specific session"""
        tz = pytz.timezone(timezone)
        session_rates = []
        
        for rate in rates:
            dt = datetime.fromtimestamp(rate['time'], tz=tz)
            hour = dt.hour
            
            # Handle overnight sessions (e.g., Asia 18:00-00:00)
            if session_start_hour > session_end_hour:
                if hour >= session_start_hour or hour < session_end_hour:
                    session_rates.append(rate)
            else:
                if session_start_hour <= hour < session_end_hour:
                    session_rates.append(rate)
        
        if not session_rates:
            return None
        
        highs = [r['high'] for r in session_rates]
        lows = [r['low'] for r in session_rates]
        
        return {
            'high': max(highs),
            'low': min(lows),
            'count': len(session_rates)
        }
    
    @staticmethod
    def calculate_key_levels(symbol):
        """Calculate all key levels for a symbol"""
        rates_1h = mt5_handler.get_rates(symbol, mt5.TIMEFRAME_H1, 168)  # 1 week
        rates_1d = mt5_handler.get_rates(symbol, mt5.TIMEFRAME_D1, 10)
        
        if rates_1h is None or rates_1d is None:
            return None
        
        # Current price
        current = mt5_handler.get_current_price(symbol)
        if not current:
            return None
        
        # Previous Day High/Low
        if len(rates_1d) >= 2:
            pdh = rates_1d[-2]['high']
            pdl = rates_1d[-2]['low']
        else:
            pdh = pdl = None
        
        # Monday High/Low (find last Monday)
        now = datetime.now(config.EST_TIMEZONE)
        days_since_monday = (now.weekday() - 0) % 7
        monday_start = now - timedelta(days=days_since_monday)
        
        monday_rates = [r for r in rates_1d if datetime.fromtimestamp(r['time'], tz=config.EST_TIMEZONE).date() == monday_start.date()]
        
        if monday_rates:
            monday_high = max([r['high'] for r in monday_rates])
            monday_low = min([r['low'] for r in monday_rates])
        else:
            monday_high = monday_low = None
        
        # Asia Session (18:00-00:00 EST, last complete session)
        asia_levels = LevelCalculator.get_session_levels(rates_1h, 18, 0)
        
        # London Session (00:00-06:00 EST, last complete session)
        london_levels = LevelCalculator.get_session_levels(rates_1h, 0, 6)
        
        return {
            'symbol': symbol,
            'current_bid': current['bid'],
            'current_ask': current['ask'],
            'monday_high': monday_high,
            'monday_low': monday_low,
            'pdh': pdh,
            'pdl': pdl,
            'asia_high': asia_levels['high'] if asia_levels else None,
            'asia_low': asia_levels['low'] if asia_levels else None,
            'london_high': london_levels['high'] if london_levels else None,
            'london_low': london_levels['low'] if london_levels else None,
            'timestamp': datetime.now(config.EST_TIMEZONE).isoformat()
        }

# Pattern Detector
class PatternDetector:
    @staticmethod
    def detect_liquidity_grab(current_price, level, threshold_pips=5):
        """Detect if price is approaching or grabbing liquidity"""
        pip_value = 0.0001  # for most pairs
        distance = abs(current_price - level)
        distance_pips = distance / pip_value
        
        if distance_pips <= threshold_pips:
            return {
                'detected': True,
                'distance_pips': distance_pips,
                'type': 'approaching'
            }
        return {'detected': False}
    
    @staticmethod
    def detect_judas_swing(rates, session_open_idx):
        """Detect Judas Swing pattern at session open"""
        if session_open_idx >= len(rates) - 5:
            return {'detected': False}
        
        open_candle = rates[session_open_idx]
        next_candles = rates[session_open_idx+1:session_open_idx+5]
        
        # Check for false break above/below open
        initial_high = open_candle['high']
        initial_low = open_candle['low']
        
        broke_high = any(c['high'] > initial_high for c in next_candles[:2])
        reversed_below = any(c['close'] < initial_low for c in next_candles[2:])
        
        broke_low = any(c['low'] < initial_low for c in next_candles[:2])
        reversed_above = any(c['close'] > initial_high for c in next_candles[2:])
        
        if (broke_high and reversed_below):
            return {
                'detected': True,
                'type': 'bearish_judas',
                'description': 'False break above, reversed down'
            }
        elif (broke_low and reversed_above):
            return {
                'detected': True,
                'type': 'bullish_judas',
                'description': 'False break below, reversed up'
            }
        
        return {'detected': False}
    
    @staticmethod
    def detect_fvg(rates, lookback=50):
        """Detect Fair Value Gaps"""
        fvgs = []
        
        for i in range(2, min(lookback, len(rates))):
            candle1 = rates[i-2]
            candle2 = rates[i-1]
            candle3 = rates[i]
            
            # Bullish FVG: candle1 low > candle3 high
            if candle1['low'] > candle3['high']:
                fvgs.append({
                    'type': 'bullish',
                    'top': candle1['low'],
                    'bottom': candle3['high'],
                    'time': datetime.fromtimestamp(candle2['time'])
                })
            
            # Bearish FVG: candle1 high < candle3 low
            elif candle1['high'] < candle3['low']:
                fvgs.append({
                    'type': 'bearish',
                    'top': candle3['low'],
                    'bottom': candle1['high'],
                    'time': datetime.fromtimestamp(candle2['time'])
                })
        
        return fvgs[:5]  # Return latest 5 FVGs
    
    @staticmethod
    def scan_setups(symbol):
        """Scan for all setup types"""
        levels = LevelCalculator.calculate_key_levels(symbol)
        if not levels:
            return []
        
        rates = mt5_handler.get_rates(symbol, mt5.TIMEFRAME_H1, 50)
        if rates is None:
            return []
        
        setups = []
        current_price = levels['current_bid']
        
        # Check proximity to key levels
        level_checks = {
            'Monday High': levels['monday_high'],
            'Monday Low': levels['monday_low'],
            'PDH': levels['pdh'],
            'PDL': levels['pdl'],
            'Asia High': levels['asia_high'],
            'Asia Low': levels['asia_low']
        }
        
        for level_name, level_value in level_checks.items():
            if level_value:
                grab = PatternDetector.detect_liquidity_grab(current_price, level_value, 10)
                if grab['detected']:
                    setups.append({
                        'symbol': symbol,
                        'type': 'Liquidity Grab',
                        'level': level_name,
                        'price': level_value,
                        'distance_pips': grab['distance_pips'],
                        'probability': 'HIGH' if grab['distance_pips'] < 5 else 'MEDIUM',
                        'description': f'Price approaching {level_name} ({level_value:.5f})',
                        'action': 'Watch for rejection or break'
                    })
        
        # Detect FVGs
        fvgs = PatternDetector.detect_fvg(rates)
        for fvg in fvgs[:2]:  # Top 2 FVGs
            setups.append({
                'symbol': symbol,
                'type': 'Fair Value Gap',
                'level': f"{fvg['type'].upper()} FVG",
                'price': f"{fvg['bottom']:.5f}-{fvg['top']:.5f}",
                'probability': 'MEDIUM',
                'description': f"{fvg['type'].capitalize()} FVG zone",
                'action': 'Potential entry zone'
            })
        
        return setups

# Alert Manager
class AlertManager:
    @staticmethod
    def create_alert(alert_type, message, symbol=None):
        """Create and emit a new alert"""
        alert = {
            'id': len(alerts) + 1,
            'type': alert_type,  # 'urgent', 'warning', 'info'
            'message': message,
            'symbol': symbol,
            'time': datetime.now(config.EST_TIMEZONE).strftime('%H:%M'),
            'timestamp': datetime.now(config.EST_TIMEZONE).isoformat()
        }
        
        alerts.append(alert)
        
        # Keep only last 20 alerts
        if len(alerts) > 20:
            alerts.pop(0)
        
        # Emit via WebSocket
        socketio.emit('new_alert', alert)
        
        return alert
    
    @staticmethod
    def check_session_transitions():
        """Check for upcoming session transitions"""
        now = datetime.now(config.EST_TIMEZONE)
        hour = now.hour
        minute = now.minute
        
        session_times = [
            (0, 0, 'London Session'),
            (6, 0, 'NY AM Session'),
            (9, 30, 'NY Open'),
            (12, 0, 'NY Lunch'),
            (13, 30, 'PM Session'),
            (18, 0, 'Asia Session')
        ]
        
        for session_hour, session_minute, session_name in session_times:
            time_until = (session_hour - hour) * 60 + (session_minute - minute)
            
            if time_until == 15:
                AlertManager.create_alert('warning', f'{session_name} opens in 15 minutes')
            elif time_until == 5:
                AlertManager.create_alert('urgent', f'{session_name} opens in 5 minutes')

# Market Context
class MarketContext:
    @staticmethod
    def get_day_context():
        """Get current day trading context"""
        now = datetime.now(config.EST_TIMEZONE)
        day_name = now.strftime('%A')
        
        contexts = {
            'Monday': {
                'phase': 'ACCUMULATION',
                'color': 'blue',
                'tips': ['Range formation', 'Small trades', 'Set weekly highs/lows'],
                'probability': 'Low volatility expected'
            },
            'Tuesday': {
                'phase': 'MANIPULATION',
                'color': 'orange',
                'tips': ['Judas swings', 'Reversal plays', 'Best day to trade'],
                'probability': 'High probability setups'
            },
            'Wednesday': {
                'phase': 'EXPANSION',
                'color': 'green',
                'tips': ['Trend continuation', 'Trade with flow', 'Good for runners'],
                'probability': 'Trending day likely'
            },
            'Thursday': {
                'phase': 'DISTRIBUTION',
                'color': 'green',
                'tips': ['Continuation', 'Take profits', 'Watch for reversals'],
                'probability': 'Profit taking begins'
            },
            'Friday': {
                'phase': 'RETURN TO RANGE',
                'color': 'red',
                'tips': ['Avoid new positions', 'Close trades', 'Range-bound'],
                'probability': 'Low probability, close positions'
            },
            'Saturday': {
                'phase': 'WEEKEND',
                'color': 'gray',
                'tips': ['Market closed', 'Review week', 'Plan ahead'],
                'probability': 'Market closed'
            },
            'Sunday': {
                'phase': 'PRE-MARKET',
                'color': 'gray',
                'tips': ['Market closed', 'Prepare', 'Check calendar'],
                'probability': 'Market closed'
            }
        }
        
        return {
            'day_name': day_name,
            **contexts[day_name],
            'date': now.strftime('%Y-%m-%d'),
            'time': now.strftime('%H:%M:%S')
        }
    
    @staticmethod
    def get_session_progress():
        """Calculate current session progress"""
        now = datetime.now(config.EST_TIMEZONE)
        hour = now.hour
        minute = now.minute
        total_minutes = hour * 60 + minute
        
        sessions = [
            {'name': 'ASIA', 'start': 18*60, 'end': 24*60, 'color': 'blue'},
            {'name': 'ASIA', 'start': 0, 'end': 0, 'color': 'blue'},  # Continues to midnight
            {'name': 'LONDON', 'start': 0, 'end': 6*60, 'color': 'purple'},
            {'name': 'NY AM', 'start': 6*60, 'end': 12*60, 'color': 'green'},
            {'name': 'NY PM', 'start': 12*60, 'end': 18*60, 'color': 'orange'}
        ]
        
        progress = []
        for session in sessions:
            if session['start'] <= total_minutes < session['end']:
                pct = ((total_minutes - session['start']) / (session['end'] - session['start'])) * 100
                progress.append({**session, 'progress': pct, 'is_current': True})
            elif total_minutes >= session['end']:
                progress.append({**session, 'progress': 100, 'is_current': False})
            else:
                progress.append({**session, 'progress': 0, 'is_current': False})
        
        return progress

# Background Tasks
def market_data_updater():
    """Background thread to update market data"""
    while True:
        try:
            if mt5_handler.connected:
                for symbol in settings['active_symbols']:
                    # Update levels
                    levels = LevelCalculator.calculate_key_levels(symbol)
                    if levels:
                        market_data[symbol] = levels
                    
                    # Scan for setups
                    setups = PatternDetector.scan_setups(symbol)
                    market_data[f'{symbol}_setups'] = setups
                
                # Check session transitions
                AlertManager.check_session_transitions()
                
                # Emit update via WebSocket
                socketio.emit('market_update', {
                    'data': market_data,
                    'timestamp': datetime.now(config.EST_TIMEZONE).isoformat()
                })
        
        except Exception as e:
            print(f"Error in market data updater: {e}")
        
        time.sleep(config.UPDATE_INTERVAL)

# API Routes
@app.route('/api/connect', methods=['POST'])
def connect_mt5():
    """Connect to MT5"""
    success = mt5_handler.connect()
    return jsonify({'success': success, 'connected': mt5_handler.connected})

@app.route('/api/disconnect', methods=['POST'])
def disconnect_mt5():
    """Disconnect from MT5"""
    mt5_handler.disconnect()
    return jsonify({'success': True, 'connected': False})

@app.route('/api/status', methods=['GET'])
def get_status():
    """Get connection status"""
    return jsonify({
        'connected': mt5_handler.connected,
        'symbols': settings['active_symbols'],
        'update_interval': config.UPDATE_INTERVAL
    })

@app.route('/api/market-data', methods=['GET'])
def get_market_data():
    """Get current market data for all symbols"""
    return jsonify(market_data)

@app.route('/api/levels/<symbol>', methods=['GET'])
def get_levels(symbol):
    """Get key levels for a specific symbol"""
    levels = LevelCalculator.calculate_key_levels(symbol)
    return jsonify(levels if levels else {'error': 'Unable to fetch levels'})

@app.route('/api/setups', methods=['GET'])
def get_all_setups():
    """Get all detected setups across all symbols"""
    all_setups = []
    for symbol in settings['active_symbols']:
        setups = PatternDetector.scan_setups(symbol)
        all_setups.extend(setups)
    return jsonify(all_setups)

@app.route('/api/context', methods=['GET'])
def get_context():
    """Get market context (day, phase, session)"""
    return jsonify({
        'day': MarketContext.get_day_context(),
        'session': MarketContext.get_session_progress()
    })

@app.route('/api/alerts', methods=['GET'])
def get_alerts():
    """Get all alerts"""
    return jsonify(alerts)

@app.route('/api/alerts/clear', methods=['POST'])
def clear_alerts():
    """Clear all alerts"""
    alerts.clear()
    return jsonify({'success': True})

@app.route('/api/settings', methods=['GET', 'POST'])
def manage_settings():
    """Get or update settings"""
    if request.method == 'POST':
        new_settings = request.json
        settings.update(new_settings)
        return jsonify({'success': True, 'settings': settings})
    return jsonify(settings)

# WebSocket Events
@socketio.on('connect')
def handle_connect():
    """Handle client connection"""
    emit('connection_response', {'status': 'connected'})
    print('Client connected')

@socketio.on('disconnect')
def handle_disconnect():
    """Handle client disconnection"""
    print('Client disconnected')

@socketio.on('request_update')
def handle_update_request():
    """Handle manual update request"""
    emit('market_update', {
        'data': market_data,
        'timestamp': datetime.now(config.EST_TIMEZONE).isoformat()
    })

# Startup
if __name__ == '__main__':
    print("="*60)
    print("ICT TRADE ASSISTANT - Starting Server")
    print("="*60)
    
    # Start background updater
    updater_thread = threading.Thread(target=market_data_updater, daemon=True)
    updater_thread.start()
    
    print("\n📊 Server running on http://localhost:5000")
    print("🔌 WebSocket available for real-time updates")
    print("📡 Connect MT5: POST /api/connect")
    print("\nPress CTRL+C to stop\n")
    
    socketio.run(app, host='0.0.0.0', port=5000, debug=True)