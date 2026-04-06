import { useAppContext } from '../../context/AppContext';
import { formatCurrency, groupByMonth } from '../../utils/helpers';
import { TrendingUp, TrendingDown, DollarSign, ArrowUpCircle, ArrowDownCircle } from 'lucide-react';

export default function SummaryCards() {
  const { state } = useAppContext();
  const { transactions, initialBalance } = state;

  // Calculate totals
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const monthlyData = groupByMonth(transactions);
  const lastMonthBalance = monthlyData.length > 1 ? monthlyData[monthlyData.length - 2].balance : 0;
  const currentBalance = monthlyData.length > 0 ? monthlyData[monthlyData.length - 1].balance : 0;
  const balanceChange = lastMonthBalance !== 0 
    ? ((currentBalance - lastMonthBalance) / Math.abs(lastMonthBalance) * 100).toFixed(1)
    : 0;

  const cards = [
    {
      title: 'Total Balance',
      amount: initialBalance,
      icon: DollarSign,
      change: parseFloat(balanceChange),
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      iconColor: 'text-blue-600'
    },
    {
      title: 'Total Income',
      amount: totalIncome,
      icon: ArrowUpCircle,
      change: null,
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      iconColor: 'text-green-600'
    },
    {
      title: 'Total Expenses',
      amount: totalExpenses,
      icon: ArrowDownCircle,
      change: null,
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      iconColor: 'text-red-600'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
      {cards.map((card, index) => {
        const Icon = card.icon;
        const isPositive = card.change >= 0;
        
        return (
          <div
            key={index}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-lg ${card.bgColor}`}>
                <Icon className={`w-6 h-6 ${card.iconColor}`} />
              </div>
              {card.change !== null && (
                <div className={`flex items-center gap-1 text-sm font-medium ${
                  isPositive ? 'text-green-600' : 'text-red-600'
                }`}>
                  {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  {Math.abs(card.change)}%
                </div>
              )}
            </div>
            
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">{card.title}</p>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                {formatCurrency(card.amount)}
              </h3>
            </div>
          </div>
        );
      })}
    </div>
  );
}
