import React from 'react';
import { useLocation } from 'react-router-dom';
import { User } from 'lucide-react';

const Navbar = () => {
    const location = useLocation();
    
    // Map routes to their display names
    const routeNames = {
        '/': 'Dashboard',
        '/transactions': 'Transactions',
        '/category': 'CategoryManager',
        '/analytics': 'Analytics',
        '/settings': 'Settings',
    };
    
    // Get the current page name
    const currentPage = routeNames[location.pathname] || 'Dashboard';
    
    return (
        <nav className="w-full bg-white border-b border-gray-200 px-6 py-4">
            <div className="flex items-center justify-between">
                {/* Left side - Active page title */}
                <h1 className="text-2xl font-bold text-gray-900">
                    {currentPage}
                </h1>
                
                {/* Right side - User info */}
                <div className="flex items-center gap-3">
                    <div className="text-right">
                        <p className="text-sm font-semibold text-gray-900">
                            Jean de DIEU
                        </p>
                        <p className="text-sm text-gray-500">
                            dushimiyimanajde@gmail.com
                        </p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                        <User className="w-5 h-5 text-gray-600" />
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;