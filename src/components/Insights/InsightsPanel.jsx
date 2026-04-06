import { useAppContext } from '../../context/AppContext';
import { calculateInsights, formatCurrency, groupByCategory } from '../../utils/helpers';
import { TrendingUp, TrendingDown, DollarSign, PieChart, Wallet, ArrowRight } from 'lucide-react';

export default function InsightsPanel() {
  const { state } = useAppContext();
  const insights = calculateInsights(state.transactions);
  
  // Get top 3 categories
  const topCategories = groupByCategory(state.transactions, 'expense').slice(0, 3);

  const insightCards = [
    {
      title: 'Monthly Change',
      value: `${insights.monthlyChange > 0 ? '+' : ''}${insights.monthlyChange}%`,
      description: insights.monthlyChange > 0 
        ? 'Expenses increased from last month' 
        : 'Expenses decreased from last month',
      icon: insights.monthlyChange > 0 ? TrendingUp : TrendingDown,
      color: insights.monthlyChange > 0 ? 'text-red-600' : 'text-green-600',
      bgColor: insights.monthlyChange > 0 ? 'bg-red-50 dark:bg-red-900/20' : 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Avg Daily Spending',
      value: formatCurrency(insights.avgDailySpending),
      description: 'Average amount spent per day',
      icon: DollarSign,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Savings Rate',
      value: `${insights.savingsRate}%`,
      description: 'Percentage of income saved',
      icon: Wallet,
      color: parseFloat(insights.savingsRate) >= 20 ? 'text-green-600' : 'text-yellow-600',
      bgColor: parseFloat(insights.savingsRate) >= 20 ? 'bg-green-50 dark:bg-green-900/20' : 'bg-yellow-50 dark:bg-yellow-900/20'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Key Metrics</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {insightCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-lg ${card.bgColor}`}>
                    <Icon className={`w-6 h-6 ${card.color}`} />
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{card.title}</p>
                  <h4 className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                    {card.value}
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {card.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Top Spending Categories */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Top Spending Categories</h3>
          <PieChart className="w-5 h-5 text-gray-400" />
        </div>
        
        <div className="space-y-4">
          {topCategories.map((category, index) => (
            <div key={category.category}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {category.category}
                </span>
                <span className="text-sm font-semibold text-gray-900 dark:text-white">
                  {formatCurrency(category.amount)}
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                  className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${category.percentage}%` }}
                />
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {category.percentage}% of total expenses
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Smart Insights */}
      <div className="bg-gradient-to-br from-primary-50 to-blue-100 dark:from-primary-900/20 dark:to-blue-900/20 rounded-xl p-6 border border-primary-200 dark:border-primary-800">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-primary-100 dark:bg-primary-900/40 rounded-lg">
            <ArrowRight className="w-6 h-6 text-primary-600 dark:text-primary-400" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-primary-900 dark:text-primary-300 mb-2">
              Financial Insight
            </h3>
            <div className="space-y-2 text-sm text-primary-800 dark:text-primary-400">
              {parseFloat(insights.savingsRate) >= 20 ? (
                <p>
                  🎉 Great job! Your savings rate of {insights.savingsRate}% is above the recommended 20% threshold.
                </p>
              ) : (
                <p>
                  💡 Consider reducing expenses in your top category ({topCategories[0]?.category}) to improve your savings rate.
                </p>
              )}
              
              {insights.monthlyChange < -5 && (
                <p>
                  👍 Excellent! You've reduced your monthly expenses by {Math.abs(insights.monthlyChange)}% compared to last month.
                </p>
              )}
              
              {insights.monthlyChange > 10 && (
                <p>
                  ⚠️ Your expenses increased by {insights.monthlyChange}% this month. Review your spending patterns to identify areas for improvement.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* This Month Summary */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">This Month at a Glance</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Total Income</p>
            <p className="text-xl font-bold text-green-600">
              {formatCurrency(state.transactions
                .filter(t => t.type === 'income' && t.date.startsWith(new Date().toISOString().substring(0, 7)))
                .reduce((sum, t) => sum + t.amount, 0)
              )}
            </p>
          </div>
          <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Total Expenses</p>
            <p className="text-xl font-bold text-red-600">
              {formatCurrency(insights.thisMonthExpenses)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
