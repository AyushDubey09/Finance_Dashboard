import { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import TransactionFilters from './TransactionFilters';
import TransactionList from './TransactionList';
import TransactionModal from './TransactionModal';
import ExportButton from './ExportButton';
import { Plus } from 'lucide-react';

export default function Transactions() {
  const { state } = useAppContext();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);

  const handleEdit = (transaction) => {
    setEditingTransaction(transaction);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTransaction(null);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Transactions</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Manage and track your financial transactions
          </p>
        </div>

        <div className="flex gap-2">
          <ExportButton />
          {state.role === 'admin' && (
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              <Plus className="w-5 h-5" />
              Add Transaction
            </button>
          )}
        </div>
      </div>

      <TransactionFilters />
      <TransactionList onEdit={handleEdit} />
      
      <TransactionModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        editingTransaction={editingTransaction}
      />
    </div>
  );
}
