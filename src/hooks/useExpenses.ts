import { useMemo } from 'react';
import useLocalStorage from './useLocalStorage';
import type { Expense } from '../types';
import { startOfMonth, endOfMonth, isWithinInterval, parseISO } from 'date-fns';

export const useExpenses = () => {
    const [expenses, setExpenses] = useLocalStorage<Expense[]>('expenses', []);

    const addExpense = (expenseData: Omit<Expense, 'id' | 'createdAt'>) => {
        const newExpense: Expense = {
            ...expenseData,
            id: crypto.randomUUID(),
            createdAt: new Date().toISOString(),
        };
        setExpenses([newExpense, ...expenses]);
    };

    const deleteExpense = (id: string) => {
        setExpenses(expenses.filter((e) => e.id !== id));
    };

    const editExpense = (id: string, updates: Partial<Omit<Expense, 'id' | 'createdAt'>>) => {
        setExpenses(
            expenses.map((e) => (e.id === id ? { ...e, ...updates } : e))
        );
    };

    const getExpensesByMonth = (date: Date) => {
        const start = startOfMonth(date);
        const end = endOfMonth(date);

        return expenses.filter((e) => {
            try {
                const expenseDate = parseISO(e.date);
                return isWithinInterval(expenseDate, { start, end });
            } catch (error) {
                return false;
            }
        });
    };

    const stats = useMemo(() => {
        const currentMonth = new Date();
        const monthlyExpenses = getExpensesByMonth(currentMonth);

        const totalIncome = monthlyExpenses
            .filter((e) => e.type === 'income')
            .reduce((acc, curr) => acc + curr.amount, 0);

        const totalExpense = monthlyExpenses
            .filter((e) => e.type === 'expense')
            .reduce((acc, curr) => acc + curr.amount, 0);

        return {
            income: totalIncome,
            expense: totalExpense,
            balance: totalIncome - totalExpense,
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [expenses]);

    return {
        expenses,
        addExpense,
        deleteExpense,
        editExpense,
        getExpensesByMonth,
        stats,
    };
};
