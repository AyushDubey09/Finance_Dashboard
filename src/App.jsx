import { useState } from 'react';
import MainLayout from './components/Layout/MainLayout';
import Dashboard from './components/Dashboard/DashboardPage';
import Transactions from './components/Transactions/TransactionsPage';
import Insights from './components/Insights/InsightsPanel';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'transactions':
        return <Transactions />;
      case 'insights':
        return <Insights />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <MainLayout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </MainLayout>
  );
}

export default App;
