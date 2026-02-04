import { Link } from 'react-router-dom';
import { useExpenses } from '../hooks/useExpenses';
import ExpenseList from '../components/ExpenseList';
import { Plus } from 'lucide-react';

const Dashboard = () => {
    const { expenses, stats, deleteExpense } = useExpenses();
    const recentExpenses = expenses.slice(0, 10); // Show last 10

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Header with Greetings */}
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                    <p className="text-gray-500 mt-1">
                        {stats.balance < 0
                            ? "Uh oh, spending a bit too much? 😅"
                            : "Looking good! Keep it up. 🚀"}
                    </p>
                </div>
                <Link
                    to="/add"
                    className="bg-primary text-white p-3 rounded-full shadow-lg shadow-primary/30 hover:bg-primary-hover hover:scale-105 transition-all md:hidden"
                >
                    <Plus size={24} />
                </Link>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Total Balance */}
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                    <p className="text-sm font-medium text-gray-400 mb-1">Total Balance</p>
                    <p className="text-4xl font-bold text-gray-900">£{stats.balance.toFixed(2)}</p>
                </div>

                {/* Income */}
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                    <p className="text-sm font-medium text-gray-400 mb-1">Income</p>
                    <p className="text-4xl font-bold text-success">+£{stats.income.toFixed(2)}</p>
                </div>

                {/* Expenses */}
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                    <p className="text-sm font-medium text-gray-400 mb-1">Expenses</p>
                    <p className="text-4xl font-bold text-danger">-£{stats.expense.toFixed(2)}</p>
                </div>
            </div>

            {/* Recent Transactions */}
            <div>
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold text-gray-900">Recent Transactions</h2>
                    <Link to="/analytics" className="text-sm text-primary font-medium hover:underline">View All</Link>
                </div>
                <ExpenseList
                    expenses={recentExpenses}
                    onDelete={deleteExpense}
                    emptyMessage="Nothing here yet! Go spend some money... or don't, we're not your financial advisor 😅"
                />
            </div>
        </div>
    );
};

export default Dashboard;
