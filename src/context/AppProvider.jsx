import { useReducer, useEffect } from 'react';
import { AppContext } from './AppContext';
import { initialState, appReducer } from './appReducer';

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load persisted data on mount
  useEffect(() => {
    const savedTransactions = localStorage.getItem('financeTransactions');
    const savedDarkMode = localStorage.getItem('darkMode');
    
    if (savedTransactions) {
      dispatch({
        type: 'LOAD_FROM_STORAGE',
        payload: {
          transactions: JSON.parse(savedTransactions),
          initialBalance: calculateInitialBalance(JSON.parse(savedTransactions))
        }
      });
    }
    
    if (savedDarkMode !== null) {
      dispatch({
        type: 'LOAD_FROM_STORAGE',
        payload: { darkMode: JSON.parse(savedDarkMode) }
      });
    }
  }, []);

  // Apply dark mode to document
  useEffect(() => {
    if (state.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state.darkMode]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

// Helper function for calculating balance
function calculateInitialBalance(transactions) {
  return transactions.reduce((acc, txn) => {
    return txn.type === 'income' ? acc + txn.amount : acc - txn.amount;
  }, 0);
}
