import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, TrendingDown } from 'lucide-react';

const StatCard = ({ title, value, icon: Icon, trend }) => {
    return (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-sm text-gray-500 mb-2">{title}</p>
                    <h3 className="text-3xl font-bold text-gray-900">{value}</h3>
                </div>
                <div className={`p-3 rounded-lg ${trend === 'up' ? 'bg-emerald-50' : trend === 'down' ? 'bg-red-50' : 'bg-blue-50'}`}>
                    <Icon size={24} className={trend === 'up' ? 'text-emerald-600' : trend === 'down' ? 'text-red-600' : 'text-blue-600'} />
                </div>
            </div>
        </div>
    );
};

const Analytics = () => {
    const incomeExpenseData = [
        { month: 'Jan', income: 3800, expense: 2400 },
        { month: 'Feb', income: 3000, expense: 1398 },
        { month: 'Mar', income: 2000, expense: 9800 },
        { month: 'Apr', income: 2780, expense: 3908 },
        { month: 'May', income: 1890, expense: 4800 },
        { month: 'Jun', income: 2390, expense: 3800 },
    ];

    const categoryData = [
        { name: 'Food', value: 450, color: '#10b981' },
        { name: 'Transportation', value: 320, color: '#06b6d4' },
        { name: 'Entertainment', value: 280, color: '#f59e0b' },
        { name: 'Utilities', value: 200, color: '#ef4444' },
        { name: 'Other', value: 150, color: '#8b5cf6' },
    ];

    return (
        <div className="p-8">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics</h1>
                <p className="text-gray-500">Visualize your spending patterns and financial insights</p>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-3 gap-6 mb-8">
                <StatCard 
                    title="Top Category" 
                    value="$450.00" 
                    icon={TrendingDown}
                    trend="neutral"
                />
                <StatCard 
                    title="Total Income (YTD)" 
                    value="$20,940.00" 
                    icon={TrendingUp}
                    trend="up"
                />
                <StatCard 
                    title="Total Expense (YTD)" 
                    value="$10,606.00" 
                    icon={TrendingDown}
                    trend="down"
                />
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-2 gap-6 mb-8">
                {/* Income vs Expense Chart */}
                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                    <h2 className="text-xl font-bold text-gray-900 mb-6">Income vs Expense</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={incomeExpenseData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                            <XAxis dataKey="month" stroke="#6b7280" />
                            <YAxis stroke="#6b7280" />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="income" fill="#10b981" name="income" />
                            <Bar dataKey="expense" fill="#ef4444" name="expense" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Spending by Category Chart */}
                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                    <h2 className="text-xl font-bold text-gray-900 mb-6">Spending by Category</h2>
                    <div className="flex items-center justify-center gap-8">
                        <ResponsiveContainer width="60%" height={300}>
                            <PieChart>
                                <Pie
                                    data={categoryData}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    outerRadius={100}
                                    fill="#8884d8"
                                    dataKey="value"
                                >
                                    {categoryData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                        
                        {/* Legend */}
                        <div className="flex flex-col gap-2">
                            {categoryData.map((category) => (
                                <div key={category.name} className="flex items-center gap-2">
                                    <div 
                                        className="w-3 h-3 rounded-full" 
                                        style={{ backgroundColor: category.color }}
                                    />
                                    <span className="text-sm text-gray-600">{category.name}:</span>
                                    <span className="text-sm font-semibold" style={{ color: category.color }}>
                                        ${category.value.toFixed(2)}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Summary Section */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Summary</h2>
                <div className="grid grid-cols-3 gap-8">
                    <div>
                        <p className="text-sm text-gray-500 mb-2">Savings Rate</p>
                        <p className="text-4xl font-bold text-emerald-600">52%</p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 mb-2">Average Monthly Expense</p>
                        <p className="text-4xl font-bold text-gray-900">$1,767.67</p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 mb-2">Average Monthly Income</p>
                        <p className="text-4xl font-bold text-gray-900">$3,490.00</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Analytics;