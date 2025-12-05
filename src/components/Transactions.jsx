import React, { useState } from 'react';
import { Download, Plus, Search, Filter, Edit2, Trash2 } from 'lucide-react';

const Transactions = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [typeFilter, setTypeFilter] = useState('all');
    const [categoryFilter, setCategoryFilter] = useState('all');

    // Sample transactions data
    const [transactions, setTransactions] = useState([
        {
            id: 1,
            name: 'Monthly Salary',
            category: 'Salary',
            amount: 5000.00,
            date: '11/30/2025',
            type: 'income',
            color: 'bg-emerald-500'
        },
        {
            id: 2,
            name: 'Coffee Shop',
            category: 'Food',
            amount: -4.50,
            date: '12/1/2025',
            type: 'expense',
            color: 'bg-red-500'
        },
        {
            id: 3,
            name: 'Grocery Store',
            category: 'Food',
            amount: -89.32,
            date: '12/2/2025',
            type: 'expense',
            color: 'bg-red-500'
        },
        {
            id: 4,
            name: 'Netflix Subscription',
            category: 'Entertainment',
            amount: -15.99,
            date: '12/1/2025',
            type: 'expense',
            color: 'bg-red-500'
        },
        {
            id: 5,
            name: 'Freelance Project',
            category: 'Freelance',
            amount: 1200.00,
            date: '11/26/2025',
            type: 'income',
            color: 'bg-emerald-500'
        },
    ]);

    // Calculate totals
    const totalIncome = transactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);
    
    const totalExpense = Math.abs(transactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0));
    
    const netBalance = totalIncome - totalExpense;

    const incomeCount = transactions.filter(t => t.type === 'income').length;
    const expenseCount = transactions.filter(t => t.type === 'expense').length;
    const totalCount = transactions.length;

    // Filter transactions
    const filteredTransactions = transactions.filter(transaction => {
        const matchesSearch = transaction.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            transaction.category.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesType = typeFilter === 'all' || transaction.type === typeFilter;
        const matchesCategory = categoryFilter === 'all' || transaction.category.toLowerCase() === categoryFilter.toLowerCase();
        
        return matchesSearch && matchesType && matchesCategory;
    });

    const handleClearFilters = () => {
        setSearchQuery('');
        setTypeFilter('all');
        setCategoryFilter('all');
    };

    return (
        <div className="p-8">
            {/* Header */}
            <div className="flex items-start justify-between mb-8">
                <div>
                    <h1 className="text-4xl font-bold text-gray-900 mb-2">Transactions</h1>
                    <p className="text-gray-500">View and manage all your financial transactions</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium">
                        <Download size={20} />
                        Export CSV
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors font-medium">
                        <Plus size={20} />
                        Add Transaction
                    </button>
                </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-3 gap-6 mb-8">
                {/* Total Income Card */}
                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-sm text-gray-500 mb-2">Total Income</p>
                            <h3 className="text-3xl font-bold text-emerald-600">${totalIncome.toFixed(2)}</h3>
                        </div>
                        <div className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-semibold">
                            +{incomeCount}
                        </div>
                    </div>
                </div>

                {/* Total Expense Card */}
                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-sm text-gray-500 mb-2">Total Expense</p>
                            <h3 className="text-3xl font-bold text-red-600">${totalExpense.toFixed(2)}</h3>
                        </div>
                        <div className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-semibold">
                            {expenseCount}
                        </div>
                    </div>
                </div>

                {/* Net Balance Card */}
                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-sm text-gray-500 mb-2">Net Balance</p>
                            <h3 className="text-3xl font-bold text-emerald-600">${netBalance.toFixed(2)}</h3>
                        </div>
                        <div className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-semibold">
                            {totalCount} total
                        </div>
                    </div>
                </div>
            </div>

            {/* Filters Section */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
                <div className="flex items-center gap-2 mb-6">
                    <Filter size={20} className="text-gray-600" />
                    <h3 className="text-lg font-bold text-gray-900">Filters</h3>
                </div>

                <div className="grid grid-cols-4 gap-4 items-end">
                    {/* Search Input */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Search
                        </label>
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                            <input
                                type="text"
                                placeholder="Search transactions..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                            />
                        </div>
                    </div>

                    {/* Type Filter */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Type
                        </label>
                        <select
                            value={typeFilter}
                            onChange={(e) => setTypeFilter(e.target.value)}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent appearance-none cursor-pointer"
                        >
                            <option value="all">All Types</option>
                            <option value="income">Income</option>
                            <option value="expense">Expense</option>
                        </select>
                    </div>

                    {/* Category Filter */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Category
                        </label>
                        <select
                            value={categoryFilter}
                            onChange={(e) => setCategoryFilter(e.target.value)}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent appearance-none cursor-pointer"
                        >
                            <option value="all">All Categories</option>
                            <option value="salary">Salary</option>
                            <option value="food">Food</option>
                            <option value="entertainment">Entertainment</option>
                            <option value="freelance">Freelance</option>
                        </select>
                    </div>

                    {/* Clear Filters Button */}
                    <div>
                        <button
                            onClick={handleClearFilters}
                            className="w-full px-4 py-3 text-gray-700 font-medium hover:text-gray-900 transition-colors"
                        >
                            Clear Filters
                        </button>
                    </div>
                </div>
            </div>

            {/* Transactions List */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                {filteredTransactions.length === 0 ? (
                    <div className="p-12 text-center">
                        <p className="text-gray-500">No transactions found</p>
                    </div>
                ) : (
                    <div>
                        {filteredTransactions.map((transaction) => (
                            <div
                                key={transaction.id}
                                className="flex items-center justify-between p-6 border-b border-gray-100 hover:bg-gray-50 transition-colors"
                            >
                                <div className="flex items-center gap-4">
                                    {/* Color Indicator */}
                                    <div className={`w-3 h-3 rounded-full ${transaction.color}`}></div>
                                    
                                    {/* Transaction Info */}
                                    <div>
                                        <h4 className="font-bold text-gray-900 text-lg mb-1">
                                            {transaction.name}
                                        </h4>
                                        <div className="flex items-center gap-3">
                                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                                transaction.type === 'income' 
                                                    ? 'bg-emerald-100 text-emerald-700' 
                                                    : 'bg-red-100 text-red-700'
                                            }`}>
                                                {transaction.category}
                                            </span>
                                            <span className="text-sm text-gray-500">
                                                {transaction.date}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-6">
                                    {/* Amount */}
                                    <div className="text-right">
                                        <p className={`text-2xl font-bold ${
                                            transaction.type === 'income' 
                                                ? 'text-emerald-600' 
                                                : 'text-red-600'
                                        }`}>
                                            {transaction.type === 'income' ? '+' : '-'}${Math.abs(transaction.amount).toFixed(2)}
                                        </p>
                                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                            transaction.type === 'income' 
                                                ? 'bg-emerald-100 text-emerald-700' 
                                                : 'bg-red-100 text-red-700'
                                        }`}>
                                            {transaction.type}
                                        </span>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="flex items-center gap-2">
                                        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                                            <Edit2 size={20} className="text-gray-600" />
                                        </button>
                                        <button className="p-2 hover:bg-red-50 rounded-lg transition-colors">
                                            <Trash2 size={20} className="text-red-600" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default Transactions;