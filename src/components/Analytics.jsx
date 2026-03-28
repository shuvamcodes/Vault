import React from 'react';
import { Pie, Bar } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement } from 'chart.js';
import { useExpenses } from '../context/ExpenseContext';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

export const Analytics = () => {
  const { state } = useExpenses();

  const income = state.transactions.filter(t => t.amount > 0).reduce((a, b) => a + b.amount, 0);
  const expense = state.transactions.filter(t => t.amount < 0).reduce((a, b) => a + Math.abs(b.amount), 0);
  const remaining = (state.initialBalance + income) - expense;

  const pieData = {
    labels: ['Remaining Balance', 'Total Expenses'],
    datasets: [{
      data: [remaining > 0 ? remaining : 0, expense],
      backgroundColor: ['#10b981', '#f43f5e'],
      borderColor: '#25282c',
      borderWidth: 3
    }]
  };

  const barData = {
    labels: ['Revenue', 'Expenses'],
    datasets: [{
      label: 'Flow',
      data: [income, expense],
      backgroundColor: ['#10b981', '#f43f5e'],
      borderRadius: 8
    }]
  };

  return (
    <div className="space-y-6">
      <div className="bg-[#25282c] p-6 rounded-2xl border border-[#33373c]">
        <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-4 text-center">Liquidity Status</h3>
        <div className="h-44 flex justify-center">
          <Pie data={pieData} options={{ maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { color: '#9ca3af', font: { size: 10 } } } } }} />
        </div>
      </div>
      <div className="bg-[#25282c] p-6 rounded-2xl border border-[#33373c]">
        <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-4 text-center">Cash Flow Trend</h3>
        <div className="h-44"><Bar data={barData} options={{ maintainAspectRatio: false, scales: { y: { display: false }, x: { grid: { display: false }, ticks: { color: '#6b7280', font: { size: 10 } } } }, plugins: { legend: { display: false } } }} /></div>
      </div>
    </div>
  );
};