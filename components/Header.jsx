
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { MenuIcon, SearchIcon, UserCircleIcon, BellIcon, ChevronDownIcon, DonateIcon } from './icons';

const Header = ({ toggleSidebar, pageTitle }) => {
    const { user, role: userRole, logout } = useAuth();
    const notifications = []; // placeholder — no notifications in InsForge context yet
    const navigate = useNavigate();
    const [userDropdownOpen, setUserDropdownOpen] = useState(false);
    const [notificationDropdownOpen, setNotificationDropdownOpen] = useState(false);

    const userDropdownRef = useRef(null);
    const notificationDropdownRef = useRef(null);

    const handleLogout = () => {
        logout();
        navigate(userRole === 'admin' ? '/admin-login' : '/login');
    };

    const handleClickOutside = useCallback((event) => {
        if (userDropdownRef.current && !userDropdownRef.current.contains(event.target)) {
            setUserDropdownOpen(false);
        }
        if (notificationDropdownRef.current && !notificationDropdownRef.current.contains(event.target)) {
            setNotificationDropdownOpen(false);
        }
    }, []);

    useEffect(() => {
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [handleClickOutside]);

    const userName = userRole === 'admin' ? 'Admin' : `${user?.firstName} ${user?.lastName}`;

    return (
        <header className="flex items-center justify-between px-6 py-4 bg-white border-b border-gray-100 shadow-sm z-10 sticky top-0">
            <div className="flex items-center">
                <button onClick={toggleSidebar} className="text-gray-500 focus:outline-none lg:hidden">
                    <MenuIcon />
                </button>
                <div className="relative mx-4 lg:mx-0">
                    <h1 className="text-xl font-semibold text-gray-700">{pageTitle}</h1>
                </div>
            </div>

            <div className="flex items-center">
                <div className="relative hidden sm:block">
                    <input
                        className="w-full sm:w-64 md:w-80 pl-10 pr-4 py-2 text-sm text-gray-700 bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:bg-white focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all"
                        type="text"
                        placeholder="Search records, users, and resources..."
                    />
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400">
                        <SearchIcon className="w-5 h-5 pointer-events-none" />
                    </div>
                </div>

                {userRole === 'admin' && (
                    <div className="relative mx-4" ref={notificationDropdownRef}>
                        <button onClick={() => setNotificationDropdownOpen(!notificationDropdownOpen)} className="relative text-gray-600 hover:text-gray-800 focus:outline-none">
                            <BellIcon />
                            {notifications.length > 0 && <span className="absolute top-0 right-0 w-2 h-2 mt-1 -mr-1 bg-red-500 rounded-full"></span>}
                        </button>
                        {notificationDropdownOpen && (
                            <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl overflow-hidden z-10">
                                <div className="py-2 px-4 font-bold text-gray-700 border-b">Notifications ({notifications.length})</div>
                                <div className="max-h-80 overflow-y-auto">
                                    {notifications.map(notif => (
                                        <Link key={notif.id} to={notif.link} className="flex items-center px-4 py-3 border-b hover:bg-gray-100 -mx-2">
                                            {notif.type === 'application' ? (
                                                <UserCircleIcon className="h-8 w-8 rounded-full object-cover mx-1 text-gray-400" />
                                            ) : (
                                                <DonateIcon className="h-8 w-8 p-1 rounded-full object-cover mx-1 text-purple-500 bg-purple-100" />
                                            )}
                                            <p className="text-gray-600 text-sm mx-2">
                                                {notif.message}
                                                <span className="text-xs text-gray-500 block">{new Date(notif.date).toLocaleString()}</span>
                                            </p>
                                        </Link>
                                    ))}
                                </div>
                                <Link to="/admin/applications/all" className="block bg-gray-800 text-white text-center font-bold py-2">See all applications</Link>
                            </div>
                        )}
                    </div>
                )}

                <div className="relative" ref={userDropdownRef}>
                    <button onClick={() => setUserDropdownOpen(!userDropdownOpen)} className="flex items-center space-x-2 relative ml-3 focus:outline-none">
                        <UserCircleIcon className="w-8 h-8 text-gray-600" />
                        <span className="hidden md:inline text-gray-700 font-semibold">{userName}</span>
                        <ChevronDownIcon className="w-5 h-5 text-gray-600" />
                    </button>
                    {userDropdownOpen && (
                        <div className="absolute right-0 mt-3 w-48 bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100 z-50 transform opacity-100 scale-100 transition-all origin-top-right">
                            <div className="px-4 py-3 border-b border-gray-100 bg-gray-50">
                                <p className="text-sm font-medium text-gray-900 truncate">{userName}</p>
                                <p className="text-xs text-gray-500 truncate">{userRole === 'admin' ? 'Administrator' : 'User'}</p>
                            </div>
                            {userRole === 'user' && <Link to="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-brand-50 hover:text-brand-700 transition-colors">Edit Profile</Link>}
                            <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 hover:text-red-700 transition-colors">Sign Out</button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;
