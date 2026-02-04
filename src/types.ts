export type TransactionType = 'expense' | 'income';

export interface Category {
    id: string;
    name: string;
    icon: string; // Emoji character
    color: string; // Hex color or Tailwind class
    type: TransactionType;
}

export interface Expense {
    id: string;
    amount: number;
    category: string; // ID of the category
    description?: string;
    date: string; // ISO date string (YYYY-MM-DD)
    type: TransactionType;
    createdAt: string; // ISO timestamp
}
