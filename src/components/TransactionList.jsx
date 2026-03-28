import React from 'react';
import { useExpenses } from '../context/ExpenseContext';

export const TransactionList = ({ onEdit }) => {
  const { state, dispatch } = useExpenses();

  return (
    <div className="bg-[#25282c] p-8 rounded-3xl border border-[#33373c] shadow-2xl h-full">
      <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-6">Master Ledger</h3>
      <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
        {state.transactions.map(t => (
          <div key={t.id} className="flex justify-between items-center p-4 bg-[#1a1c1e] border border-[#33373c] rounded-2xl group transition-all hover:border-gray-500">
            <div className="flex items-center gap-4">
              <div className={`w-1 h-8 rounded-full ${t.amount < 0 ? 'bg-rose-500' : 'bg-emerald-500'}`} />
              <div>
                <p className="font-bold text-gray-200">{t.text}</p>
                <p className="text-[9px] font-black text-gray-600 uppercase tracking-widest">{t.category}</p>
              </div>
            </div>
            <div className="flex items-center gap-6 text-right">
              <span className={`font-mono font-bold ${t.amount < 0 ? 'text-rose-400' : 'text-emerald-400'}`}>
                {t.amount < 0 ? '-' : '+'}${Math.abs(t.amount)}
              </span>
              <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => onEdit(t)} className="text-[9px] font-black text-emerald-500 uppercase">Edit</button>
                <button onClick={() => dispatch({ type: 'DELETE_TRANSACTION', payload: t.id })} className="text-[9px] font-black text-rose-500 uppercase">✕</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};