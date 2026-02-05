import React, { useEffect, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { auth } from '../../services/firebase';

export default function Navbar() {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    useEffect(() => {
        const unsubscribe = auth.onAuthStateChanged((currentUser) => {
            setUser(currentUser);
        });
        return () => unsubscribe();
    }, []);

    const handleLogout = async () => {
        try {
            await auth.signOut();
            navigate('/login');
        } catch (error) {
            console.error('Logout failed', error);
        }
    };

    const navLinkClass = ({ isActive }) =>
        `px-4 py-2 text-sm font-medium rounded-md transition-colors ${isActive
            ? 'bg-purple-100 text-purple-700'
            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
        }`;

    return (
        <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex">
                        <div className="flex-shrink-0 flex items-center">
                            <h1 className="text-xl font-bold text-purple-700">SafeCampus Admin</h1>
                        </div>
                        <div className="hidden sm:ml-6 sm:flex sm:space-x-4 items-center ml-8">
                            <NavLink to="/" className={navLinkClass} end>
                                Dashboard
                            </NavLink>
                            <NavLink to="/locations" className={navLinkClass}>
                                Locations
                            </NavLink>
                            <NavLink to="/reports" className={navLinkClass}>
                                Reports
                            </NavLink>
                            <NavLink to="/users" className={navLinkClass}>
                                Users
                            </NavLink>
                        </div>
                    </div>
                    <div className="flex items-center">
                        <span className="text-sm text-gray-500 mr-4">
                            Admin: <NavLink to="/profile" className="font-semibold text-gray-700 hover:text-purple-600 transition-colors">{user?.displayName || user?.email || 'Loading...'}</NavLink>
                        </span>
                        <button
                            onClick={handleLogout}
                            className="text-sm text-red-600 hover:text-red-800 font-medium"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
