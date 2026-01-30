import React, { useEffect, useState } from 'react';
import { ref, onValue, push, update, remove } from 'firebase/database';
import { db } from '../services/firebase';
import Layout from '../components/Layout/Layout';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default Leaflet markers in React
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

// Component to handle map clicks and update parent state
function LocationPicker({ position, onLocationSelect }) {
    const map = useMapEvents({
        click(e) {
            onLocationSelect(e.latlng);
        },
    });

    // Fly to position if it changes (e.g. editing mode)
    useEffect(() => {
        if (position) {
            map.flyTo(position, map.getZoom());
        }
    }, [position, map]);

    return position ? <Marker position={position} /> : null;
}

export default function Locations() {
    const [locations, setLocations] = useState([]);
    const [loading, setLoading] = useState(true);

    // UI State
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [currentId, setCurrentId] = useState(null);

    // Form State
    const [formData, setFormData] = useState({
        name: '',
        type: 'security',
        lat: '',
        lng: ''
    });

    // 1. Fetch Locations
    useEffect(() => {
        const locationsRef = ref(db, 'locations');
        const unsubscribe = onValue(locationsRef, (snapshot) => {
            const data = snapshot.val();
            if (data) {
                const locationsList = Object.entries(data).map(([key, value]) => ({
                    id: key,
                    ...value,
                }));
                // Sort by createdAt descending if available
                setLocations(locationsList.sort((a, b) => b.createdAt - a.createdAt));
            } else {
                setLocations([]);
            }
            setLoading(false);
        });
        return () => unsubscribe();
    }, []);

    // Helper: Reset Form
    const resetForm = () => {
        setFormData({ name: '', type: 'security', lat: '', lng: '' });
        setIsEditing(false);
        setCurrentId(null);
        setIsFormOpen(false);
    };

    // 2. Add Location
    const handleAddSubmit = async (e) => {
        e.preventDefault();
        if (!formData.name || !formData.lat || !formData.lng) return;

        try {
            const newLoc = {
                name: formData.name,
                type: formData.type,
                lat: parseFloat(formData.lat),
                lng: parseFloat(formData.lng),
                createdAt: Date.now()
            };
            await push(ref(db, 'locations'), newLoc);
            resetForm();
        } catch (error) {
            console.error("Error adding location", error);
        }
    };

    // 3. Prepare Edit
    const handleEditClick = (loc) => {
        setFormData({
            name: loc.name,
            type: loc.type,
            lat: loc.lat,
            lng: loc.lng || loc.long
        });
        setCurrentId(loc.id);
        setIsEditing(true);
        setIsFormOpen(true);
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // 4. Update Location
    const handleUpdateSubmit = async (e) => {
        e.preventDefault();
        if (!currentId) return;

        try {
            const updates = {
                name: formData.name,
                type: formData.type,
                lat: parseFloat(formData.lat),
                lng: parseFloat(formData.lng),
            };
            await update(ref(db, `locations/${currentId}`), updates);
            resetForm();
        } catch (error) {
            console.error("Error updating location", error);
        }
    };

    // 5. Delete Location
    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this location?')) {
            try {
                await remove(ref(db, `locations/${id}`));
            } catch (error) {
                console.error("Error deleting location", error);
            }
        }
    };

    // Map Click Handler
    const onMapClick = (latlng) => {
        setFormData(prev => ({
            ...prev,
            lat: latlng.lat.toFixed(6),
            lng: latlng.lng.toFixed(6)
        }));
    };

    // Determine Map Center: Use current form data if available, else standard Singapore center
    const defaultCenter = [1.3521, 103.8198];
    const mapCenter = (formData.lat && formData.lng) ? [parseFloat(formData.lat), parseFloat(formData.lng)] : defaultCenter;
    const markerPosition = (formData.lat && formData.lng) ? [parseFloat(formData.lat), parseFloat(formData.lng)] : null;


    return (
        <Layout>
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">Locations</h1>
                    <p className="text-gray-500 mt-1">Manage campus locations</p>
                </div>
                <button
                    onClick={() => {
                        resetForm();
                        setIsFormOpen(!isFormOpen);
                    }}
                    className={`font-semibold py-2 px-4 rounded-lg shadow-md transition-colors ${isFormOpen ? 'bg-gray-200 text-gray-700 hover:bg-gray-300' : 'bg-purple-600 hover:bg-purple-700 text-white'
                        }`}
                >
                    {isFormOpen ? 'Cancel' : '+ Add New Location'}
                </button>
            </div>

            {isFormOpen && (
                <div className="bg-white p-6 rounded-xl shadow-sm border border-purple-100 mb-8 animate-fade-in">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">
                        {isEditing ? 'Edit Location' : 'Add New Location'}
                    </h3>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Form Section */}
                        <form onSubmit={isEditing ? handleUpdateSubmit : handleAddSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Location Name</label>
                                <input
                                    type="text"
                                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 outline-none"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    placeholder="e.g. Main Gate Security"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                                <select
                                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 outline-none"
                                    value={formData.type}
                                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                >
                                    <option value="security">Security</option>
                                    <option value="clinic">Clinic</option>
                                    <option value="emergency">Emergency</option>
                                </select>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Latitude</label>
                                    <input
                                        type="number" step="any"
                                        className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 outline-none bg-gray-50"
                                        value={formData.lat}
                                        onChange={(e) => setFormData({ ...formData, lat: e.target.value })}
                                        placeholder="Click on map"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Longitude</label>
                                    <input
                                        type="number" step="any"
                                        className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 outline-none bg-gray-50"
                                        value={formData.lng}
                                        onChange={(e) => setFormData({ ...formData, lng: e.target.value })}
                                        placeholder="Click on map"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="pt-4 flex gap-3">
                                <button
                                    type="submit"
                                    className="bg-purple-600 text-white px-6 py-2 rounded-md hover:bg-purple-700 font-medium shadow-sm w-full md:w-auto"
                                >
                                    {isEditing ? 'Update Location' : 'Save Location'}
                                </button>
                                {isEditing && (
                                    <button
                                        type="button"
                                        onClick={resetForm}
                                        className="bg-white border border-gray-300 text-gray-700 px-6 py-2 rounded-md hover:bg-gray-50 font-medium w-full md:w-auto"
                                    >
                                        Cancel
                                    </button>
                                )}
                            </div>
                            <p className="text-xs text-gray-500 mt-2">
                                * Tip: You can type coordinates manually or just click on the map to set them automatically.
                            </p>
                        </form>

                        {/* Map Picker Section */}
                        <div className="h-[400px] rounded-lg overflow-hidden border border-gray-300 relative">
                            <MapContainer
                                center={defaultCenter}
                                zoom={12}
                                style={{ height: '100%', width: '100%' }}
                            >
                                <TileLayer
                                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                                />
                                <LocationPicker
                                    position={markerPosition}
                                    onLocationSelect={onMapClick}
                                />
                            </MapContainer>
                            <div className="absolute top-2 right-2 bg-white px-3 py-1 rounded-full shadow-md text-xs font-semibold text-gray-700 z-[1000] border border-gray-200">
                                Cursor Mode: Pick Location
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 border-b border-gray-100">
                            <tr>
                                <th className="px-6 py-4 font-semibold text-gray-600 text-sm">ID</th>
                                <th className="px-6 py-4 font-semibold text-gray-600 text-sm">Name</th>
                                <th className="px-6 py-4 font-semibold text-gray-600 text-sm">Type</th>
                                <th className="px-6 py-4 font-semibold text-gray-600 text-sm">Coordinates (Lat, Lng)</th>
                                <th className="px-6 py-4 font-semibold text-gray-600 text-sm">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {locations.map((loc) => (
                                <tr key={loc.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 text-xs font-mono text-gray-500">
                                        {loc.id.substring(0, 8)}...
                                    </td>
                                    <td className="px-6 py-4 font-medium text-gray-800">{loc.name}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-full text-xs font-semibold
                                            ${loc.type === 'security' ? 'bg-blue-100 text-blue-700' :
                                                loc.type === 'clinic' ? 'bg-green-100 text-green-700' :
                                                    loc.type === 'emergency' ? 'bg-red-100 text-red-700' :
                                                        'bg-gray-100 text-gray-700'}`}>
                                            {loc.type.toUpperCase()}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-gray-500 font-mono text-xs">
                                        {loc.lat}, {loc.lng || loc.long}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex gap-3">
                                            <button
                                                onClick={() => handleEditClick(loc)}
                                                className="text-purple-600 hover:text-purple-800 font-medium text-sm"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => handleDelete(loc.id)}
                                                className="text-red-500 hover:text-red-700 font-medium text-sm"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {locations.length === 0 && !loading && (
                                <tr>
                                    <td colSpan="5" className="text-center py-12 text-gray-500">
                                        No locations added yet. Click "+ Add New Location" to create one.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </Layout>
    );
}
