import { format, parseISO } from 'date-fns';
import { Trash2 } from 'lucide-react';
import clsx from 'clsx';
import type { Expense } from '../types';
import { getCategory } from '../data/categories';

interface ExpenseListProps {
    expenses: Expense[];
    onDelete: (id: string) => void;
    emptyMessage?: string;
}

const ExpenseList = ({ expenses, onDelete, emptyMessage }: ExpenseListProps) => {
    if (expenses.length === 0) {
        return (
            <div className="text-center py-10 text-gray-400 bg-white rounded-2xl border border-dashed border-gray-200">
                <p>{emptyMessage || "No transactions yet."}</p>
            </div>
        );
    }

    return (
        <div className="space-y-3">
            {expenses.map((expense) => {
                const category = getCategory(expense.category);
                return (
                    <div
                        key={expense.id}
                        className="flex items-center justify-between p-4 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow group"
                    >
                        <div className="flex items-center space-x-4">
                            <span className="text-2xl bg-gray-50 p-2 rounded-xl">{category?.icon || '✨'}</span>
                            <div>
                                <p className="font-semibold text-gray-900">{category?.name || 'Unknown'}</p>
                                <div className="flex items-center space-x-2 text-xs text-gray-400">
                                    <span>{format(parseISO(expense.date), 'MMM d, yyyy')}</span>
                                    {expense.description && (
                                        <>
                                            <span>•</span>
                                            <span className="truncate max-w-[150px]">{expense.description}</span>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center space-x-4">
                            <span
                                className={clsx(
                                    "font-bold text-lg",
                                    expense.type === 'expense' ? 'text-gray-900' : 'text-success'
                                )}
                            >
                                {expense.type === 'expense' ? '-' : '+'}£{expense.amount.toFixed(2)}
                            </span>
                            <button
                                onClick={() => onDelete(expense.id)}
                                className="text-gray-300 hover:text-danger p-2 rounded-full hover:bg-red-50 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                                aria-label="Delete transaction"
                            >
                                <Trash2 size={16} />
                            </button>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default ExpenseList;
