import { mockTransactions, calculateInitialBalance } from '../data/mockData';

export const initialState = {
  transactions: mockTransactions,
  initialBalance: calculateInitialBalance(mockTransactions),
  role: 'viewer', // 'viewer' or 'admin'
  darkMode: false,
  filters: {
    search: '',
    type: 'all', // 'all', 'income', 'expense'
    category: 'all',
    dateRange: 'all' // 'all', 'last7days', 'last30days', 'thisMonth'
  },
  sortConfig: {
    key: 'date',
    direction: 'desc'
  }
};

export function appReducer(state, action) {
  switch (action.type) {
    case 'ADD_TRANSACTION':
      const newTransactions = [action.payload, ...state.transactions];
      localStorage.setItem('financeTransactions', JSON.stringify(newTransactions));
      return {
        ...state,
        transactions: newTransactions,
        initialBalance: calculateInitialBalance(newTransactions)
      };

    case 'UPDATE_TRANSACTION':
      const updatedTransactions = state.transactions.map(txn =>
        txn.id === action.payload.id ? action.payload : txn
      );
      localStorage.setItem('financeTransactions', JSON.stringify(updatedTransactions));
      return {
        ...state,
        transactions: updatedTransactions,
        initialBalance: calculateInitialBalance(updatedTransactions)
      };

    case 'DELETE_TRANSACTION':
      const filteredTransactions = state.transactions.filter(txn => txn.id !== action.payload);
      localStorage.setItem('financeTransactions', JSON.stringify(filteredTransactions));
      return {
        ...state,
        transactions: filteredTransactions,
        initialBalance: calculateInitialBalance(filteredTransactions)
      };

    case 'SET_ROLE':
      return {
        ...state,
        role: action.payload
      };

    case 'TOGGLE_DARK_MODE':
      const newDarkMode = !state.darkMode;
      localStorage.setItem('darkMode', JSON.stringify(newDarkMode));
      return {
        ...state,
        darkMode: newDarkMode
      };

    case 'SET_FILTER':
      return {
        ...state,
        filters: {
          ...state.filters,
          [action.payload.key]: action.payload.value
        }
      };

    case 'SET_SORT':
      return {
        ...state,
        sortConfig: action.payload
      };

    case 'LOAD_FROM_STORAGE':
      return {
        ...state,
        ...action.payload
      };

    default:
      throw new Error(`Unknown action type: ${action.type}`);
  }
}
