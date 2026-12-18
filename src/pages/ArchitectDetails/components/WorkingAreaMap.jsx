import React from 'react';
import { MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Circle, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import './WorkingAreaMap.css';

// Fix for default Leaflet icon missing issue in Webpack/Vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const WorkingAreaMap = ({ architect }) => {
  const navigate = useNavigate();

  if (!architect) return null;

  // Simple coordinate mapper for mock locations
  const getCoordinates = (city, district) => {
    const loc = `${city}-${district}`.toLowerCase();
    if (loc.includes('hồ chí minh') && loc.includes('quận 2')) return [10.7876, 106.7402];
    if (loc.includes('hồ chí minh') && loc.includes('quận 4')) return [10.7600, 106.7020];
    if (loc.includes('hà nội') && loc.includes('tây hồ')) return [21.0664, 105.8115];
    if (loc.includes('đà nẵng') && loc.includes('sơn trà')) return [16.0827, 108.2435];
    if (loc.includes('đà nẵng') && loc.includes('hải châu')) return [16.0506, 108.2198];
    return [10.762622, 106.660172]; // Default HCM
  };

  const position = getCoordinates(architect.location.city, architect.location.district);

  return (
    <div className="ad-card">
      <h3 className="ad-card-title">Bản đồ & khu vực làm việc</h3>
      <div 
        className="wa-map-container" 
        style={{ height: '300px', width: '100%', borderRadius: '12px', overflow: 'hidden', position: 'relative', zIndex: 1, marginBottom: '20px' }}
      >
        <MapContainer center={position} zoom={13} style={{ height: '100%', width: '100%' }}>
          <TileLayer
            attribution='&copy; <a href="https://www.esri.com/">Esri</a>'
            url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}"
          />
          <Circle 
            center={position} 
            radius={3000} 
            pathOptions={{ color: '#3B82F6', fillColor: '#3B82F6', fillOpacity: 0.1, weight: 1 }} 
          />
          <Marker position={position}>
            <Popup>
              {architect.location.district}, {architect.location.city}
            </Popup>
          </Marker>
        </MapContainer>
        {/* Transparent overlay to catch clicks if we want to route instead of interact */}
        <div 
          onClick={() => navigate('/ban-do')}
          style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1000, cursor: 'pointer', background: 'rgba(255,255,255,0)' }}
          title="Nhấn để xem bản đồ chi tiết"
        />
      </div>
      <div className="wa-info">
        <MapPin size={16} className="text-blue flex-shrink-0" />
        <p className="wa-text">
          Hoạt động chủ yếu tại {architect.location.city} và các khu vực lân cận
          <br/>
          <span className="wa-text-sub">(Tập trung ở: {architect.location.district})</span>
        </p>
      </div>
    </div>
  );
};

export default WorkingAreaMap;
