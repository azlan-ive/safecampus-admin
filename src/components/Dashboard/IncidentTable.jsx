import React from 'react';
import { ref, update } from 'firebase/database';
import { db } from '../../services/firebase';

export default function IncidentTable({ incidents }) {

    const handleStatusChange = (incidentId, currentStatus) => {
        const newStatus = currentStatus === 'resolved' ? 'unresolved' : 'resolved';
        const incidentRef = ref(db, `incidents/${incidentId}`);

        update(incidentRef, {
            status: newStatus
        }).catch((error) => {
            console.error("Error updating status:", error);
            alert("Failed to update status");
        });
    };

    if (!incidents || incidents.length === 0) {
        return (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center text-gray-500">
                No incidents reported yet.
            </div>
        );
    }

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b border-gray-100">
                        <tr>
                            <th className="px-6 py-4 font-semibold text-gray-600 text-sm">User</th>
                            <th className="px-6 py-4 font-semibold text-gray-600 text-sm">Date/Time</th>
                            <th className="px-6 py-4 font-semibold text-gray-600 text-sm">Type</th>
                            <th className="px-6 py-4 font-semibold text-gray-600 text-sm">Description</th>
                            <th className="px-6 py-4 font-semibold text-gray-600 text-sm">Location</th>
                            <th className="px-6 py-4 font-semibold text-gray-600 text-sm">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {incidents.map((incident) => {
                            const isResolved = incident.status === 'resolved';
                            return (
                                <tr key={incident.id} className="hover:bg-purple-50/30 transition-colors">
                                    <td className="px-6 py-4 font-medium text-gray-800">
                                        {incident.username || incident.userId || 'Guest'}
                                    </td>
                                    <td className="px-6 py-4 text-gray-500 text-sm">
                                        {incident.time}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${incident.type === 'Emergency' ? 'bg-red-100 text-red-800' :
                                            incident.type === 'Maintenance' ? 'bg-yellow-100 text-yellow-800' :
                                                'bg-blue-100 text-blue-800'
                                            }`}>
                                            {incident.type}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-gray-700">
                                        {incident.description}
                                    </td>
                                    <td className="px-6 py-4 text-gray-500 text-sm">
                                        {incident.latitude?.toFixed(4)}, {incident.longitude?.toFixed(4)}
                                    </td>
                                    <td className="px-6 py-4">
                                        <button
                                            onClick={() => handleStatusChange(incident.id, incident.status || 'unresolved')}
                                            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border transition-colors cursor-pointer ${isResolved
                                                    ? 'bg-green-100 text-green-800 border-green-200 hover:bg-green-200'
                                                    : 'bg-orange-100 text-orange-800 border-orange-200 hover:bg-orange-200'
                                                }`}
                                        >
                                            <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${isResolved ? 'bg-green-500' : 'bg-orange-500'}`}></span>
                                            {isResolved ? 'Resolved' : 'Unresolved'}
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
