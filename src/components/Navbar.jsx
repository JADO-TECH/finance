import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { User, Loader2 } from 'lucide-react';
import { supabase } from './FinanceAuthSystem';

const Navbar = () => {
    const location = useLocation();
    const [userProfile, setUserProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    
    // Map routes to their display names
    const routeNames = {
        '/': 'Dashboard',
        '/dashboard': 'Dashboard',
        '/transactions': 'Transactions',
        '/category': 'Category Manager',
        '/analytics': 'Analytics',
        '/settings': 'Settings',
    };
    
    // Get the current page name
    const currentPage = routeNames[location.pathname] || 'Dashboard';
    
    // Fetch user profile on component mount
    useEffect(() => {
        fetchUserProfile();
    }, []);
    
    const fetchUserProfile = async () => {
        try {
            // Get current user
            const { data: { user }, error: userError } = await supabase.auth.getUser();
            
            if (userError) throw userError;
            
            if (user) {
                // Fetch profile from profiles table
                const { data: profile, error: profileError } = await supabase
                    .from('profiles')
                    .select('*')
                    .eq('new_user_id', user.id)
                    .single();
                
                if (profileError) {
                    console.error('Profile fetch error:', profileError);
                    // Fallback to auth user data if profile doesn't exist
                    setUserProfile({
                        fullnames: user.email?.split('@')[0] || 'User',
                        email: user.email
                    });
                } else {
                    setUserProfile(profile);
                }
            }
        } catch (error) {
            console.error('Error fetching user profile:', error);
        } finally {
            setLoading(false);
        }
    };
    
    // Get initials for avatar
    const getInitials = (name) => {
        if (!name) return 'U';
        const names = name.trim().split(' ');
        if (names.length >= 2) {
            return (names[0][0] + names[names.length - 1][0]).toUpperCase();
        }
        return name.substring(0, 2).toUpperCase();
    };
    
    return (
        <nav className="w-full bg-white border-b border-gray-200 px-6 py-4">
            <div className="flex items-center justify-between">
                {/* Left side - Active page title */}
                <h1 className="text-2xl font-bold text-gray-900">
                    {currentPage}
                </h1>
                
                {/* Right side - User info */}
                <div className="flex items-center gap-3">
                    {loading ? (
                        <div className="flex items-center gap-2 text-gray-500">
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span className="text-sm">Loading...</span>
                        </div>
                    ) : (
                        <>
                            <div className="text-right">
                                <p className="text-sm font-semibold text-gray-900">
                                    {userProfile?.fullnames || 'User'}
                                </p>
                                <p className="text-sm text-gray-500">
                                    {userProfile?.email || 'user@example.com'}
                                </p>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white font-semibold shadow-md">
                                {userProfile?.fullnames ? (
                                    getInitials(userProfile.fullnames)
                                ) : (
                                    <User className="w-5 h-5" />
                                )}
                            </div>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}

export default Navbar;