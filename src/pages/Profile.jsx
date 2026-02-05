import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout/Layout';

export default function Profile() {
    const [user, setUser] = useState({
        name: '',
        email: '',
        phone: '',
        location: '',
        role: ''
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    useEffect(() => {
        // Simulate fetching user data
        // In a real app, you might fetch this from Firebase Auth or Firestore
        // const currentUser = auth.currentUser; 
        // fetch from db...

        setTimeout(() => {
            setUser({
                name: 'Admin User',
                email: 'admin@safecampus.com',
                phone: '+60123456789',
                location: 'Admin Office',
                role: 'Administrator'
            });
            setLoading(false);
        }, 800);
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setUser(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSaving(true);
        setMessage({ type: '', text: '' });

        // Simulate API call
        setTimeout(() => {
            setSaving(false);
            setMessage({ type: 'success', text: 'Profile updated successfully!' });
        }, 1000);
    };

    return (
        <Layout>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800">My Profile</h1>
                <p className="text-gray-500 mt-1">Manage your account information</p>
            </div>

            <div className="max-w-3xl">
                {message.text && (
                    <div className={`mb-6 p-4 rounded-lg ${message.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
                        {message.text}
                    </div>
                )}

                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-8">
                        {loading ? (
                            <div className="flex justify-center py-12">
                                <span className="text-gray-500">Loading profile...</span>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit}>
                                <div className="flex flex-col md:flex-row gap-8 mb-8">
                                    <div className="flex-shrink-0 flex justify-center md:justify-start">
                                        <div className="w-32 h-32 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 text-4xl font-bold border-4 border-white shadow-md">
                                            {user.name.charAt(0)}
                                        </div>
                                    </div>

                                    <div className="flex-grow space-y-6">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                                                <input
                                                    type="text"
                                                    name="name"
                                                    value={user.name}
                                                    onChange={handleChange}
                                                    className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all"
                                                    required
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                                                <input
                                                    type="email"
                                                    name="email"
                                                    value={user.email}
                                                    disabled
                                                    className="w-full px-4 py-2 rounded-lg border border-gray-200 bg-gray-50 text-gray-500 cursor-not-allowed"
                                                />
                                                <p className="text-xs text-gray-400 mt-1">Email cannot be changed</p>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                                                <input
                                                    type="tel"
                                                    name="phone"
                                                    value={user.phone}
                                                    onChange={handleChange}
                                                    className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">Campus Location</label>
                                                <input
                                                    type="text"
                                                    name="location"
                                                    value={user.location}
                                                    onChange={handleChange}
                                                    placeholder="e.g. Block A, Office 302"
                                                    className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
                                            <input
                                                type="text"
                                                value={user.role}
                                                disabled
                                                className="w-full px-4 py-2 rounded-lg border border-gray-200 bg-gray-50 text-gray-500"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-6 border-t border-gray-100 flex justify-end">
                                    <button
                                        type="submit"
                                        disabled={saving}
                                        className={`px-6 py-2.5 rounded-lg text-white font-medium shadow-sm transition-all ${saving
                                                ? 'bg-purple-400 cursor-wait'
                                                : 'bg-purple-600 hover:bg-purple-700 hover:shadow-md'
                                            }`}
                                    >
                                        {saving ? 'Saving...' : 'Save Changes'}
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </Layout>
    );
}
