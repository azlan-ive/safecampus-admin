import React, { useEffect, useState } from 'react';
import { ref, onValue } from 'firebase/database';
import { db } from '../services/firebase';
import Layout from '../components/Layout/Layout';
import IncidentTable from '../components/Dashboard/IncidentTable';
import IncidentMap from '../components/Map/IncidentMap';

export default function Reports() {
    const [incidents, setIncidents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const incidentsRef = ref(db, 'incidents');
        const usersRef = ref(db, 'users');

        // We use a single listener wrapper or separate listeners. 
        // For simplicity and to ensure we have both data, we'll listen to both but process efficiently.
        // A better pattern for real-time joins is complex, but for small datasets, fetching both is fine.

        let fetchedIncidents = {};
        let fetchedUsers = {};
        let initialLoadComplete = { incidents: false, users: false };

        const processData = () => {
            if (!initialLoadComplete.incidents || !initialLoadComplete.users) return;

            const incidentsList = Object.entries(fetchedIncidents).map(([key, value]) => {
                const user = fetchedUsers[value.userId];
                return {
                    id: key,
                    ...value,
                    username: user?.username || 'Anonymous'
                };
            }).sort((a, b) => new Date(b.time) - new Date(a.time));

            setIncidents(incidentsList);
            setLoading(false);
        };

        const unsubIncidents = onValue(incidentsRef, (snapshot) => {
            fetchedIncidents = snapshot.val() || {};
            initialLoadComplete.incidents = true;
            processData();
        });

        const unsubUsers = onValue(usersRef, (snapshot) => {
            fetchedUsers = snapshot.val() || {};
            initialLoadComplete.users = true;
            processData();
        });

        return () => {
            unsubIncidents();
            unsubUsers();
        };
    }, []);

    return (
        <Layout>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800">User Reports</h1>
                <p className="text-gray-500 mt-1">Detailed list of incident reports</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
                        <h2 className="text-xl font-semibold mb-4 text-purple-700 flex items-center gap-2">
                            <span>📋</span> Reports List
                        </h2>
                        {loading ? (
                            <div className="text-center py-12">
                                <div className="animate-spin inline-block w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full"></div>
                                <p className="mt-2 text-gray-500">Loading reports...</p>
                            </div>
                        ) : (
                            <IncidentTable incidents={incidents} />
                        )}
                    </div>
                </div>

                <div className="h-[500px] lg:h-auto min-h-[400px]">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 h-full flex flex-col">
                        <h2 className="text-xl font-semibold mb-4 text-purple-700 flex items-center gap-2">
                            <span>📍</span> Location Map
                        </h2>
                        <div className="flex-1 rounded-lg overflow-hidden border border-gray-200 relative">
                            <IncidentMap incidents={incidents} />
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
