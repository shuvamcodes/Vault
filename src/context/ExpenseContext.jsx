import React, { createContext, useContext, useReducer, useEffect } from 'react';

const ExpenseContext = createContext();

const initialState = {
  initialBalance: JSON.parse(localStorage.getItem('shuvam_vault_balance')) || 0,
  minBalance: JSON.parse(localStorage.getItem('shuvam_vault_min')) || 0,
  isSetup: JSON.parse(localStorage.getItem('shuvam_vault_setup')) || false,
  transactions: JSON.parse(localStorage.getItem('shuvam_vault_txs')) || []
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_INITIAL_BALANCE':
      return { 
        ...state, 
        initialBalance: action.payload.balance, 
        minBalance: action.payload.minBalance,
        isSetup: true 
      };
    case 'ADD_TRANSACTION':
      return { ...state, transactions: [action.payload, ...state.transactions] };
    case 'DELETE_TRANSACTION':
      return { ...state, transactions: state.transactions.filter(t => t.id !== action.payload) };
    case 'UPDATE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.map(t => t.id === action.payload.id ? action.payload : t)
      };
    case 'RESET_VAULT':
      localStorage.clear();
      return { initialBalance: 0, minBalance: 0, isSetup: false, transactions: [] };
    default:
      return state;
  }
}

export const ExpenseProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    localStorage.setItem('shuvam_vault_balance', JSON.stringify(state.initialBalance));
    localStorage.setItem('shuvam_vault_min', JSON.stringify(state.minBalance));
    localStorage.setItem('shuvam_vault_setup', JSON.stringify(state.isSetup));
    localStorage.setItem('shuvam_vault_txs', JSON.stringify(state.transactions));
  }, [state]);

  return (
    <ExpenseContext.Provider value={{ state, dispatch }}>
      {children}
    </ExpenseContext.Provider>
  );
};

export const useExpenses = () => useContext(ExpenseContext);