import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix Leaflet marker icon issue in React
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

// Helper component to auto-fit map to markers
function MapBounds({ incidents }) {
    const map = useMap();

    useEffect(() => {
        if (incidents && incidents.length > 0) {
            const markers = incidents
                .filter(i => i.latitude && i.longitude)
                .map(i => [i.latitude, i.longitude]);

            if (markers.length > 0) {
                const bounds = L.latLngBounds(markers);
                map.fitBounds(bounds, { padding: [50, 50] });
            }
        }
    }, [incidents, map]);

    return null;
}

export default function IncidentMap({ incidents }) {
    // Default center (Singapore) - used only if no incidents
    const defaultPosition = [1.3521, 103.8198];

    return (
        <div className="h-full w-full rounded-xl overflow-hidden shadow-lg border border-gray-100 relative z-0">
            <MapContainer
                center={defaultPosition}
                zoom={10}
                style={{ height: '100%', width: '100%' }}
            >
                <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                />

                <MapBounds incidents={incidents} />

                {incidents.map((incident) => (
                    (incident.latitude && incident.longitude) && (
                        <Marker
                            key={incident.id}
                            position={[incident.latitude, incident.longitude]}
                        >
                            <Popup>
                                <div className="p-1">
                                    <span className="font-bold text-purple-700">{incident.type}</span>
                                    <br />
                                    <span className="text-sm text-gray-600">{incident.time}</span>
                                    <br />
                                    <p className="text-sm mt-1">{incident.description}</p>
                                </div>
                            </Popup>
                        </Marker>
                    )
                ))}
            </MapContainer>
        </div>
    );
}
