import SummaryCards from './SummaryCards';
import BalanceTrendChart from './BalanceTrendChart';
import SpendingBreakdown from './SpendingBreakdown';

export default function Dashboard() {
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Dashboard Overview</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Your financial activity at a glance
        </p>
      </div>

      <SummaryCards />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BalanceTrendChart />
        <SpendingBreakdown />
      </div>
    </div>
  );
}
