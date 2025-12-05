import React, { useState, useEffect } from 'react';
import { Settings, Calculator, TrendingUp, Activity, AlertCircle, Download } from 'lucide-react';

const ScoringSimulator = () => {
  const [interval, setInterval] = useState(5);
  const [priceStorageMinutes, setPriceStorageMinutes] = useState(2);
  const [ixpStorageMinutes, setIxpStorageMinutes] = useState(3);
  const [triggerPips, setTriggerPips] = useState(120);
  const [minTradeScore, setMinTradeScore] = useState(4.0);
  
  const [enablePriceChange, setEnablePriceChange] = useState(true);
  const [weightPriceChange, setWeightPriceChange] = useState(1.0);
  const [enableIXP, setEnableIXP] = useState(true);
  const [weightIXP, setWeightIXP] = useState(1.0);
  const [enableCandleQuality, setEnableCandleQuality] = useState(true);
  const [weightCandleQuality, setWeightCandleQuality] = useState(1.0);
  const [minCandleQualityScore, setMinCandleQualityScore] = useState(3.5);
  
  const [ixpMinimum, setIxpMinimum] = useState(-25);
  const [ixpMaximum, setIxpMaximum] = useState(25);
  
  const [priceBufferSize, setPriceBufferSize] = useState(0);
  const [ixpBufferSize, setIxpBufferSize] = useState(0);
  
  const [startPrice, setStartPrice] = useState(1.20000);
  const [endPrice, setEndPrice] = useState(1.20120);
  
  const [ixp15m, setIxp15m] = useState(65);
  const [ixp1h, setIxp1h] = useState(15);
  const [ixpBlocks, setIxpBlocks] = useState([]);
  
  const [tradeDirection, setTradeDirection] = useState('buy');
  const [block1Close, setBlock1Close] = useState(1.20000);
  const [block2Close, setBlock2Close] = useState(1.20005);
  const [block3Close, setBlock3Close] = useState(1.20010);
  const [block4Close, setBlock4Close] = useState(1.20015);
  
  const [activeTab, setActiveTab] = useState('settings');

  useEffect(() => {
    const priceSize = Math.floor((priceStorageMinutes * 60) / interval) + 1;
    const ixpSize = Math.floor((ixpStorageMinutes * 60) / interval) + 1;
    setPriceBufferSize(priceSize);
    setIxpBufferSize(ixpSize);
    
    const blocks = Array(ixpSize).fill(0).map((_, i) => ({
      index: i + 1,
      comparison: ixp15m > ixp1h ? 1 : -1
    }));
    setIxpBlocks(blocks);
  }, [interval, priceStorageMinutes, ixpStorageMinutes, ixp15m, ixp1h]);

  const calculatePriceChangeScore = () => {
    const pipsMoved = Math.abs((endPrice - startPrice) * 10000);
    const percentage = (pipsMoved / triggerPips) * 100;
    if (percentage >= 95) return 5;
    if (percentage >= 85) return 4;
    if (percentage >= 75) return 3;
    return 0;
  };

  const calculateIXPScore = () => {
    const sum = ixpBlocks.reduce((acc, block) => acc + block.comparison, 0);
    const targetSum = tradeDirection === 'buy' ? ixpBufferSize : -ixpBufferSize;
    
    if (tradeDirection === 'buy') {
      if (ixp1h >= 0 && ixp1h <= ixpMaximum && sum === targetSum) return 5.0;
    } else {
      if (ixp1h <= 0 && ixp1h >= ixpMinimum && sum === targetSum) return 5.0;
    }
    return 0.5;
  };

  const calculateCandleQualityScore = () => {
    const c1 = block1Close, c2 = block2Close, c3 = block3Close, c4 = block4Close;
    
    if (tradeDirection === 'buy') {
      if (c2 > c1 && c3 > c2 && c4 > c3) return { score: 5.0, type: 'TYPE 1: Perfect' };
      if (c2 <= c1 && c3 > c2 && c4 > c3) return { score: 4.5, type: 'TYPE 2: Strong' };
      if (c2 > c1 && c3 > c2 && c4 >= c3) return { score: 4.5, type: 'TYPE 3: Steady' };
      if (c2 >= c1 && c3 >= c2 && c4 >= c3) return { score: 4.5, type: 'TYPE 4: Progressive' };
      if (c2 >= c1 && c3 >= c1 && c4 > c3) return { score: 4.5, type: 'TYPE 5: Multi-Equal' };
      if (c2 > c1 && c3 > c2 && c4 < c3 && c4 >= c2) return { score: 4.0, type: 'TYPE 6: Late Consol' };
      if (c2 > c1 && c3 > c2 && c4 < c2 && c4 >= c1) return { score: 3.5, type: 'TYPE 7: Mod Pullback' };
      return { score: 0, type: 'TYPE 8/9: No Pattern' };
    } else {
      if (c2 < c1 && c3 < c2 && c4 < c3) return { score: 5.0, type: 'TYPE 1: Perfect' };
      if (c2 >= c1 && c3 < c2 && c4 < c3) return { score: 4.5, type: 'TYPE 2: Strong' };
      if (c2 < c1 && c3 < c2 && c4 <= c3) return { score: 4.5, type: 'TYPE 3: Steady' };
      if (c2 <= c1 && c3 <= c2 && c4 <= c3) return { score: 4.5, type: 'TYPE 4: Progressive' };
      if (c2 <= c1 && c3 <= c1 && c4 < c3) return { score: 4.5, type: 'TYPE 5: Multi-Equal' };
      if (c2 < c1 && c3 < c2 && c4 > c3 && c4 <= c2) return { score: 4.0, type: 'TYPE 6: Late Consol' };
      if (c2 < c1 && c3 < c2 && c4 > c2 && c4 <= c1) return { score: 3.5, type: 'TYPE 7: Mod Pullback' };
      return { score: 0, type: 'TYPE 8/9: No Pattern' };
    }
  };

  const calculateFinalScore = () => {
    let totalWeighted = 0, totalWeight = 0;
    
    const priceScore = calculatePriceChangeScore();
    const ixpScore = calculateIXPScore();
    const cqResult = calculateCandleQualityScore();
    
    if (enablePriceChange) {
      totalWeighted += priceScore * weightPriceChange;
      totalWeight += weightPriceChange;
    }
    if (enableIXP) {
      totalWeighted += ixpScore * weightIXP;
      totalWeight += weightIXP;
    }
    if (enableCandleQuality) {
      totalWeighted += cqResult.score * weightCandleQuality;
      totalWeight += weightCandleQuality;
    }
    
    const finalScore = totalWeight > 0 ? totalWeighted / totalWeight : 0;
    
    return {
      priceScore, ixpScore,
      candleQualityScore: cqResult.score,
      candleQualityType: cqResult.type,
      finalScore,
      tradeDecision: finalScore >= minTradeScore
    };
  };

  const results = calculateFinalScore();
  const pipsMoved = Math.abs((endPrice - startPrice) * 10000);

  const exportToCSV = () => {
    let csv = 'Category,Parameter,Value\n';
    csv += `Settings,Interval (sec),${interval}\n`;
    csv += `Settings,Price Storage (min),${priceStorageMinutes}\n`;
    csv += `Settings,IXP Storage (min),${ixpStorageMinutes}\n`;
    csv += `Settings,Price Buffer Size,${priceBufferSize}\n`;
    csv += `Settings,IXP Buffer Size,${ixpBufferSize}\n`;
    csv += `Weights,Price Change Weight,${weightPriceChange}\n`;
    csv += `Weights,IXP Weight,${weightIXP}\n`;
    csv += `Weights,Candle Quality Weight,${weightCandleQuality}\n`;
    csv += `Results,Direction,${tradeDirection.toUpperCase()}\n`;
    csv += `Results,Price Score,${results.priceScore}\n`;
    csv += `Results,IXP Score,${results.ixpScore}\n`;
    csv += `Results,CQ Score,${results.candleQualityScore}\n`;
    csv += `Results,Final Score,${results.finalScore.toFixed(2)}\n`;
    csv += `Results,Decision,${results.tradeDecision ? 'ENTER' : 'NO TRADE'}\n`;
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `scoring_${Date.now()}.csv`;
    a.click();
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-gradient-to-br from-slate-50 to-blue-50 min-h-screen">
      <div className="mb-6">
        <h1 className="text-4xl font-bold text-slate-800 mb-2">KiliVelocity Scoring Simulator</h1>
        <p className="text-slate-600">Interactive calculator with configurable intervals</p>
      </div>

      <div className="flex gap-2 mb-6 overflow-x-auto">
        {['settings', 'priceChange', 'ixp', 'candleQuality', 'results'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-3 rounded-lg font-semibold whitespace-nowrap ${
              activeTab === tab ? 'bg-blue-500 text-white' : 'bg-white text-slate-600'
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1).replace(/([A-Z])/g, ' $1')}
          </button>
        ))}
      </div>

      {activeTab === 'settings' && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h2 className="text-2xl font-bold mb-4">⚙️ Interval & Storage</h2>
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Interval (sec)</label>
                <select value={interval} onChange={(e) => setInterval(Number(e.target.value))} className="w-full px-4 py-2 border rounded-lg">
                  <option value={5}>5</option>
                  <option value={15}>15</option>
                  <option value={30}>30</option>
                  <option value={60}>60</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Price Storage (min)</label>
                <input type="number" value={priceStorageMinutes} onChange={(e) => setPriceStorageMinutes(Number(e.target.value))} min={1} max={10} className="w-full px-4 py-2 border rounded-lg" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">IXP Storage (min)</label>
                <input type="number" value={ixpStorageMinutes} onChange={(e) => setIxpStorageMinutes(Number(e.target.value))} min={1} max={10} className="w-full px-4 py-2 border rounded-lg" />
              </div>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="font-bold mb-2">📊 Calculated Sizes:</div>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>Price Buffer: <strong>{priceBufferSize}</strong></div>
                <div>IXP Buffer: <strong>{ixpBufferSize}</strong></div>
                <div>CQ Blocks: <strong>4</strong></div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h2 className="text-2xl font-bold mb-4">⚖️ Weights & Thresholds</h2>
            <div className="space-y-4">
              <div className="border p-4 rounded-lg">
                <div className="flex justify-between mb-2">
                  <h3 className="font-bold">1. Price Change</h3>
                  <input type="checkbox" checked={enablePriceChange} onChange={(e) => setEnablePriceChange(e.target.checked)} className="w-5 h-5" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm">Weight</label>
                    <input type="number" value={weightPriceChange} onChange={(e) => setWeightPriceChange(Number(e.target.value))} step={0.1} className="w-full px-3 py-2 border rounded" />
                  </div>
                  <div>
                    <label className="text-sm">Trigger Pips</label>
                    <input type="number" value={triggerPips} onChange={(e) => setTriggerPips(Number(e.target.value))} className="w-full px-3 py-2 border rounded" />
                  </div>
                </div>
              </div>

              <div className="border p-4 rounded-lg">
                <div className="flex justify-between mb-2">
                  <h3 className="font-bold">2. IX Power</h3>
                  <input type="checkbox" checked={enableIXP} onChange={(e) => setEnableIXP(e.target.checked)} className="w-5 h-5" />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm">Weight</label>
                    <input type="number" value={weightIXP} onChange={(e) => setWeightIXP(Number(e.target.value))} step={0.1} className="w-full px-3 py-2 border rounded" />
                  </div>
                  <div>
                    <label className="text-sm">Min IXP</label>
                    <input type="number" value={ixpMinimum} onChange={(e) => setIxpMinimum(Number(e.target.value))} className="w-full px-3 py-2 border rounded" />
                  </div>
                  <div>
                    <label className="text-sm">Max IXP</label>
                    <input type="number" value={ixpMaximum} onChange={(e) => setIxpMaximum(Number(e.target.value))} className="w-full px-3 py-2 border rounded" />
                  </div>
                </div>
              </div>

              <div className="border p-4 rounded-lg">
                <div className="flex justify-between mb-2">
                  <h3 className="font-bold">3. Candle Quality</h3>
                  <input type="checkbox" checked={enableCandleQuality} onChange={(e) => setEnableCandleQuality(e.target.checked)} className="w-5 h-5" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm">Weight</label>
                    <input type="number" value={weightCandleQuality} onChange={(e) => setWeightCandleQuality(Number(e.target.value))} step={0.1} className="w-full px-3 py-2 border rounded" />
                  </div>
                  <div>
                    <label className="text-sm">Min Score</label>
                    <input type="number" value={minCandleQualityScore} onChange={(e) => setMinCandleQualityScore(Number(e.target.value))} step={0.5} className="w-full px-3 py-2 border rounded" />
                  </div>
                </div>
              </div>

              <div className="bg-indigo-50 border-2 border-indigo-300 p-4 rounded-lg">
                <label className="block font-bold mb-2">🎯 Min Trade Score</label>
                <input type="number" value={minTradeScore} onChange={(e) => setMinTradeScore(Number(e.target.value))} step={0.1} className="w-full px-4 py-3 border-2 rounded-lg text-xl font-bold" />
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'priceChange' && (
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <h2 className="text-2xl font-bold mb-4">📈 Price Change</h2>
          <div className="grid grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block mb-2 font-semibold">Start Price</label>
              <input type="number" value={startPrice} onChange={(e) => setStartPrice(Number(e.target.value))} step={0.00001} className="w-full px-4 py-2 border rounded-lg" />
            </div>
            <div>
              <label className="block mb-2 font-semibold">End Price</label>
              <input type="number" value={endPrice} onChange={(e) => setEndPrice(Number(e.target.value))} step={0.00001} className="w-full px-4 py-2 border rounded-lg" />
            </div>
          </div>
          <div className="bg-slate-50 p-6 rounded-lg mb-6">
            <div className="font-mono">Movement: {pipsMoved.toFixed(1)} pips / {triggerPips} pips = {((pipsMoved/triggerPips)*100).toFixed(1)}%</div>
          </div>
          <div className={`p-6 rounded-lg ${results.priceScore >= 4 ? 'bg-green-100' : results.priceScore >= 3 ? 'bg-yellow-100' : 'bg-red-100'}`}>
            <div className="text-4xl font-bold">{results.priceScore} / 5.0</div>
          </div>
        </div>
      )}

      {activeTab === 'ixp' && (
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <h2 className="text-2xl font-bold mb-4">⚡ IX Power</h2>
          <div className="grid grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block mb-2 font-semibold">15m IXP</label>
              <input type="number" value={ixp15m} onChange={(e) => setIxp15m(Number(e.target.value))} className="w-full px-4 py-2 border rounded-lg" />
            </div>
            <div>
              <label className="block mb-2 font-semibold">1h IXP</label>
              <input type="number" value={ixp1h} onChange={(e) => setIxp1h(Number(e.target.value))} className="w-full px-4 py-2 border rounded-lg" />
            </div>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg mb-6">
            <h3 className="font-bold mb-3">Blocks ({ixpBufferSize} total)</h3>
            <div className="grid grid-cols-10 gap-1">
              {ixpBlocks.slice(0, 40).map((block, idx) => (
                <div key={idx} className={`text-center py-2 rounded text-xs font-bold ${block.comparison === 1 ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>
                  {block.comparison > 0 ? '+1' : '-1'}
                </div>
              ))}
            </div>
            <div className="mt-3">Sum: <strong>{ixpBlocks.reduce((acc, b) => acc + b.comparison, 0)}</strong> / Target: <strong>{tradeDirection === 'buy' ? ixpBufferSize : -ixpBufferSize}</strong></div>
          </div>
          <div className={`p-6 rounded-lg ${results.ixpScore === 5 ? 'bg-green-100' : 'bg-orange-100'}`}>
            <div className="text-4xl font-bold">{results.ixpScore.toFixed(1)} / 5.0</div>
          </div>
        </div>
      )}

      {activeTab === 'candleQuality' && (
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <h2 className="text-2xl font-bold mb-4">🕯️ Candle Quality</h2>
          <div className="mb-6">
            <label className="block mb-2 font-semibold">Direction</label>
            <div className="flex gap-4">
              <button onClick={() => setTradeDirection('buy')} className={`px-6 py-3 rounded-lg font-semibold ${tradeDirection === 'buy' ? 'bg-green-500 text-white' : 'bg-slate-200'}`}>BUY</button>
              <button onClick={() => setTradeDirection('sell')} className={`px-6 py-3 rounded-lg font-semibold ${tradeDirection === 'sell' ? 'bg-red-500 text-white' : 'bg-slate-200'}`}>SELL</button>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-4 mb-6">
            {[
              { label: 'Block 1', value: block1Close, setter: setBlock1Close },
              { label: 'Block 2', value: block2Close, setter: setBlock2Close },
              { label: 'Block 3', value: block3Close, setter: setBlock3Close },
              { label: 'Block 4', value: block4Close, setter: setBlock4Close }
            ].map((block, idx) => (
              <div key={idx}>
                <label className="block mb-2 font-semibold">{block.label}</label>
                <input type="number" value={block.value} onChange={(e) => block.setter(Number(e.target.value))} step={0.00001} className="w-full px-4 py-2 border rounded-lg" />
              </div>
            ))}
          </div>
          <div className="bg-slate-50 p-6 rounded-lg mb-6">
            <div className="font-bold mb-2">Pattern Detected:</div>
            <div className="text-lg">{results.candleQualityType}</div>
          </div>
          <div className={`p-6 rounded-lg ${results.candleQualityScore >= 4 ? 'bg-green-100' : results.candleQualityScore >= 3 ? 'bg-yellow-100' : 'bg-red-100'}`}>
            <div className="text-4xl font-bold">{results.candleQualityScore.toFixed(1)} / 5.0</div>
          </div>
        </div>
      )}

      {activeTab === 'results' && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">📊 Final Results</h2>
              <button onClick={exportToCSV} className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
                <Download size={18} />
                Export CSV
              </button>
            </div>
            
            <div className="grid grid-cols-3 gap-6 mb-6">
              <div className="bg-slate-50 p-4 rounded-lg">
                <div className="text-sm text-slate-600 mb-1">Price Change</div>
                <div className="text-3xl font-bold">{results.priceScore}</div>
                <div className="text-xs text-slate-500">Weight: {weightPriceChange}</div>
              </div>
              <div className="bg-slate-50 p-4 rounded-lg">
                <div className="text-sm text-slate-600 mb-1">IX Power</div>
                <div className="text-3xl font-bold">{results.ixpScore.toFixed(1)}</div>
                <div className="text-xs text-slate-500">Weight: {weightIXP}</div>
              </div>
              <div className="bg-slate-50 p-4 rounded-lg">
                <div className="text-sm text-slate-600 mb-1">Candle Quality</div>
                <div className="text-3xl font-bold">{results.candleQualityScore.toFixed(1)}</div>
                <div className="text-xs text-slate-500">Weight: {weightCandleQuality}</div>
              </div>
            </div>

            <div className={`p-8 rounded-xl ${results.tradeDecision ? 'bg-green-500' : 'bg-red-500'} text-white text-center`}>
              <div className="text-xl mb-2">FINAL SCORE</div>
              <div className="text-6xl font-bold mb-4">{results.finalScore.toFixed(2)} / 5.0</div>
              <div className="text-2xl font-bold">
                {results.tradeDecision ? '✓ ENTER TRADE' : '✗ NO TRADE'}
              </div>
              <div className="text-sm mt-2">
                {results.tradeDecision ? `Score meets threshold (≥${minTradeScore})` : `Score below threshold (<${minTradeScore})`}
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6">
            <h3 className="font-bold text-blue-900 mb-3">💡 Calculation Formula:</h3>
            <div className="font-mono text-sm space-y-1">
              <div>Weighted Sum = ({results.priceScore} × {weightPriceChange}) + ({results.ixpScore.toFixed(1)} × {weightIXP}) + ({results.candleQualityScore.toFixed(1)} × {weightCandleQuality})</div>
              <div>Total Weight = {weightPriceChange} + {weightIXP} + {weightCandleQuality} = {(weightPriceChange + weightIXP + weightCandleQuality).toFixed(1)}</div>
              <div>Final Score = Weighted Sum / Total Weight = {results.finalScore.toFixed(2)}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ScoringSimulator;