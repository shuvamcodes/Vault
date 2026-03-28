import React, { useState } from 'react';
import { useExpenses } from '../context/ExpenseContext';

export const SetupScreen = () => {
  const { dispatch } = useExpenses();
  const [val, setVal] = useState('');
  const [currency, setCurrency] = useState('₹');
  const [minBalance, setMinBalance] = useState('');

  const currencies = ['₹', '$', '€', '£'];
  const presets = [1000, 5000, 10000, 25000];

  const handleInitialize = (e) => {
    e.preventDefault();
    if (Number(val) < Number(minBalance)) {
        alert("Initial balance cannot be lower than your Minimum Safety Balance!");
        return;
    }
    localStorage.setItem('shuvam_vault_currency', currency);
    dispatch({
        type: 'SET_INITIAL_BALANCE', 
        payload: { balance: Number(val), minBalance: Number(minBalance) }
    });
  };

  return (
    <div className="min-h-screen bg-[#1a1c1e] flex items-center justify-center p-6 font-sans">
      <div className="max-w-lg w-full bg-[#25282c] p-10 rounded-[2.5rem] border border-[#33373c] shadow-2xl">
        <header className="text-center mb-10">
          <h1 className="text-4xl font-black text-white mb-2 tracking-tighter uppercase">SHUVAM<span className="text-emerald-500">.</span>VAULT</h1>
          <p className="text-gray-500 text-[9px] uppercase tracking-[0.4em] font-black">Security Configuration</p>
        </header>

        <form onSubmit={handleInitialize} className="space-y-8">
          <div>
            <label className="text-[10px] font-black uppercase tracking-widest text-emerald-500 block mb-3 text-center">Currency</label>
            <div className="flex gap-3 bg-[#1a1c1e] p-2 rounded-2xl border border-[#33373c]">
              {currencies.map(symbol => (
                <button key={symbol} type="button" onClick={() => setCurrency(symbol)}
                  className={`flex-1 py-3 rounded-xl font-bold transition-all ${currency === symbol ? 'bg-emerald-500 text-[#1a1c1e]' : 'text-gray-500'}`}>{symbol}</button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 block mb-3">Starting Capital</label>
            <div className="relative">
              <span className="absolute left-6 top-1/2 -translate-y-1/2 text-2xl font-mono text-emerald-500/50">{currency}</span>
              <input type="number" placeholder="0.00" className="w-full bg-[#1a1c1e] border border-[#33373c] p-6 pl-14 rounded-2xl text-white outline-none focus:border-emerald-500 text-3xl font-mono" value={val} onChange={(e)=>setVal(e.target.value)} required />
            </div>
            <div className="flex gap-2 mt-3">
              {presets.map(amount => (
                <button key={amount} type="button" onClick={() => setVal(amount)} className="flex-1 bg-[#1a1c1e] border border-[#33373c] py-2 rounded-lg text-[10px] text-gray-500 font-bold hover:text-emerald-500 transition-all">+{amount}</button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-[10px] font-black uppercase tracking-widest text-rose-500 block mb-3">Minimum Required Balance ({currency})</label>
            <input type="number" placeholder="e.g. 2000" className="w-full bg-[#1a1c1e] border border-rose-500/30 p-4 rounded-xl text-gray-300 outline-none focus:border-rose-500 text-lg font-mono" value={minBalance} onChange={(e)=>setMinBalance(e.target.value)} required />
            <p className="text-[9px] text-gray-600 mt-2 italic text-center uppercase font-bold tracking-tighter">Vault will block transactions if balance drops to this level.</p>
          </div>

          <button type="submit" className="w-full bg-white p-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] text-black hover:bg-emerald-500 transition-all shadow-xl">Authorize Access</button>
        </form>
      </div>
    </div>
  );
};