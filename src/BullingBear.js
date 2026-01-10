import React, { useState } from 'react';
import { 
  BarChart3, TrendingUp, Calendar, Eye, Award, Shield, 
  Zap, CheckCircle, ArrowRight, Menu, X, Mail, Github,
  Activity, Target, Layers, Clock, DollarSign, Globe, AlertCircle
} from 'lucide-react';
import { LineChart, Line, AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// LIVE DEMO COMPONENTS FROM YOUR ACTUAL CODE

// 1. Trade Logger Demo
function TradeLoggerDemo({ COLORS }) {
  const [trade, setTrade] = useState({
    pair: 'EUR/USD',
    type: 'BUY',
    lots: '0.10',
    entry: '1.0850',
    sl: '1.0830',
    tp: '1.0900'
  });
  const [logged, setLogged] = useState(false);

  const handleLog = () => {
    setLogged(true);
    setTimeout(() => setLogged(false), 2500);
  };

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="text-xs font-light mb-1 block" style={{ color: COLORS.textMuted }}>Pair</label>
          <select 
            value={trade.pair}
            onChange={(e) => setTrade({...trade, pair: e.target.value})}
            className="w-full px-2 py-1.5 rounded-sm border text-xs font-light"
            style={{ 
              backgroundColor: COLORS.background,
              borderColor: COLORS.border,
              color: COLORS.text
            }}
          >
            <option>EUR/USD</option>
            <option>GBP/USD</option>
            <option>USD/JPY</option>
            <option>XAU/USD</option>
          </select>
        </div>
        <div>
          <label className="text-xs font-light mb-1 block" style={{ color: COLORS.textMuted }}>Type</label>
          <select 
            value={trade.type}
            onChange={(e) => setTrade({...trade, type: e.target.value})}
            className="w-full px-2 py-1.5 rounded-sm border text-xs font-light"
            style={{ 
              backgroundColor: COLORS.background,
              borderColor: COLORS.border,
              color: COLORS.text
            }}
          >
            <option>BUY</option>
            <option>SELL</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <div>
          <label className="text-xs font-light mb-1 block" style={{ color: COLORS.textMuted }}>Lots</label>
          <input 
            type="text"
            value={trade.lots}
            onChange={(e) => setTrade({...trade, lots: e.target.value})}
            className="w-full px-2 py-1.5 rounded-sm border text-xs font-light"
            style={{ 
              backgroundColor: COLORS.background,
              borderColor: COLORS.border,
              color: COLORS.text
            }}
          />
        </div>
        <div>
          <label className="text-xs font-light mb-1 block" style={{ color: COLORS.textMuted }}>Entry</label>
          <input 
            type="text"
            value={trade.entry}
            onChange={(e) => setTrade({...trade, entry: e.target.value})}
            className="w-full px-2 py-1.5 rounded-sm border text-xs font-light"
            style={{ 
              backgroundColor: COLORS.background,
              borderColor: COLORS.border,
              color: COLORS.text
            }}
          />
        </div>
        <div>
          <label className="text-xs font-light mb-1 block" style={{ color: COLORS.textMuted }}>SL</label>
          <input 
            type="text"
            value={trade.sl}
            onChange={(e) => setTrade({...trade, sl: e.target.value})}
            className="w-full px-2 py-1.5 rounded-sm border text-xs font-light"
            style={{ 
              backgroundColor: COLORS.background,
              borderColor: COLORS.border,
              color: COLORS.text
            }}
          />
        </div>
      </div>

      <button
        onClick={handleLog}
        disabled={logged}
        className="w-full py-2.5 rounded-sm border font-light tracking-wide transition-all flex items-center justify-center gap-2"
        style={{ 
          backgroundColor: logged ? COLORS.accent : COLORS.primary,
          borderColor: logged ? COLORS.accent : COLORS.primary,
          color: COLORS.background,
          opacity: logged ? 0.8 : 1
        }}
      >
        {logged ? (
          <>
            <CheckCircle className="w-4 h-4" />
            Trade Logged!
          </>
        ) : (
          <>
            <Activity className="w-4 h-4" />
            Log Trade
          </>
        )}
      </button>

      {logged && (
        <div className="p-2 rounded-sm border-l-2 text-xs font-light animate-pulse"
             style={{ 
               backgroundColor: `${COLORS.primary}10`,
               borderColor: COLORS.primary,
               color: COLORS.text
             }}>
          ✓ {trade.type} {trade.lots} lots {trade.pair} @ {trade.entry}
        </div>
      )}
    </div>
  );
}

// 2. Live Analytics Chart Demo
function AnalyticsDemo({ COLORS }) {
  const performanceData = [
    { date: 'Mon', pnl: 120, equity: 10120 },
    { date: 'Tue', pnl: -45, equity: 10075 },
    { date: 'Wed', pnl: 230, equity: 10305 },
    { date: 'Thu', pnl: 180, equity: 10485 },
    { date: 'Fri', pnl: -80, equity: 10405 },
    { date: 'Sat', pnl: 310, equity: 10715 },
    { date: 'Sun', pnl: 150, equity: 10865 }
  ];

  const stats = [
    { label: 'Win Rate', value: '68%', color: COLORS.accent },
    { label: 'Profit Factor', value: '2.4', color: COLORS.primary }
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-2">
        {stats.map((stat, i) => (
          <div key={i} className="text-center p-2 rounded-sm border" 
               style={{ borderColor: COLORS.border, backgroundColor: COLORS.background }}>
            <div className="text-lg font-serif mb-1" style={{ color: stat.color }}>
              {stat.value}
            </div>
            <div className="text-xs font-light" style={{ color: COLORS.textMuted }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      <div style={{ height: '180px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={performanceData}>
            <defs>
              <linearGradient id="pnlGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={COLORS.primary} stopOpacity={0.3}/>
                <stop offset="95%" stopColor={COLORS.primary} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border} opacity={0.3} />
            <XAxis 
              dataKey="date" 
              stroke={COLORS.textMuted}
              style={{ fontSize: '10px' }}
            />
            <YAxis 
              stroke={COLORS.textMuted}
              style={{ fontSize: '10px' }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: COLORS.card,
                border: `1px solid ${COLORS.border}`,
                borderRadius: '4px',
                fontSize: '11px'
              }}
            />
            <Area 
              type="monotone" 
              dataKey="equity" 
              stroke={COLORS.primary}
              strokeWidth={2}
              fill="url(#pnlGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="text-center text-xs font-light" style={{ color: COLORS.textMuted }}>
        Weekly Equity Curve
      </div>
    </div>
  );
}

// 3. Session Analysis Demo
function SessionAnalysisDemo({ COLORS }) {
  const sessions = [
    { name: 'London', pl: 450, trades: 12, winRate: 75 },
    { name: 'New York', pl: 280, trades: 8, winRate: 62 },
    { name: 'Asian', pl: -120, trades: 5, winRate: 40 }
  ];

  return (
    <div className="space-y-3">
      {sessions.map((session, idx) => (
        <div key={idx} className="p-3 rounded-lg border" 
          style={{ 
            borderColor: COLORS.border, 
            backgroundColor: `${session.pl >= 0 ? COLORS.accent : COLORS.red}10` 
          }}>
          <div className="flex justify-between items-start mb-2">
            <div className="flex items-center gap-2">
              <Globe className="w-3.5 h-3.5" style={{ color: COLORS.textMuted }} />
              <span className="text-xs font-bold" style={{ color: COLORS.text }}>
                {session.name}
              </span>
            </div>
            <span className="text-sm font-bold" 
                  style={{ color: session.pl >= 0 ? COLORS.accent : COLORS.red }}>
              {session.pl >= 0 ? '+' : ''}${session.pl}
            </span>
          </div>
          
          <div className="h-1.5 w-full rounded-full bg-black/20 overflow-hidden mb-2">
            <div 
              className="h-full transition-all duration-700" 
              style={{
                width: `${session.winRate}%`,
                backgroundColor: session.pl >= 0 ? COLORS.accent : COLORS.red
              }} 
            />
          </div>

          <div className="flex justify-between text-xs font-light" style={{ color: COLORS.textMuted }}>
            <span>{session.trades} trades</span>
            <span>{session.winRate}% WR</span>
          </div>
        </div>
      ))}
    </div>
  );
}

// 4. Performance Calendar Demo
function CalendarDemo({ COLORS }) {
  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const dailyPL = [120, -45, 230, 180, -80];

  return (
    <div className="space-y-2">
      <div className="grid grid-cols-5 gap-2">
        {weekDays.map((day, idx) => {
          const pl = dailyPL[idx];
          return (
            <div key={idx} 
                 className="border rounded-lg p-2 text-center"
                 style={{
                   backgroundColor: pl > 0 ? `${COLORS.accent}15` : pl < 0 ? `${COLORS.red}15` : COLORS.background,
                   borderColor: pl > 0 ? COLORS.accent : pl < 0 ? COLORS.red : COLORS.border
                 }}>
              <div className="text-xs font-light mb-1" style={{ color: COLORS.textMuted }}>
                {day}
              </div>
              <div className="text-xs font-bold" 
                   style={{ color: pl > 0 ? COLORS.accent : pl < 0 ? COLORS.red : COLORS.textMuted }}>
                {pl > 0 ? '+' : ''}{pl === 0 ? '--' : `$${Math.abs(pl)}`}
              </div>
            </div>
          );
        })}
      </div>
      <div className="text-center text-xs font-light" style={{ color: COLORS.textMuted }}>
        This Week's Performance
      </div>
    </div>
  );
}

// 5. Goals & Alerts Demo
function GoalsDemo({ COLORS }) {
  const dailyTarget = 100;
  const todayPL = 75;
  const progress = (todayPL / dailyTarget) * 100;

  return (
    <div className="space-y-3">
      <div className="p-3 rounded-lg border" 
           style={{ borderColor: COLORS.border, backgroundColor: `${COLORS.accent}05` }}>
        <div className="flex justify-between mb-2">
          <span className="text-xs font-light" style={{ color: COLORS.textMuted }}>
            Daily Target
          </span>
          <span className="text-xs font-bold" style={{ color: COLORS.text }}>
            ${dailyTarget}
          </span>
        </div>
        <div className="h-2 w-full rounded-full bg-black/20 overflow-hidden mb-2">
          <div 
            className="h-full transition-all duration-700" 
            style={{
              width: `${Math.min(progress, 100)}%`,
              backgroundColor: COLORS.accent
            }} 
          />
        </div>
        <div className="flex justify-between text-xs">
          <span style={{ color: COLORS.accent }}>+${todayPL}</span>
          <span style={{ color: COLORS.textMuted }}>{progress.toFixed(0)}%</span>
        </div>
      </div>

      <div className="p-3 rounded-lg border flex items-center gap-3"
           style={{ 
             backgroundColor: `${COLORS.primary}15`,
             borderColor: COLORS.primary
           }}>
        <Award className="w-5 h-5" style={{ color: COLORS.primary }} />
        <p className="text-xs font-light" style={{ color: COLORS.text }}>
          You're 75% to your daily goal!
        </p>
      </div>
    </div>
  );
}

// MAIN LANDING PAGE
export default function BullingBearLanding() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [email, setEmail] = useState('');

  const COLORS = {
    primary: '#d4af37',
    accent: '#2c5f4f',
    card: '#0f1419',
    text: '#e8e6e3',
    textMuted: '#8b8680',
    border: '#1f2937',
    background: '#0a0e12',
    hover: '#1a1f26',
    green: '#22c55e',
    red: '#ef4444'
  };

  const stats = [
    { value: 'Beta', label: 'Current Status' },
    { value: '15+', label: 'Features' },
    { value: '3', label: 'Integrations' },
    { value: '100%', label: 'Accuracy' }
  ];

  const pricingPlans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      features: [
        'Up to 50 trades/month',
        'Basic analytics',
        'Trade logging',
        'Mobile app access',
        'Email support'
      ],
      cta: 'Start Free',
      popular: false
    },
    {
      name: 'Pro',
      price: '$19',
      period: 'per month',
      features: [
        'Unlimited trades',
        'Advanced analytics',
        'Trade replay',
        'Session analysis',
        'Psychology tracking',
        'TradingView integration',
        'MT5 sync',
        'Priority support'
      ],
      cta: 'Start Pro Trial',
      popular: true
    },
    {
      name: 'Team',
      price: '$49',
      period: 'per month',
      features: [
        'Everything in Pro',
        'Up to 5 team members',
        'Shared analytics',
        'Team leaderboard',
        'Custom branding',
        'API access',
        'Dedicated support'
      ],
      cta: 'Contact Sales',
      popular: false
    }
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: COLORS.background, color: COLORS.text }}>
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b" 
           style={{ backgroundColor: `${COLORS.card}f0`, borderColor: COLORS.border }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <div className="flex items-center gap-3">
              <Layers className="w-8 h-8" style={{ color: COLORS.primary }} />
              <div>
                <div className="font-serif text-xl tracking-wide" style={{ color: COLORS.text }}>
                  BullingBear
                </div>
                <div className="text-xs font-light tracking-widest uppercase" style={{ color: COLORS.textMuted }}>
                  Trading Journal
                </div>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-8">
              <a href="#demos" className="text-sm font-light hover:opacity-70 transition-opacity" style={{ color: COLORS.textMuted }}>
                Live Demos
              </a>
              <a href="#pricing" className="text-sm font-light hover:opacity-70 transition-opacity" style={{ color: COLORS.textMuted }}>
                Pricing
              </a>
              <a href="#about" className="text-sm font-light hover:opacity-70 transition-opacity" style={{ color: COLORS.textMuted }}>
                About
              </a>
              <button
                className="px-6 py-2 rounded-sm border font-light tracking-wide transition-all hover:translate-y-[-2px]"
                style={{ 
                  backgroundColor: COLORS.primary,
                  borderColor: COLORS.primary,
                  color: COLORS.background
                }}
              >
                Get Early Access
              </button>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2"
              style={{ color: COLORS.text }}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden pb-4 pt-2 border-t" style={{ borderColor: COLORS.border }}>
              <div className="space-y-2">
                <a href="#demos" className="block px-4 py-2 text-sm font-light" style={{ color: COLORS.text }}>
                  Live Demos
                </a>
                <a href="#pricing" className="block px-4 py-2 text-sm font-light" style={{ color: COLORS.text }}>
                  Pricing
                </a>
                <a href="#about" className="block px-4 py-2 text-sm font-light" style={{ color: COLORS.text }}>
                  About
                </a>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 border"
               style={{ borderColor: COLORS.primary, backgroundColor: `${COLORS.primary}10` }}>
            <Zap className="w-4 h-4" style={{ color: COLORS.primary }} />
            <span className="text-xs font-light tracking-widest uppercase" style={{ color: COLORS.primary }}>
              Currently in Beta
            </span>
          </div>

          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl mb-6 tracking-tight" style={{ color: COLORS.text }}>
            Master Your<br/>Trading Journey
          </h1>
          
          <div className="h-px w-24 mx-auto mb-8" style={{ backgroundColor: COLORS.primary }} />

          <p className="text-lg sm:text-xl font-light mb-12 max-w-3xl mx-auto leading-relaxed" 
             style={{ color: COLORS.textMuted }}>
            The professional trading journal built for serious forex traders. Track trades, analyze performance, 
            and build consistency with advanced analytics and insights.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <button
              onClick={() => document.getElementById('demos').scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-sm border font-light tracking-wide transition-all hover:translate-y-[-2px]"
              style={{ 
                backgroundColor: COLORS.primary,
                borderColor: COLORS.primary,
                color: COLORS.background
              }}
            >
              Try Live Demos
              <ArrowRight className="w-5 h-5" />
            </button>

            <button
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-sm border font-light tracking-wide transition-all hover:translate-y-[-2px]"
              style={{ 
                borderColor: COLORS.border,
                color: COLORS.text
              }}
            >
              Watch Demo
              <Eye className="w-5 h-5" />
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="font-serif text-4xl mb-2" style={{ color: COLORS.primary }}>
                  {stat.value}
                </div>
                <div className="text-sm font-light tracking-wider uppercase" style={{ color: COLORS.textMuted }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE DEMOS SECTION - THE STAR OF THE SHOW! */}
      <section id="demos" className="py-20 px-4 sm:px-6 lg:px-8 border-y" 
               style={{ borderColor: COLORS.border, backgroundColor: COLORS.card }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl lg:text-5xl mb-4" style={{ color: COLORS.text }}>
              Try It Live - Interactive Demos
            </h2>
            <div className="h-px w-16 mx-auto mb-6" style={{ backgroundColor: COLORS.primary }} />
            <p className="text-lg font-light max-w-2xl mx-auto" style={{ color: COLORS.textMuted }}>
              Don't just read about it - experience it. All demos below are fully functional.
            </p>
          </div>

          {/* Demo Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* 1. Trade Logger */}
            <div className="rounded-sm border overflow-hidden" 
                 style={{ backgroundColor: COLORS.background, borderColor: COLORS.border }}>
              <div className="p-6 border-b" style={{ borderColor: COLORS.border }}>
                <div className="flex items-center gap-3 mb-2">
                  <Activity className="w-6 h-6" style={{ color: COLORS.primary }} />
                  <h3 className="font-serif text-2xl" style={{ color: COLORS.text }}>Trade Logger</h3>
                </div>
                <p className="text-sm font-light" style={{ color: COLORS.textMuted }}>
                  Try logging a trade with our intuitive interface
                </p>
              </div>
              <div className="p-6">
                <TradeLoggerDemo COLORS={COLORS} />
              </div>
            </div>

            {/* 2. Analytics Chart */}
            <div className="rounded-sm border overflow-hidden" 
                 style={{ backgroundColor: COLORS.background, borderColor: COLORS.border }}>
              <div className="p-6 border-b" style={{ borderColor: COLORS.border }}>
                <div className="flex items-center gap-3 mb-2">
                  <TrendingUp className="w-6 h-6" style={{ color: COLORS.primary }} />
                  <h3 className="font-serif text-2xl" style={{ color: COLORS.text }}>Live Analytics</h3>
                </div>
                <p className="text-sm font-light" style={{ color: COLORS.textMuted }}>
                  Real-time performance metrics and charts
                </p>
              </div>
              <div className="p-6">
                <AnalyticsDemo COLORS={COLORS} />
              </div>
            </div>

            {/* 3. Session Analysis */}
            <div className="rounded-sm border overflow-hidden" 
                 style={{ backgroundColor: COLORS.background, borderColor: COLORS.border }}>
              <div className="p-6 border-b" style={{ borderColor: COLORS.border }}>
                <div className="flex items-center gap-3 mb-2">
                  <Globe className="w-6 h-6" style={{ color: COLORS.primary }} />
                  <h3 className="font-serif text-2xl" style={{ color: COLORS.text }}>Session Analysis</h3>
                </div>
                <p className="text-sm font-light" style={{ color: COLORS.textMuted }}>
                  Track performance by trading session
                </p>
              </div>
              <div className="p-6">
                <SessionAnalysisDemo COLORS={COLORS} />
              </div>
            </div>

            {/* 4. Performance Calendar */}
            <div className="rounded-sm border overflow-hidden" 
                 style={{ backgroundColor: COLORS.background, borderColor: COLORS.border }}>
              <div className="p-6 border-b" style={{ borderColor: COLORS.border }}>
                <div className="flex items-center gap-3 mb-2">
                  <Calendar className="w-6 h-6" style={{ color: COLORS.primary }} />
                  <h3 className="font-serif text-2xl" style={{ color: COLORS.text }}>Performance Calendar</h3>
                </div>
                <p className="text-sm font-light" style={{ color: COLORS.textMuted }}>
                  Visualize your daily trading results
                </p>
              </div>
              <div className="p-6">
                <CalendarDemo COLORS={COLORS} />
              </div>
            </div>
          </div>

          {/* Goals Demo - Full Width */}
          <div className="rounded-sm border overflow-hidden max-w-2xl mx-auto" 
               style={{ backgroundColor: COLORS.background, borderColor: COLORS.border }}>
            <div className="p-6 border-b" style={{ borderColor: COLORS.border }}>
              <div className="flex items-center gap-3 mb-2">
                <Target className="w-6 h-6" style={{ color: COLORS.primary }} />
                <h3 className="font-serif text-2xl" style={{ color: COLORS.text }}>Goals & Alerts</h3>
              </div>
              <p className="text-sm font-light" style={{ color: COLORS.textMuted }}>
                Track progress towards your trading goals
              </p>
            </div>
            <div className="p-6">
              <GoalsDemo COLORS={COLORS} />
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl lg:text-5xl mb-4" style={{ color: COLORS.text }}>
              Simple, Transparent Pricing
            </h2>
            <div className="h-px w-16 mx-auto mb-6" style={{ backgroundColor: COLORS.primary }} />
            <p className="text-lg font-light max-w-2xl mx-auto" style={{ color: COLORS.textMuted }}>
              Start free, upgrade when you're ready. No hidden fees.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricingPlans.map((plan, idx) => (
              <div key={idx}
                   className={`p-8 rounded-sm border transition-all hover:translate-y-[-4px] relative ${
                     plan.popular ? 'shadow-xl' : ''
                   }`}
                   style={{ 
                     backgroundColor: plan.popular ? COLORS.card : COLORS.background,
                     borderColor: plan.popular ? COLORS.primary : COLORS.border,
                     borderWidth: plan.popular ? '2px' : '1px'
                   }}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 rounded-full text-xs font-light tracking-widest uppercase"
                       style={{ backgroundColor: COLORS.primary, color: COLORS.background }}>
                    Most Popular
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="font-serif text-2xl mb-2" style={{ color: COLORS.text }}>
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline justify-center gap-2 mb-2">
                    <span className="font-serif text-5xl" style={{ color: COLORS.primary }}>
                      {plan.price}
                    </span>
                    <span className="text-sm font-light" style={{ color: COLORS.textMuted }}>
                      {plan.period}
                    </span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: COLORS.primary }} />
                      <span className="text-sm font-light" style={{ color: COLORS.textMuted }}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  className="w-full py-3 rounded-sm border font-light tracking-wide transition-all hover:translate-y-[-2px]"
                  style={{ 
                    backgroundColor: plan.popular ? COLORS.primary : 'transparent',
                    borderColor: plan.popular ? COLORS.primary : COLORS.border,
                    color: plan.popular ? COLORS.background : COLORS.text
                  }}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 border-t" 
               style={{ borderColor: COLORS.border, backgroundColor: COLORS.card }}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-4xl lg:text-5xl mb-6" style={{ color: COLORS.text }}>
            Ready to Level Up?
          </h2>
          <div className="h-px w-16 mx-auto mb-8" style={{ backgroundColor: COLORS.primary }} />
          <p className="text-lg font-light mb-12 max-w-2xl mx-auto" style={{ color: COLORS.textMuted }}>
            Join the waitlist and be the first to know when we launch. Early adopters get lifetime Pro access.
          </p>

          <div className="max-w-md mx-auto">
            <div className="flex gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-4 py-3 rounded-sm border bg-transparent font-light"
                style={{ 
                  borderColor: COLORS.border,
                  color: COLORS.text
                }}
              />
              <button
                className="px-6 py-3 rounded-sm border font-light tracking-wide transition-all hover:translate-y-[-2px] whitespace-nowrap"
                style={{ 
                  backgroundColor: COLORS.primary,
                  borderColor: COLORS.primary,
                  color: COLORS.background
                }}
              >
                Join Waitlist
              </button>
            </div>
            <p className="text-xs font-light mt-4" style={{ color: COLORS.textMuted }}>
              No spam. Unsubscribe anytime. Built by traders, for traders.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t" 
              style={{ borderColor: COLORS.border, backgroundColor: COLORS.background }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <Layers className="w-8 h-8" style={{ color: COLORS.primary }} />
              <div>
                <div className="font-serif text-lg" style={{ color: COLORS.text }}>
                  BullingBear
                </div>
                <div className="text-xs font-light" style={{ color: COLORS.textMuted }}>
                  © 2026 · Built by Amon Cheruiyot
                </div>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <a href="mailto:amoncheruiyothq@gmail.com" 
                 className="transition-opacity hover:opacity-70"
                 style={{ color: COLORS.textMuted }}>
                <Mail className="w-5 h-5" />
              </a>
              <a href="https://github.com/AmonCheruiyotHQ" 
                 target="_blank"
                 rel="noopener noreferrer"
                 className="transition-opacity hover:opacity-70"
                 style={{ color: COLORS.textMuted }}>
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}