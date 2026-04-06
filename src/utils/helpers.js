// Format currency
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount);
};

// Format date
export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  }).format(date);
};

// Get month name from date string
export const getMonthName = (dateString) => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    year: 'numeric'
  }).format(date);
};

// Group transactions by month
export const groupByMonth = (transactions) => {
  const grouped = {};
  transactions.forEach(txn => {
    const month = txn.date.substring(0, 7); // YYYY-MM
    if (!grouped[month]) {
      grouped[month] = { income: 0, expense: 0 };
    }
    if (txn.type === 'income') {
      grouped[month].income += txn.amount;
    } else {
      grouped[month].expense += txn.amount;
    }
  });
  
  // Convert to array and sort by month
  return Object.entries(grouped)
    .map(([month, data]) => ({
      month: getMonthName(month + '-01'),
      monthKey: month,
      ...data,
      balance: data.income - data.expense
    }))
    .sort((a, b) => a.monthKey.localeCompare(b.monthKey));
};

// Group transactions by category
export const groupByCategory = (transactions, type = 'expense') => {
  const filtered = transactions.filter(txn => txn.type === type);
  const grouped = {};
  
  filtered.forEach(txn => {
    if (!grouped[txn.category]) {
      grouped[txn.category] = 0;
    }
    grouped[txn.category] += txn.amount;
  });
  
  return Object.entries(grouped)
    .map(([category, amount]) => ({
      category,
      amount,
      percentage: Math.round((amount / filtered.reduce((sum, t) => sum + t.amount, 0)) * 100)
    }))
    .sort((a, b) => b.amount - a.amount);
};

// Calculate insights
export const calculateInsights = (transactions) => {
  const currentMonth = new Date().toISOString().substring(0, 7);
  const lastMonth = new Date(new Date().setMonth(new Date().getMonth() - 1)).toISOString().substring(0, 7);
  
  const thisMonthTxns = transactions.filter(t => t.date.startsWith(currentMonth));
  const lastMonthTxns = transactions.filter(t => t.date.startsWith(lastMonth));
  
  const thisMonthExpenses = thisMonthTxns.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
  const lastMonthExpenses = lastMonthTxns.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
  
  const monthlyChange = lastMonthExpenses > 0 
    ? ((thisMonthExpenses - lastMonthExpenses) / lastMonthExpenses * 100).toFixed(1)
    : 0;
  
  // Highest spending category
  const expensesByCategory = groupByCategory(transactions, 'expense');
  const highestCategory = expensesByCategory[0];
  
  // Average daily spending
  const totalDays = 180; // 6 months
  const totalExpenses = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
  const avgDailySpending = totalExpenses / totalDays;
  
  // Savings rate
  const totalIncome = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome * 100).toFixed(1) : 0;
  
  return {
    thisMonthExpenses,
    lastMonthExpenses,
    monthlyChange,
    highestCategory,
    avgDailySpending: avgDailySpending.toFixed(2),
    savingsRate,
    totalTransactions: transactions.length
  };
};

// Filter transactions based on current filters
export const filterTransactions = (transactions, filters, sortConfig) => {
  let filtered = [...transactions];
  
  // Search filter
  if (filters.search) {
    const searchLower = filters.search.toLowerCase();
    filtered = filtered.filter(txn =>
      txn.description.toLowerCase().includes(searchLower) ||
      txn.category.toLowerCase().includes(searchLower)
    );
  }
  
  // Type filter
  if (filters.type !== 'all') {
    filtered = filtered.filter(txn => txn.type === filters.type);
  }
  
  // Category filter
  if (filters.category !== 'all') {
    filtered = filtered.filter(txn => txn.category === filters.category);
  }
  
  // Date range filter
  const now = new Date();
  if (filters.dateRange === 'last7days') {
    const sevenDaysAgo = new Date(now.setDate(now.getDate() - 7));
    filtered = filtered.filter(txn => new Date(txn.date) >= sevenDaysAgo);
  } else if (filters.dateRange === 'last30days') {
    const thirtyDaysAgo = new Date(now.setDate(now.getDate() - 30));
    filtered = filtered.filter(txn => new Date(txn.date) >= thirtyDaysAgo);
  } else if (filters.dateRange === 'thisMonth') {
    const currentMonth = new Date().toISOString().substring(0, 7);
    filtered = filtered.filter(txn => txn.date.startsWith(currentMonth));
  }
  
  // Sort
  filtered.sort((a, b) => {
    let comparison = 0;
    if (sortConfig.key === 'date') {
      comparison = new Date(a.date) - new Date(b.date);
    } else if (sortConfig.key === 'amount') {
      comparison = a.amount - b.amount;
    } else if (sortConfig.key === 'category') {
      comparison = a.category.localeCompare(b.category);
    }
    return sortConfig.direction === 'asc' ? comparison : -comparison;
  });
  
  return filtered;
};
