import { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { useExpenses } from '../hooks/useExpenses';
import { CATEGORIES, getCategory } from '../data/categories';
import { startOfMonth, format, subMonths, getYear, getMonth } from 'date-fns';

const COLORS = CATEGORIES.map(c => c.color);

const Analytics = () => {
    const { expenses } = useExpenses();

    // Category Breakdown Data
    const categoryData = useMemo(() => {
        const expenseOnly = expenses.filter(e => e.type === 'expense');
        const grouped = expenseOnly.reduce((acc, curr) => {
            acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
            return acc;
        }, {} as Record<string, number>);

        return Object.keys(grouped).map(catId => {
            const category = getCategory(catId);
            return {
                name: category?.name || catId,
                value: grouped[catId],
                color: category?.color || '#ccc',
            };
        }).sort((a, b) => b.value - a.value);
    }, [expenses]);

    // Monthly Spending Trend (Last 6 months)
    const trendData = useMemo(() => {
        const data = [];
        for (let i = 5; i >= 0; i--) {
            const date = subMonths(new Date(), i);
            const monthStart = startOfMonth(date);
            const monthLabel = format(date, 'MMM');

            const monthlyTotal = expenses
                .filter(e =>
                    e.type === 'expense' &&
                    getYear(parseISO(e.date)) === getYear(date) &&
                    getMonth(parseISO(e.date)) === getMonth(date)
                )
                .reduce((sum, e) => sum + e.amount, 0);

            data.push({ name: monthLabel, amount: monthlyTotal });
        }
        return data;
    }, [expenses]);

    // Helper because parseISO is not imported in trendData scope?
    // I need to import parseISO inside helper or move it out.
    // Actually I used parseISO in useExpenses, here I need to import it.

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {/* Category Breakdown */}
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                    <h2 className="text-xl font-bold text-gray-900 mb-6">Spending by Category</h2>
                    <div className="h-[300px] w-full">
                        {categoryData.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={categoryData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={100}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {categoryData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        formatter={(value: number) => `£${value.toFixed(2)}`}
                                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                        ) : (
                            <div className="h-full flex items-center justify-center text-gray-400">
                                No data available
                            </div>
                        )}
                    </div>

                    {/* Legend */}
                    <div className="mt-6 space-y-3">
                        {categoryData.slice(0, 5).map((item, index) => (
                            <div key={index} className="flex items-center justify-between">
                                <div className="flex items-center space-x-2">
                                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                                    <span className="text-sm text-gray-600">{item.name}</span>
                                </div>
                                <span className="font-medium text-gray-900">£{item.value.toFixed(2)}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Monthly Trend */}
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                    <h2 className="text-xl font-bold text-gray-900 mb-6">Monthly Trend</h2>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={trendData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                                <XAxis
                                    dataKey="name"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#9CA3AF', fontSize: 12 }}
                                    dy={10}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#9CA3AF', fontSize: 12 }}
                                    tickFormatter={(value) => `£${value}`}
                                />
                                <Tooltip
                                    cursor={{ fill: '#F3F4F6' }}
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    formatter={(value: number) => [`£${value.toFixed(2)}`, 'Spent']}
                                />
                                <Bar dataKey="amount" fill="#4F46E5" radius={[6, 6, 0, 0]} maxBarSize={50} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

            </div>
        </div>
    );
};

// Need to import parseISO
import { parseISO } from 'date-fns';

export default Analytics;
