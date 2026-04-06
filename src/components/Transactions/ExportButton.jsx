import { useAppContext } from '../../context/AppContext';
import { filterTransactions } from '../../utils/helpers';
import { Download } from 'lucide-react';

export default function ExportButton() {
  const { state } = useAppContext();

  const handleExportCSV = () => {
    const filteredData = filterTransactions(state.transactions, state.filters, state.sortConfig);
    
    // CSV Header
    const headers = ['ID,Date,Type,Category,Description,Amount\n'];
    
    // CSV Rows
    const rows = filteredData.map(txn => 
      `${txn.id},${txn.date},${txn.type},${txn.category},"${txn.description}",${txn.amount}`
    );
    
    const csvContent = headers + rows.join('\n');
    
    // Create blob and download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `transactions_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <button
      onClick={handleExportCSV}
      className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
      title="Export transactions to CSV"
    >
      <Download className="w-4 h-4" />
      <span className="hidden md:inline">Export CSV</span>
    </button>
  );
}
