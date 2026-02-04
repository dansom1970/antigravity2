import { useState } from 'react';
import { format } from 'date-fns';
import { Plus, Minus, Calendar, AlertCircle } from 'lucide-react';
import clsx from 'clsx';
import CategorySelector from './CategorySelector';
import type { TransactionType } from '../types';

interface ExpenseFormProps {
    onSubmit: (data: {
        amount: number;
        category: string;
        description: string;
        date: string;
        type: TransactionType;
    }) => void;
    initialType?: TransactionType;
}

const ExpenseForm = ({ onSubmit, initialType = 'expense' }: ExpenseFormProps) => {
    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState('food'); // Default to food
    const [description, setDescription] = useState('');
    const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'));
    const [type, setType] = useState<TransactionType>(initialType);
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (!amount || parseFloat(amount) <= 0) {
            setError('Please enter a valid amount');
            return;
        }

        if (type === 'expense' && !category) {
            setError('Please select a category');
            return;
        }

        // If income, default category is 'income'
        const finalCategory = type === 'income' ? 'income' : category;

        onSubmit({
            amount: parseFloat(amount),
            category: finalCategory,
            description,
            date,
            type,
        });

        // Reset form
        setAmount('');
        setDescription('');
        // Keep category and date as is for convenience
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Type Toggle */}
            <div className="flex bg-gray-100 p-1 rounded-full w-full max-w-xs mx-auto">
                <button
                    type="button"
                    onClick={() => { setType('expense'); setCategory('food'); }}
                    className={clsx(
                        'flex-1 py-2 px-4 rounded-full text-sm font-medium transition-all duration-200 flex items-center justify-center space-x-2',
                        type === 'expense'
                            ? 'bg-white text-danger shadow-sm'
                            : 'text-gray-500 hover:text-gray-900'
                    )}
                >
                    <Minus size={16} />
                    <span>Expense</span>
                </button>
                <button
                    type="button"
                    onClick={() => { setType('income'); setCategory('income'); }}
                    className={clsx(
                        'flex-1 py-2 px-4 rounded-full text-sm font-medium transition-all duration-200 flex items-center justify-center space-x-2',
                        type === 'income'
                            ? 'bg-white text-success shadow-sm'
                            : 'text-gray-500 hover:text-gray-900'
                    )}
                >
                    <Plus size={16} />
                    <span>Income</span>
                </button>
            </div>

            {/* Amount Input */}
            <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <span className={clsx("text-2xl font-bold", type === 'expense' ? 'text-gray-400' : 'text-success/50')}>£</span>
                </div>
                <input
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="block w-full pl-10 pr-4 py-4 text-4xl font-bold text-gray-900 placeholder-gray-300 bg-transparent border-b-2 border-gray-200 focus:border-primary focus:ring-0 outline-none transition-colors text-center"
                    autoFocus
                />
            </div>

            {/* Category Selector (Only for Expense) */}
            {type === 'expense' && (
                <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Category</label>
                    <CategorySelector
                        selectedId={category}
                        onSelect={setCategory}
                        type="expense"
                    />
                </div>
            )}

            {/* Details Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Date</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                            <Calendar size={18} />
                        </div>
                        <input
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary sm:text-sm"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Description (Optional)</label>
                    <input
                        type="text"
                        placeholder={type === 'expense' ? "What did you buy?" : "Source of income"}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary sm:text-sm"
                    />
                </div>
            </div>

            {/* Error Message */}
            {error && (
                <div className="flex items-center space-x-2 text-danger text-sm bg-danger/5 p-3 rounded-lg">
                    <AlertCircle size={16} />
                    <span>{error}</span>
                </div>
            )}

            {/* Submit Button */}
            <button
                type="submit"
                className={clsx(
                    "w-full py-4 px-6 rounded-xl font-bold text-white shadow-lg transform transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]",
                    type === 'expense'
                        ? "bg-primary hover:bg-primary-hover shadow-primary/25"
                        : "bg-success hover:bg-success-600 shadow-success/25"
                )}
            >
                {type === 'expense' ? 'Add Expense' : 'Add Income'}
            </button>
        </form>
    );
};

export default ExpenseForm;
