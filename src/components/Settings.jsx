import React, { useState } from 'react';
import { Lock, Bell, Download, Shield, AlertTriangle } from 'lucide-react';

const Settings = () => {
    const [fullName, setFullName] = useState('JADO');
    const [email, setEmail] = useState('dushimiyimanajde@gmail.com');
    const [currency, setCurrency] = useState('USD');
    const [emailNotifications, setEmailNotifications] = useState(true);

    return (
        <div className="p-8">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Settings</h1>
                <p className="text-gray-500">Manage your account preferences and settings</p>
            </div>

            <div className="max-w-3xl space-y-6">
                {/* Profile Settings Section */}
                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                    <h2 className="text-xl font-bold text-gray-900 mb-6">Profile Settings</h2>
                    
                    {/* Full Name Input */}
                    <div className="mb-6">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Full Name
                        </label>
                        <input
                            type="text"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        />
                    </div>

                    {/* Email Address Input */}
                    <div className="mb-6">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Email Address
                        </label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        />
                    </div>

                    {/* Change Password Button */}
                    <button className="flex items-center gap-2 text-gray-700 hover:text-gray-900 font-medium transition-colors">
                        <Lock size={18} />
                        Change Password
                    </button>
                </div>

                {/* Preferences Section */}
                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                    <h2 className="text-xl font-bold text-gray-900 mb-6">Preferences</h2>
                    
                    {/* Currency Dropdown */}
                    <div className="mb-6">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Currency
                        </label>
                        <select
                            value={currency}
                            onChange={(e) => setCurrency(e.target.value)}
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent appearance-none cursor-pointer"
                        >
                            <option value="USD">US Dollar (USD)</option>
                            <option value="EUR">Euro (EUR)</option>
                            <option value="GBP">British Pound (GBP)</option>
                            <option value="JPY">Japanese Yen (JPY)</option>
                            <option value="CAD">Canadian Dollar (CAD)</option>
                        </select>
                        <p className="text-sm text-gray-500 mt-2">
                            This will be used to format all currency values
                        </p>
                    </div>

                    {/* Email Notifications Toggle */}
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-start gap-3">
                            <Bell size={20} className="text-gray-600 mt-1" />
                            <div>
                                <h4 className="font-medium text-gray-900">Email Notifications</h4>
                                <p className="text-sm text-gray-500">Receive updates about your finances</p>
                            </div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                checked={emailNotifications}
                                onChange={(e) => setEmailNotifications(e.target.checked)}
                                className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-emerald-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
                        </label>
                    </div>
                </div>

                {/* Data Management Section */}
                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                    <h2 className="text-xl font-bold text-gray-900 mb-6">Data Management</h2>
                    
                    <button className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors font-medium">
                        <Download size={20} />
                        Export Transactions as CSV
                    </button>
                    <p className="text-sm text-gray-500 mt-3">
                        Download all your transaction data in CSV format for backup or analysis.
                    </p>
                </div>

                {/* Security Section */}
                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                    <h2 className="text-xl font-bold text-gray-900 mb-6">Security</h2>
                    
                    <button className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-white border-2 border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium">
                        <Shield size={20} />
                        Enable Two-Factor Authentication
                    </button>
                    <p className="text-sm text-gray-500 mt-3">
                        Add an extra layer of security to your account
                    </p>
                </div>

                {/* Danger Zone Section */}
                <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6">
                    <div className="flex items-start gap-3 mb-4">
                        <AlertTriangle size={24} className="text-red-600 mt-1" />
                        <div>
                            <h2 className="text-xl font-bold text-red-900 mb-2">Danger Zone</h2>
                            <p className="text-sm text-red-700">
                                These actions cannot be undone. Please proceed with caution.
                            </p>
                        </div>
                    </div>
                    
                    <button className="w-full px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium">
                        Delete Account
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Settings;