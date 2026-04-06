import { useAppContext } from '../../context/AppContext';
import { LayoutDashboard, Receipt, Lightbulb } from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab }) {
  const { state } = useAppContext();

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'transactions', label: 'Transactions', icon: Receipt },
    { id: 'insights', label: 'Insights', icon: Lightbulb }
  ];

  return (
    <aside className="hidden md:block w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700">
      <nav className="p-4 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <Icon className="w-5 h-5" />
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Role indicator */}
      <div className="absolute bottom-4 left-4 right-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
        <p className="text-xs text-gray-500 dark:text-gray-400">Current Role</p>
        <p className={`text-sm font-semibold mt-1 capitalize ${
          state.role === 'admin' ? 'text-primary-600' : 'text-gray-700 dark:text-gray-300'
        }`}>
          {state.role}
        </p>
        {state.role === 'viewer' && (
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
            Switch to Admin to edit data
          </p>
        )}
      </div>
    </aside>
  );
}
