import { useAppContext } from '../../context/AppContext';
import { Sun, Moon, User, Shield } from 'lucide-react';

export default function Header() {
  const { state, dispatch } = useAppContext();

  const handleRoleChange = (e) => {
    dispatch({ type: 'SET_ROLE', payload: e.target.value });
  };

  const toggleDarkMode = () => {
    dispatch({ type: 'TOGGLE_DARK_MODE' });
  };

  return (
    <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Finance Dashboard</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Track and manage your finances
          </p>
        </div>

        <div className="flex items-center gap-4">
          {/* Role Switcher */}
          <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
            <div className="flex items-center gap-2 px-3 py-1.5">
              {state.role === 'viewer' ? (
                <User className="w-4 h-4 text-gray-600 dark:text-gray-300" />
              ) : (
                <Shield className="w-4 h-4 text-primary-600" />
              )}
              <select
                value={state.role}
                onChange={handleRoleChange}
                className="bg-transparent border-none text-sm font-medium focus:ring-0 cursor-pointer text-gray-700 dark:text-gray-200"
              >
                <option value="viewer">Viewer</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          </div>

          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
            aria-label="Toggle dark mode"
          >
            {state.darkMode ? (
              <Sun className="w-5 h-5 text-yellow-500" />
            ) : (
              <Moon className="w-5 h-5 text-gray-600" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
