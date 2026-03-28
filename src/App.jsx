import React, { useState } from 'react';
import { ExpenseProvider, useExpenses } from './context/ExpenseContext.jsx';
import { TransactionForm } from './components/TransactionForm.jsx';
import { TransactionList } from './components/TransactionList.jsx';
import { Analytics } from './components/Analytics.jsx';
import { SetupScreen } from './components/SetupScreen.jsx';

const Dashboard = () => {
  const { state, dispatch } = useExpenses();
  const [editing, setEditing] = useState(null);
  const cur = localStorage.getItem('shuvam_vault_currency') || '₹';

  const inc = state.transactions.filter(t => t.amount > 0).reduce((a, b) => a + b.amount, 0);
  const exp = state.transactions.filter(t => t.amount < 0).reduce((a, b) => a + Math.abs(b.amount), 0);
  const bal = state.initialBalance + inc - exp;

  return (
    <div className="min-h-screen bg-[#1a1c1e] text-gray-200 p-4 md:p-10 font-sans">
      <div className="max-w-6xl mx-auto">
        <header className="mb-10 flex justify-between items-center bg-[#25282c] p-6 rounded-3xl border border-[#33373c]">
          <h1 className="text-2xl font-black uppercase tracking-tighter text-white">SHUVAM<span className="text-emerald-500">.</span>VAULT</h1>
          <button onClick={() => dispatch({type: 'RESET_VAULT'})} className="text-[10px] font-black text-rose-500 uppercase border border-rose-500/20 px-4 py-2 rounded-xl hover:bg-rose-500 hover:text-white transition-all">Reset Vault</button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 text-center">
            <div className="bg-[#25282c] p-6 rounded-2xl border border-[#33373c]"><p className="text-[9px] font-black text-gray-500 uppercase mb-1">Current Balance</p><p className="text-3xl font-mono text-white">{cur}{bal}</p></div>
            <div className="bg-[#25282c] p-6 rounded-2xl border border-[#33373c]"><p className="text-[9px] font-black text-gray-500 uppercase mb-1">Total Revenue</p><p className="text-3xl font-mono text-emerald-400">+{cur}{inc}</p></div>
            <div className="bg-[#25282c] p-6 rounded-2xl border border-[#33373c]"><p className="text-[9px] font-black text-gray-500 uppercase mb-1">Total Burn</p><p className="text-3xl font-mono text-rose-400">-{cur}{exp}</p></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 space-y-8"><TransactionForm editData={editing} clearEdit={() => setEditing(null)} /><Analytics /></div>
          <div className="lg:col-span-8"><TransactionList onEdit={(t) => setEditing(t)} /></div>
        </div>
      </div>
    </div>
  );
};

const Main = () => {
  const { state } = useExpenses();
  return state.isSetup ? <Dashboard /> : <SetupScreen />;
};

export default function App() {
  return <ExpenseProvider><Main /></ExpenseProvider>;
}