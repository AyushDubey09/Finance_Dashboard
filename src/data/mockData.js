// Generate mock transactions data
const generateMockData = () => {
  const categories = {
    income: ['Salary', 'Freelance', 'Investments', 'Gifts', 'Other Income'],
    expense: ['Food & Dining', 'Transportation', 'Shopping', 'Entertainment', 'Bills & Utilities', 'Healthcare', 'Education', 'Travel']
  };

  const transactions = [];
  const startDate = new Date();
  startDate.setMonth(startDate.getMonth() - 6); // Start from 6 months ago

  // Generate 100+ transactions over 6 months
  for (let i = 0; i < 120; i++) {
    const isIncome = Math.random() > 0.7; // 30% income, 70% expenses
    const type = isIncome ? 'income' : 'expense';
    const categoryList = categories[type];
    const category = categoryList[Math.floor(Math.random() * categoryList.length)];
    
    // Random date within the 6 month period
    const date = new Date(startDate);
    date.setDate(date.getDate() + Math.floor(Math.random() * 180));
    
    // Amount varies by category
    let amount;
    if (type === 'income') {
      if (category === 'Salary') {
        amount = 5000 + Math.floor(Math.random() * 1000);
      } else {
        amount = 100 + Math.floor(Math.random() * 2000);
      }
    } else {
      amount = 10 + Math.floor(Math.random() * 500);
      if (['Shopping', 'Travel', 'Bills & Utilities'].includes(category)) {
        amount += Math.floor(Math.random() * 300);
      }
    }

    transactions.push({
      id: `txn_${i + 1}`,
      date: date.toISOString().split('T')[0],
      amount: amount,
      category: category,
      type: type,
      description: `${type === 'income' ? 'Received' : 'Paid for'} ${category.toLowerCase()}`
    });
  }

  // Sort by date descending
  transactions.sort((a, b) => new Date(b.date) - new Date(a.date));

  return transactions;
};

export const mockTransactions = generateMockData();

// Helper to get initial balance
export const calculateInitialBalance = (transactions) => {
  return transactions.reduce((acc, txn) => {
    return txn.type === 'income' ? acc + txn.amount : acc - txn.amount;
  }, 0);
};
