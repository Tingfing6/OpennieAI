
import React, { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import { AppState } from '../types';
import { ICON_MAP } from '../constants.tsx';
// Added Bot to the imports to fix the "Cannot find name 'Bot'" error
import { Wallet, TrendingUp, TrendingDown, Landmark, Bot } from 'lucide-react';

interface AssetsProps {
  state: AppState;
}

const Assets: React.FC<AssetsProps> = ({ state }) => {
  const totalAssets = state.accounts
    .filter(a => a.balance > 0)
    .reduce((sum, a) => sum + a.balance, 0);
    
  const totalLiabilities = Math.abs(state.accounts
    .filter(a => a.balance < 0)
    .reduce((sum, a) => sum + a.balance, 0));

  const netWorth = totalAssets - totalLiabilities;

  const chartData = useMemo(() => {
    return state.accounts.map(acc => ({
      name: acc.name,
      value: Math.max(0, acc.balance)
    })).filter(d => d.value > 0);
  }, [state.accounts]);

  const pieOption = {
    tooltip: { trigger: 'item' },
    series: [{
      name: 'Asset Allocation',
      type: 'pie',
      radius: ['50%', '80%'],
      avoidLabelOverlap: false,
      itemStyle: { borderRadius: 8, borderColor: '#fff', borderWidth: 2 },
      label: { show: false },
      emphasis: { label: { show: true, fontSize: 14, fontWeight: 'bold' } },
      data: chartData
    }]
  };

  return (
    <div className="space-y-8 pb-24">
      <header className="flex flex-col md:flex-row gap-6">
        <div className="flex-1 bg-white p-6 rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-gray-500 font-medium mb-1">Net Worth</h2>
            <h1 className="text-4xl font-bold tracking-tight text-blue-600">${netWorth.toLocaleString()}</h1>
            <div className="flex gap-4 mt-4">
              <div className="text-sm">
                <span className="text-gray-400 block">Total Assets</span>
                <span className="font-bold text-green-600">${totalAssets.toLocaleString()}</span>
              </div>
              <div className="text-sm">
                <span className="text-gray-400 block">Total Liabilities</span>
                <span className="font-bold text-red-500">${totalLiabilities.toLocaleString()}</span>
              </div>
            </div>
          </div>
          <div className="absolute top-[-20%] right-[-5%] text-blue-50 opacity-[0.05] pointer-events-none">
            <Landmark size={200} />
          </div>
        </div>

        <div className="w-full md:w-64 bg-white p-4 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center justify-center">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Allocation</h3>
          <div className="w-full h-32">
            <ReactECharts option={pieOption} style={{ height: '100%', width: '100%' }} />
          </div>
        </div>
      </header>

      <section>
        <h3 className="font-bold text-lg mb-4 px-1">Detailed Accounts</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {state.accounts.map(acc => {
            const Icon = ICON_MAP[acc.icon] || Wallet;
            const isLiability = acc.balance < 0;
            return (
              <div key={acc.id} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between group hover:border-blue-200 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${isLiability ? 'bg-red-50 text-red-500' : 'bg-gray-50 text-gray-600 group-hover:bg-blue-50 group-hover:text-blue-600'}`}>
                    <Icon size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">{acc.name}</h4>
                    <span className="text-xs text-gray-400 uppercase font-bold tracking-tighter">{acc.type}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`text-xl font-bold ${isLiability ? 'text-red-500' : 'text-gray-900'}`}>
                    ${acc.balance.toLocaleString()}
                  </div>
                  <div className="text-[10px] text-gray-400 uppercase font-bold">Balance</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-blue-600 rounded-3xl p-8 text-white relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold mb-2">Grow your wealth</h3>
            <p className="text-blue-100 text-sm max-w-md">Use our AI Advisor to identify spending patterns and find new ways to increase your savings rate.</p>
          </div>
          <button className="bg-white text-blue-600 px-6 py-3 rounded-xl font-bold hover:bg-blue-50 transition-colors shrink-0">
            Talk to AI Advisor
          </button>
        </div>
        <Bot size={180} className="absolute right-[-20px] bottom-[-40px] text-white opacity-10 pointer-events-none" />
      </section>
    </div>
  );
};

export default Assets;
