import clsx from 'clsx';
import { CATEGORIES, getCategory } from '../data/categories';
import { TransactionType } from '../types';

interface CategorySelectorProps {
    selectedId: string;
    onSelect: (id: string) => void;
    type: TransactionType;
}

const CategorySelector = ({ selectedId, onSelect, type }: CategorySelectorProps) => {
    const filteredCategories = CATEGORIES.filter((c) => c.type === type);

    return (
        <div className="grid grid-cols-4 gap-3">
            {filteredCategories.map((category) => {
                const isSelected = selectedId === category.id;
                return (
                    <button
                        key={category.id}
                        type="button"
                        onClick={() => onSelect(category.id)}
                        className={clsx(
                            'flex flex-col items-center justify-center p-3 rounded-xl transition-all duration-200 border-2',
                            isSelected
                                ? 'border-primary bg-primary/5 shadow-md scale-105'
                                : 'border-transparent bg-gray-50 hover:bg-gray-100 hover:scale-105'
                        )}
                    >
                        <span className="text-2xl mb-1">{category.icon}</span>
                        <span
                            className={clsx(
                                'text-[10px] font-medium text-center truncate w-full',
                                isSelected ? 'text-primary' : 'text-gray-500'
                            )}
                        >
                            {category.name}
                        </span>
                    </button>
                );
            })}
        </div>
    );
};

export default CategorySelector;
