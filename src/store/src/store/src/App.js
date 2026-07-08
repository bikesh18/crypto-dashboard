import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateActiveAsset } from './store/cryptoSlice';
import { Line } from 'react-chartjs-2';
import { TrendingUp, TrendingDown, RefreshCw, BarChart4 } from 'lucide-react';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Filler } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Filler);

export default function App() {
  const assets = useSelector((state) => state.market.assets);
  const selectedAssetId = useSelector((state) => state.market.selectedAssetId);
  const dispatch = useDispatch();

  const currentCoin = assets.find(item => item.id === selectedAssetId) || assets[0];

  const metricsPayload = {
    labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'],
    datasets: [{
      fill: true,
      label: 'Spot Value ($)',
      data: currentCoin.priceHistory,
      borderColor: currentCoin.baselineChange >= 0 ? '#10b981' : '#f43f5e',
      backgroundColor: currentCoin.baselineChange >= 0 ? 'rgba(16, 185, 129, 0.04)' : 'rgba(244, 63, 94, 0.04)',
      borderWidth: 2,
      pointRadius: 3,
      tension: 0.2
    }]
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 p-4 sm:p-6 lg:p-8 antialiased font-sans">
      <div className="max-w-6xl mx-auto">
        <header className="flex justify-between items-center mb-8 border-b border-slate-800 pb-5">
          <div className="flex items-center gap-2">
            <BarChart4 className="h-5 w-5 text-indigo-500" />
            <h1 className="text-lg font-bold tracking-tight text-white">CryptoMetrics</h1>
          </div>
          <button className="flex items-center gap-2 bg-slate-900 border border-slate-800 hover:bg-slate-800 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-300 transition duration-150">
            <RefreshCw className="h-3 w-3" /> Fetch Core
          </button>
        </header>

        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 bg-[#0f1626] border border-slate-800/80 p-5 rounded-xl shadow-lg">
            <div className="flex justify-between items-center mb-6">
              <div>
                <p className="text-xs text-slate-400 font-mono tracking-wider uppercase">{currentCoin.code} / USD Token</p>
                <h2 className="text-3xl font-black mt-0.5 tracking-tight">${currentCoin.currentPrice.toLocaleString()}</h2>
              </div>
              <div className={`flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-md ${currentCoin.baselineChange >= 0 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                {currentCoin.baselineChange >= 0 ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
                {currentCoin.baselineChange}%
              </div>
            </div>
            <div className="h-64 sm:h-72 w-full">
              <Line data={metricsPayload} options={{ responsive: true, maintainAspectRatio: false }} />
            </div>
          </div>

          <div className="lg:col-span-4 bg-[#0f1626] border border-slate-800/80 p-5 rounded-xl shadow-lg space-y-4">
            <h3 className="text-sm font-bold text-slate-400 tracking-wider uppercase">Active Pipelines</h3>
            <div className="space-y-2">
              {assets.map((asset) => (
                <div 
                  key={asset.id}
                  onClick={() => dispatch(updateActiveAsset(asset.id))}
                  className={`flex justify-between items-center p-3.5 rounded-xl cursor-pointer transition border duration-150 ${asset.id === selectedAssetId ? 'bg-indigo-600/10 border-indigo-500/80' : 'bg-slate-900/40 border-transparent hover:border-slate-800'}`}
                >
                  <div>
                    <h4 className="font-bold text-sm text-white">{asset.name}</h4>
                    <span className="text-xs font-mono text-slate-400 uppercase">{asset.code}</span>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-sm tracking-tight">${asset.currentPrice.toLocaleString()}</p>
                    <span className={`text-xs font-semibold ${asset.baselineChange >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {asset.baselineChange > 0 ? `+${asset.baselineChange}` : asset.baselineChange}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
