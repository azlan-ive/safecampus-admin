import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { auth } from '../../services/firebase';

export default function Sidebar() {
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await auth.signOut();
            navigate('/login');
        } catch (error) {
            console.error('Logout failed', error);
        }
    };

    const navClass = ({ isActive }) =>
        `flex items-center px-6 py-3 text-gray-600 hover:bg-purple-50 hover:text-purple-600 transition-colors ${isActive ? 'bg-purple-50 text-purple-600 border-r-4 border-purple-600' : ''
        }`;

    return (
        <div className="w-64 bg-white border-r border-gray-200 h-screen flex flex-col fixed left-0 top-0">
            <div className="p-6">
                <h1 className="text-2xl font-bold text-purple-700 flex items-center gap-2">
                    🛡️ SafeCampus
                </h1>
            </div>

            <nav className="flex-1 mt-6">
                <NavLink to="/" className={navClass} end>
                    <span className="mr-3">📊</span> Dashboard
                </NavLink>
                <NavLink to="/users" className={navClass}>
                    <span className="mr-3">👥</span> Users
                </NavLink>
            </nav>

            <div className="p-6 border-t border-gray-100">
                <button
                    onClick={handleLogout}
                    className="flex items-center text-gray-500 hover:text-red-500 transition-colors w-full"
                >
                    <span className="mr-3">🚪</span> Logout
                </button>
            </div>
        </div>
    );
}
