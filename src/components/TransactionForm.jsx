import React, { useState, useEffect } from 'react';
import { useExpenses } from '../context/ExpenseContext';

export const TransactionForm = ({ editData, clearEdit }) => {
  const { state, dispatch } = useExpenses();
  const [text, setText] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [type, setType] = useState('Expense');

  useEffect(() => {
    if (editData) {
      setText(editData.text);
      setAmount(Math.abs(editData.amount));
      setCategory(editData.category);
      setType(editData.amount >= 0 ? 'Revenue' : 'Expense');
    }
  }, [editData]);

  const onSubmit = (e) => {
    e.preventDefault();
    const numericAmount = Number(amount);
    const finalAmount = type === 'Expense' ? -Math.abs(numericAmount) : Math.abs(numericAmount);

    // Balance Calculation
    const income = state.transactions.filter(t => t.amount > 0).reduce((a, b) => a + b.amount, 0);
    const expenses = state.transactions.filter(t => t.amount < 0).reduce((a, b) => a + Math.abs(b.amount), 0);
    const currentBalance = state.initialBalance + income - expenses;

    // BLOCKER LOGIC
    if (type === 'Expense' && (currentBalance + finalAmount) < state.minBalance) {
      alert(`⚠️ TRANSACTION BLOCKED!\n\nThis expense would drop your balance below your Security Limit of ${localStorage.getItem('shuvam_vault_currency')}${state.minBalance}.`);
      return;
    }

    const transaction = { id: editData ? editData.id : Date.now(), text, amount: finalAmount, category };
    if (editData) {
      dispatch({ type: 'UPDATE_TRANSACTION', payload: transaction });
      clearEdit();
    } else {
      dispatch({ type: 'ADD_TRANSACTION', payload: transaction });
    }
    setText(''); setAmount('');
  };

  return (
    <form onSubmit={onSubmit} className="bg-[#25282c] p-6 rounded-2xl border border-[#33373c] space-y-4 shadow-xl">
      <div className="flex bg-[#1a1c1e] p-1 rounded-xl border border-[#33373c]">
        <button type="button" onClick={() => setType('Revenue')} className={`flex-1 py-2 rounded-lg text-[10px] font-black uppercase transition-all ${type === 'Revenue' ? 'bg-emerald-500 text-[#1a1c1e]' : 'text-gray-500'}`}>Revenue</button>
        <button type="button" onClick={() => setType('Expense')} className={`flex-1 py-2 rounded-lg text-[10px] font-black uppercase transition-all ${type === 'Expense' ? 'bg-rose-500 text-white' : 'text-gray-500'}`}>Expense</button>
      </div>
      <input type="text" placeholder="Description" className="w-full bg-[#1a1c1e] border border-[#33373c] p-3 rounded-xl focus:border-emerald-500 outline-none text-white" value={text} onChange={(e) => setText(e.target.value)} required />
      <input type="number" placeholder="Amount" className="w-full bg-[#1a1c1e] border border-[#33373c] p-3 rounded-xl focus:border-emerald-500 outline-none text-white font-mono" value={amount} onChange={(e) => setAmount(e.target.value)} required />
      <select className="w-full bg-[#1a1c1e] border border-[#33373c] p-3 rounded-xl focus:border-emerald-500 outline-none text-white" value={category} onChange={(e) => setCategory(e.target.value)}>
        <option>Food</option><option>Travel</option><option>Bills</option><option>Shopping</option><option>Salary</option>
      </select>
      <button type="submit" className="w-full bg-white text-black font-black py-3 rounded-xl hover:bg-emerald-500 transition-colors uppercase text-[10px] tracking-widest shadow-lg">
        {editData ? 'Update Record' : 'Confirm Entry'}
      </button>
    </form>
  );
};