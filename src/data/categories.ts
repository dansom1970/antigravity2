import type { Category } from '../types';

export const CATEGORIES: Category[] = [
    { id: 'food', name: 'Food & Dining', icon: '🍕', color: '#F59E0B', type: 'expense' },
    { id: 'transport', name: 'Transport', icon: '🚗', color: '#3B82F6', type: 'expense' },
    { id: 'housing', name: 'Housing', icon: '🏠', color: '#6366F1', type: 'expense' },
    { id: 'entertainment', name: 'Entertainment', icon: '🎮', color: '#8B5CF6', type: 'expense' },
    { id: 'shopping', name: 'Shopping', icon: '🛒', color: '#EC4899', type: 'expense' },
    { id: 'healthcare', name: 'Healthcare', icon: '💊', color: '#EF4444', type: 'expense' },
    { id: 'subscriptions', name: 'Subscriptions', icon: '📱', color: '#10B981', type: 'expense' },
    { id: 'other', name: 'Other', icon: '✨', color: '#6B7280', type: 'expense' },
    { id: 'income', name: 'Income', icon: '💰', color: '#10B981', type: 'income' },
];

export const getCategory = (id: string): Category | undefined => {
    return CATEGORIES.find(c => c.id === id);
};
