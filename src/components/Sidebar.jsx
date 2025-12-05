import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, ArrowRightLeft, Tag, TrendingUp, Settings, LogOut } from 'lucide-react';

const Sidebar = () => {
    const [showSignOutModal, setShowSignOutModal] = useState(false);
    const navigate = useNavigate();

    const menuItems = [
        { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { path: '/transactions', label: 'Transactions', icon: ArrowRightLeft },
        { path: '/category', label: 'Category', icon: Tag },
        { path: '/analytics', label: 'Analytics', icon: TrendingUp },
        { path: '/settings', label: 'Settings', icon: Settings },
    ];

    const handleSignOut = () => {
        // Add your sign-out logic here
        // For example: clear local storage, clear tokens, etc.
        localStorage.clear();
        sessionStorage.clear();
        
        // Redirect to login page
        navigate('/login');
        
        // Close modal
        setShowSignOutModal(false);
    };

    return (
        <>
            <div className="w-64 bg-white h-screen fixed left-0 top-0 border-r border-gray-200 flex flex-col shadow-sm">
                {/* Logo Section */}
                <div className="p-6 border-b border-gray-100">
                    <div className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-xl">F</span>
                        </div>
                        <div>
                            <h1 className="text-xl font-bold text-gray-900">Finance</h1>
                            <p className="text-xs text-gray-500">Personal Tracker</p>
                        </div>
                    </div>
                </div>
                
                {/* Navigation Menu */}
                <nav className="flex-1 px-4 py-6">
                    <div className="space-y-1">
                        {menuItems.map((item) => {
                            const Icon = item.icon;
                            return (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    end
                                    className={({ isActive }) =>
                                        `w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                                            isActive
                                                ? 'bg-emerald-500 text-white shadow-md'
                                                : 'text-gray-700 hover:bg-emerald-50 hover:text-emerald-600'
                                        }`
                                    }
                                >
                                    {({ isActive }) => (
                                        <>
                                            <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                                            <span className="font-medium">{item.label}</span>
                                        </>
                                    )}
                                </NavLink>
                            );
                        })}
                    </div>
                </nav>
                
                {/* Sign Out Button */}
                <div className="p-4 border-t border-gray-100">
                    <button 
                        onClick={() => setShowSignOutModal(true)}
                        className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200 font-medium"
                    >
                        <LogOut size={20} />
                        <span>Sign Out</span>
                    </button>
                </div>
            </div>

            {/* Sign Out Confirmation Modal */}
            {showSignOutModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 p-8 animate-in fade-in zoom-in duration-200">
                        <h2 className="text-2xl font-bold text-gray-900 mb-3">Sign Out?</h2>
                        <p className="text-gray-600 mb-8 leading-relaxed">
                            Are you sure you want to sign out? You'll need to sign in again to access your account.
                        </p>
                        
                        <div className="flex gap-3">
                            <button
                                onClick={() => setShowSignOutModal(false)}
                                className="flex-1 px-6 py-3 border-2 border-emerald-500 text-emerald-600 rounded-xl font-semibold hover:bg-emerald-50 transition-all duration-200"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSignOut}
                                className="flex-1 px-6 py-3 bg-red-500 text-white rounded-xl font-semibold hover:bg-red-600 transition-all duration-200 shadow-lg shadow-red-200"
                            >
                                Sign Out
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

export default Sidebar;