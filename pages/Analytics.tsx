
import React, { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import { AppState, TransactionType } from '../types';

interface AnalyticsProps {
  state: AppState;
}

const Analytics: React.FC<AnalyticsProps> = ({ state }) => {
  const expenseData = useMemo(() => {
    const categories: Record<string, number> = {};
    state.transactions
      .filter(t => t.type === TransactionType.EXPENSE)
      .forEach(t => {
        const cat = state.categories.find(c => c.id === t.categoryId)?.name || 'Other';
        categories[cat] = (categories[cat] || 0) + t.amount;
      });
    
    return Object.entries(categories).map(([name, value]) => ({ name, value }));
  }, [state]);

  const trendData = useMemo(() => {
    const days: Record<string, { income: number, expense: number }> = {};
    // Last 7 days
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = d.toISOString().split('T')[0];
      days[key] = { income: 0, expense: 0 };
    }

    state.transactions.forEach(t => {
      if (days[t.date]) {
        if (t.type === TransactionType.INCOME) days[t.date].income += t.amount;
        if (t.type === TransactionType.EXPENSE) days[t.date].expense += t.amount;
      }
    });

    return {
      dates: Object.keys(days),
      income: Object.values(days).map(d => d.income),
      expense: Object.values(days).map(d => d.expense),
    };
  }, [state]);

  const pieOption = {
    tooltip: { trigger: 'item' },
    legend: { bottom: '5%', left: 'center' },
    series: [{
      name: 'Expenses',
      type: 'pie',
      radius: ['40%', '70%'],
      avoidLabelOverlap: false,
      itemStyle: { borderRadius: 10, borderColor: '#fff', borderWidth: 2 },
      label: { show: false },
      emphasis: { label: { show: true, fontSize: 16, fontWeight: 'bold' } },
      data: expenseData
    }]
  };

  const lineOption = {
    tooltip: { trigger: 'axis' },
    legend: { data: ['Income', 'Expense'], bottom: 0 },
    grid: { left: '3%', right: '4%', bottom: '15%', containLabel: true },
    xAxis: { type: 'category', boundaryGap: false, data: trendData.dates },
    yAxis: { type: 'value' },
    series: [
      {
        name: 'Income',
        type: 'line',
        smooth: true,
        itemStyle: { color: '#34a853' },
        areaStyle: { color: 'rgba(52, 168, 83, 0.1)' },
        data: trendData.income
      },
      {
        name: 'Expense',
        type: 'line',
        smooth: true,
        itemStyle: { color: '#dc2626' },
        areaStyle: { color: 'rgba(220, 38, 38, 0.1)' },
        data: trendData.expense
      }
    ]
  };

  return (
    <div className="space-y-6 pb-20">
      <h1 className="text-2xl font-bold mb-6">Financial Insights</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="font-bold text-gray-700 mb-4">Spending by Category</h3>
          <ReactECharts option={pieOption} style={{ height: '400px' }} />
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="font-bold text-gray-700 mb-4">Income vs Expense (Last 7 Days)</h3>
          <ReactECharts option={lineOption} style={{ height: '400px' }} />
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <h3 className="font-bold text-gray-700 mb-4">Expense Structure</h3>
        <div className="space-y-4">
          {expenseData.sort((a,b) => b.value - a.value).map(item => {
            const total = expenseData.reduce((s, i) => s + i.value, 0);
            const percentage = ((item.value / total) * 100).toFixed(1);
            return (
              <div key={item.name} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">{item.name}</span>
                  <span className="text-gray-500">${item.value.toLocaleString()} ({percentage}%)</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${percentage}%` }}></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Analytics;
