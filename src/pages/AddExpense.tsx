import { useNavigate } from 'react-router-dom';
import ExpenseForm from '../components/ExpenseForm';
import { useExpenses } from '../hooks/useExpenses';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const AddExpense = () => {
    const navigate = useNavigate();
    const { addExpense } = useExpenses();

    const handleAdd = (data: any) => {
        addExpense(data);
        navigate('/'); // Go back to dashboard after adding
    };

    return (
        <div className="max-w-xl mx-auto space-y-6 animate-in slide-in-from-bottom-8 duration-500">
            <div className="flex items-center space-x-4 mb-6">
                <Link to="/" className="p-2 -ml-2 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors">
                    <ArrowLeft size={24} />
                </Link>
                <h1 className="text-2xl font-bold text-gray-900">Add Transaction</h1>
            </div>

            <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-100">
                <ExpenseForm onSubmit={handleAdd} />
            </div>
        </div>
    );
};

export default AddExpense;
