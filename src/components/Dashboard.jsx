import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { DollarSign, TrendingUp, TrendingDown, Plus, ArrowUpRight, ArrowDownRight, ShoppingCart, Briefcase, Film } from 'lucide-react';

const Dashboard = () => {
    // Balance trend data
    const balanceTrendData = [
        { date: 'Jan 1', balance: 2800 },
        { date: 'Jan 5', balance: 2500 },
        { date: 'Jan 10', balance: 2900 },
        { date: 'Jan 15', balance: 2400 },
        { date: 'Jan 20', balance: 2600 },
        { date: 'Jan 25', balance: 2850 },
        { date: 'Today', balance: 2700 },
    ];

    // Recent transactions data
    const transactions = [
        {
            id: 1,
            name: 'Monthly Salary',
            category: 'Salary',
            amount: 5000.00,
            date: 'Nov 29',
            type: 'income',
            icon: TrendingUp,
            iconBg: 'bg-emerald-100',
            iconColor: 'text-emerald-600'
        },
        {
            id: 2,
            name: 'Coffee Shop',
            category: 'Food',
            amount: -4.50,
            date: 'Nov 30',
            type: 'expense',
            icon: ShoppingCart,
            iconBg: 'bg-blue-100',
            iconColor: 'text-blue-600'
        },
        {
            id: 3,
            name: 'Grocery Store',
            category: 'Food',
            amount: -89.32,
            date: 'Dec 1',
            type: 'expense',
            icon: ShoppingCart,
            iconBg: 'bg-blue-100',
            iconColor: 'text-blue-600'
        },
        {
            id: 4,
            name: 'Netflix Subscription',
            category: 'Entertainment',
            amount: -15.99,
            date: 'Dec 1',
            type: 'expense',
            icon: Film,
            iconBg: 'bg-purple-100',
            iconColor: 'text-purple-600'
        },
        {
            id: 5,
            name: 'Freelance Project',
            category: 'Freelance',
            amount: 1200.00,
            date: 'Nov 26',
            type: 'income',
            icon: Briefcase,
            iconBg: 'bg-emerald-100',
            iconColor: 'text-emerald-600'
        },
    ];

    return (
        <div className="p-8">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, clever!</h1>
                <p className="text-gray-500">Here's your financial overview for this month</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-3 gap-6 mb-8">
                {/* Total Balance Card */}
                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-start justify-between mb-4">
                        <div>
                            <p className="text-sm text-gray-500 mb-1">Total Balance</p>
                            <h3 className="text-3xl font-bold text-gray-900">$8,234.56</h3>
                        </div>
                        <div className="p-3 bg-emerald-100 rounded-lg">
                            <DollarSign size={24} className="text-emerald-600" />
                        </div>
                    </div>
                </div>

                {/* This Month Income Card */}
                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-start justify-between mb-4">
                        <div>
                            <p className="text-sm text-gray-500 mb-1">This Month Income</p>
                            <h3 className="text-3xl font-bold text-gray-900">$6,200.00</h3>
                        </div>
                        <div className="p-3 bg-emerald-100 rounded-lg">
                            <TrendingUp size={24} className="text-emerald-600" />
                        </div>
                    </div>
                </div>

                {/* This Month Expense Card */}
                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-start justify-between mb-4">
                        <div>
                            <p className="text-sm text-gray-500 mb-1">This Month Expense</p>
                            <h3 className="text-3xl font-bold text-gray-900">$1,250.50</h3>
                        </div>
                        <div className="p-3 bg-red-100 rounded-lg">
                            <TrendingDown size={24} className="text-red-600" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Balance Trend Chart */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-8">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Balance Trend</h2>
                <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={balanceTrendData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis 
                            dataKey="date" 
                            stroke="#6b7280"
                            style={{ fontSize: '12px' }}
                        />
                        <YAxis 
                            stroke="#6b7280"
                            style={{ fontSize: '12px' }}
                        />
                        <Tooltip 
                            contentStyle={{
                                backgroundColor: '#fff',
                                border: '1px solid #e5e7eb',
                                borderRadius: '8px'
                            }}
                        />
                        <Line 
                            type="monotone" 
                            dataKey="balance" 
                            stroke="#10b981" 
                            strokeWidth={3}
                            dot={false}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>

            {/* Recent Transactions */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-gray-900">Recent Transactions</h2>
                    <button className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors font-medium">
                        <Plus size={20} />
                        Add Transaction
                    </button>
                </div>

                <div className="space-y-4">
                    {transactions.map((transaction) => {
                        const Icon = transaction.icon;
                        return (
                            <div 
                                key={transaction.id}
                                className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors"
                            >
                                <div className="flex items-center gap-4">
                                    <div className={`p-3 ${transaction.iconBg} rounded-lg`}>
                                        <Icon size={20} className={transaction.iconColor} />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900">{transaction.name}</h4>
                                        <p className="text-sm text-gray-500">{transaction.category}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className={`font-bold text-lg ${
                                        transaction.type === 'income' 
                                            ? 'text-emerald-600' 
                                            : 'text-gray-900'
                                    }`}>
                                        {transaction.type === 'income' ? '+' : ''}${Math.abs(transaction.amount).toFixed(2)}
                                    </p>
                                    <p className="text-sm text-gray-500">{transaction.date}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

export default Dashboard;