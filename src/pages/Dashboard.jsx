import React, { useEffect, useState } from 'react';
import { ref, onValue } from 'firebase/database';
import { db } from '../services/firebase';
import Layout from '../components/Layout/Layout';

export default function Dashboard() {
    const [stats, setStats] = useState({
        totalLocations: 0,
        totalReports: 0,
        unresolvedReports: 0
    });

    useEffect(() => {
        // Fetch Stats Logic
        const reportsRef = ref(db, 'incidents');

        const unsubReports = onValue(reportsRef, (snapshot) => {
            const data = snapshot.val();
            if (data) {
                const reportsArray = Object.values(data);
                const unresolved = reportsArray.filter(r => r.status !== 'resolved').length;

                // Calculate unique locations based on lat/lng
                const uniqueLocations = new Set();
                reportsArray.forEach(r => {
                    if (r.latitude && r.longitude) {
                        uniqueLocations.add(`${r.latitude},${r.longitude}`);
                    }
                });

                setStats({
                    totalReports: reportsArray.length,
                    unresolvedReports: unresolved,
                    totalLocations: uniqueLocations.size
                });
            } else {
                setStats({
                    totalLocations: 0,
                    totalReports: 0,
                    unresolvedReports: 0
                });
            }
        });

        return () => {
            unsubReports();
        };
    }, []);

    return (
        <Layout>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
                <p className="text-gray-500 mt-1">Overview of SafeCampus activities</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-purple-100 flex items-center justify-between">
                    <div>
                        <p className="text-gray-500 text-sm font-medium">Total Locations</p>
                        <h3 className="text-3xl font-bold text-gray-800 mt-1">{stats.totalLocations}</h3>
                    </div>
                    <div className="bg-blue-100 p-3 rounded-full text-blue-600 text-xl">🏢</div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-purple-100 flex items-center justify-between">
                    <div>
                        <p className="text-gray-500 text-sm font-medium">Total Reports Today</p>
                        {/* Simplified for demo: Showing ALL reports for now as 'Today' logic requires real timestamp parsing */}
                        <h3 className="text-3xl font-bold text-gray-800 mt-1">{stats.totalReports}</h3>
                    </div>
                    <div className="bg-purple-100 p-3 rounded-full text-purple-600 text-xl">📋</div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-purple-100 flex items-center justify-between">
                    <div>
                        <p className="text-gray-500 text-sm font-medium">Unresolved Incidents</p>
                        <h3 className="text-3xl font-bold text-red-600 mt-1">{stats.unresolvedReports}</h3>
                    </div>
                    <div className="bg-red-100 p-3 rounded-full text-red-600 text-xl">⚠️</div>
                </div>
            </div>

            <div className="mt-12 text-center text-gray-400">
                <p>Select a tab above to manage data</p>
            </div>
        </Layout>
    );
}
