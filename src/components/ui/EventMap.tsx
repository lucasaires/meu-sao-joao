'use client';

import { useEffect, useRef, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

interface EventLocation {
  id: number;
  name: string;
  title: string;
  date: string;
  time: string;
  lat: number;
  lng: number;
}

interface EventMapProps {
  events: EventLocation[];
  selectedEventId?: number | null;
  height?: string;
  onEventSelected?: (id: number) => void;
}

// Componente para fazer o mapa centralizar em um determinado ponto
function ChangeView({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, 16);
  }, [center, map]);
  return null;
}

export default function EventMap({ events, selectedEventId = null, height = '500px', onEventSelected }: EventMapProps) {
  const [mapKey, setMapKey] = useState(Date.now());
  const mapRef = useRef<L.Map | null>(null);

  const defaultCenter: [number, number] = [-7.2237396, -35.8901559]; // Recife como ponto padrão
  
  const selectedEvent = selectedEventId 
    ? events.find(e => e.id === selectedEventId) 
    : null;
  
  const center = selectedEvent 
    ? [selectedEvent.lat, selectedEvent.lng] as [number, number] 
    : defaultCenter;

  useEffect(() => {
    // Forçar re-renderização do mapa quando o componente montar no cliente
    setMapKey(Date.now());
    
    // Corrigindo o problema de ícones do Leaflet no Next.js
    delete L.Icon.Default.prototype._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
      iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
      shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png'
    });
  }, []);

  return (
    <div style={{ height }} className="rounded-lg overflow-hidden border border-gray-200 shadow-md">
      <MapContainer 
        key={mapKey}
        center={center} 
        zoom={14} 
        style={{ height: '100%', width: '100%' }}
        whenCreated={(map) => { mapRef.current = map; }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {selectedEvent && <ChangeView center={[selectedEvent.lat, selectedEvent.lng]} />}
        
        {events.map((event) => (
          <Marker 
            key={event.id} 
            position={[event.lat, event.lng]}
            eventHandlers={{
              click: () => {
                if (onEventSelected) {
                  onEventSelected(event.id);
                }
              }
            }}
          >
            <Popup>
              <div className="p-2">
                <h3 className="font-bold text-sm">{event.title}</h3>
                <p className="text-xs">{event.date} • {event.time}</p>
                <p className="text-xs text-gray-600">{event.name}</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}