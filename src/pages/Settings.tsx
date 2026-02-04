import { Trash2, Download, AlertTriangle } from 'lucide-react';
import { useExpenses } from '../hooks/useExpenses';

const Settings = () => {
    const { expenses } = useExpenses();

    const handleExport = () => {
        const dataStr = JSON.stringify(expenses, null, 2);
        const blob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `expense-export-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleClearData = () => {
        if (window.confirm('Are you sure you want to delete ALL data? This cannot be undone.')) {
            localStorage.removeItem('expenses');
            window.location.reload();
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500 max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold text-gray-900">Settings</h1>

            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-100">
                    <h2 className="text-lg font-bold text-gray-900">Data Management</h2>
                    <p className="text-gray-500 text-sm mt-1">Manage your local data.</p>
                </div>

                <div className="divide-y divide-gray-100">
                    <div className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors">
                        <div className="flex items-center space-x-4">
                            <div className="bg-primary/10 p-3 rounded-full text-primary">
                                <Download size={20} />
                            </div>
                            <div>
                                <p className="font-medium text-gray-900">Export Data</p>
                                <p className="text-sm text-gray-500">Download a JSON backup of your expenses.</p>
                            </div>
                        </div>
                        <button
                            onClick={handleExport}
                            className="px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors"
                        >
                            Export
                        </button>
                    </div>

                    <div className="p-6 flex items-center justify-between hover:bg-red-50/50 transition-colors">
                        <div className="flex items-center space-x-4">
                            <div className="bg-red-100 p-3 rounded-full text-danger">
                                <AlertTriangle size={20} />
                            </div>
                            <div>
                                <p className="font-medium text-danger">Clear All Data</p>
                                <p className="text-sm text-gray-500 text-red-400">Make sure to backup before doing this.</p>
                            </div>
                        </div>
                        <button
                            onClick={handleClearData}
                            className="px-4 py-2 border border-danger text-danger text-sm font-medium rounded-lg hover:bg-danger hover:text-white transition-colors"
                        >
                            Clear
                        </button>
                    </div>
                </div>
            </div>

            <div className="text-center text-gray-400 text-sm">
                <p>Personal Expense Tracker v1.0.0</p>
                <p className="mt-1">Built with ❤️ using React + Vite + Tailwind</p>
            </div>
        </div>
    );
};

export default Settings;
