import React, { useEffect, useState } from 'react';
import { ref, onValue } from 'firebase/database';
import { db } from '../services/firebase';
import Layout from '../components/Layout/Layout';

export default function Users() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const usersRef = ref(db, 'users');
        const unsubscribe = onValue(usersRef, (snapshot) => {
            const data = snapshot.val();
            if (data) {
                const usersList = Object.entries(data).map(([key, value]) => ({
                    id: key,
                    ...value,
                }));

                // Deduplicate by email
                const uniqueUsers = Array.from(new Map(usersList.map(item => [item.email, item])).values());

                setUsers(uniqueUsers);
            } else {
                setUsers([]);
            }
            setLoading(false);
        });
        return () => unsubscribe();
    }, []);

    return (
        <Layout>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800">User Management</h1>
                <p className="text-gray-500 mt-1">Registered SafeCampus users</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                {loading ? (
                    <div className="p-12 text-center text-gray-500">Loading users...</div>
                ) : users.length === 0 ? (
                    <div className="p-12 text-center text-gray-500">No users found.</div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 border-b border-gray-100">
                                <tr>
                                    <th className="px-6 py-4 font-semibold text-gray-600 text-sm">Username</th>
                                    <th className="px-6 py-4 font-semibold text-gray-600 text-sm">Email</th>
                                    <th className="px-6 py-4 font-semibold text-gray-600 text-sm">ID</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {users.map((user) => (
                                    <tr key={user.id} className="hover:bg-purple-50/30 transition-colors">
                                        <td className="px-6 py-4 font-medium text-gray-800">
                                            {user.username || 'N/A'}
                                        </td>
                                        <td className="px-6 py-4 text-gray-600">
                                            {user.email || 'N/A'}
                                        </td>
                                        <td className="px-6 py-4 text-gray-400 text-xs font-mono">
                                            {user.id}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </Layout>
    );
}
