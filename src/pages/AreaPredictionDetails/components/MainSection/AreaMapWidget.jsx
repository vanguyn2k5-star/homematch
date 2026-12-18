import React, { useEffect } from 'react';
import { MapPin, Layers, Plus, Minus, Home } from 'lucide-react';
import { useAreaPrediction } from '../../AreaPredictionDetails';
import { MapContainer, TileLayer, Marker, Popup, Polygon } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './AreaMapWidget.css';

// Custom Marker for Potential Areas
const createAreaIcon = (area) => {
  const html = `
    <div style="
      background-color: ${area.growth > 15 ? '#8B5CF6' : '#3B82F6'}; 
      color: white; 
      padding: 4px 10px; 
      border-radius: 20px; 
      font-weight: bold; 
      font-size: 12px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.2);
      border: 2px solid white;
      white-space: nowrap;
      transform: translate(-50%, -100%);
    ">
      ${area.name}
    </div>
  `;
  return L.divIcon({
    html,
    className: '',
    iconSize: [0, 0],
    iconAnchor: [0, 0]
  });
};

const AreaMapWidget = () => {
  const prediction = useAreaPrediction();

  if (!prediction) return null;

  // Fallback coords if no potential areas
  const centerLat = prediction.potentialAreas?.[0]?.lat || 10.8231;
  const centerLng = prediction.potentialAreas?.[0]?.lng || 106.6297; 

  // Hardcode a mock polygon around Thu Duc for demonstration
  const polygonCoords = [
    [10.8494, 106.7537],
    [10.7712, 106.7212],
    [10.7981, 106.7915],
    [10.8322, 106.7588],
    [10.8494, 106.7537]
  ];

  return (
    <div className="apd-block" style={{ padding: '24px 24px 0 24px' }}>
      <div className="amw-header">
        <div className="amw-header-left">
          <h2 className="amw-title">Khu vực {prediction.name}</h2>
          <div className="amw-loc">
            <MapPin size={14} /> {prediction.areaInfo?.location || `${prediction.name}, ${prediction.city}`}
          </div>
          <div className="amw-badge">Khu vực đang theo dõi</div>
        </div>
        
        <button className="amw-btn-compare" onClick={(e) => { e.preventDefault(); window.location.href='/so-sanh'; }}>
          <Layers size={14} /> So sánh khu vực
        </button>
      </div>
      
      <div className="amw-map-container" style={{ position: 'relative', height: '400px', borderRadius: '12px', overflow: 'hidden', marginTop: '16px', zIndex: 0 }}>
        <MapContainer center={[centerLat, centerLng]} zoom={12} style={{ height: '100%', width: '100%' }} zoomControl={false}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors, &copy; <a href="https://www.esri.com/">Esri</a>'
            url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}"
          />
          {prediction.potentialAreas?.map((area) => (
             <Marker key={area.id} position={[area.lat, area.lng]} icon={createAreaIcon(area)}>
               <Popup>
                 <strong>{area.name}</strong><br/>
                 Giá TB: <span style={{color: '#F97316', fontWeight: 'bold'}}>{area.price} tr/m²</span><br/>
                 Tăng trưởng: <span style={{color: '#10B981', fontWeight: 'bold'}}>+{area.growth}%</span>
               </Popup>
             </Marker>
          ))}
          <Polygon positions={polygonCoords} pathOptions={{ color: '#7C3AED', fillColor: '#7C3AED', fillOpacity: 0.2 }} />
        </MapContainer>
        
        {/* Legend */}
        <div className="amw-legend" style={{ position: 'absolute', bottom: '16px', left: '16px', zIndex: 1000, background: 'white', padding: '12px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
          <div className="amw-legend-title" style={{ fontSize: '12px', fontWeight: 'bold', marginBottom: '8px' }}>Tiềm năng tăng trưởng</div>
          <div className="amw-legend-item" style={{ fontSize: '12px', marginBottom: '4px' }}><span className="amw-dot very-high" style={{ display: 'inline-block', width: '10px', height: '10px', borderRadius: '50%', background: '#8B5CF6', marginRight: '6px' }}></span> Rất cao</div>
          <div className="amw-legend-item" style={{ fontSize: '12px', marginBottom: '4px' }}><span className="amw-dot high" style={{ display: 'inline-block', width: '10px', height: '10px', borderRadius: '50%', background: '#3B82F6', marginRight: '6px' }}></span> Cao</div>
        </div>
      </div>
    </div>
  );
};

export default AreaMapWidget;
