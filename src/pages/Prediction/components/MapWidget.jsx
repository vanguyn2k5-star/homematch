import React, { useState, useEffect } from 'react';
import { Info, Plus, Minus, Maximize } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { usePrediction } from '../../../context/PredictionContext';

const MapWidget = () => {
  const { currentData } = usePrediction();
  const navigate = useNavigate();
  const [hoveredMarker, setHoveredMarker] = useState(null);
  const [mapType, setMapType] = useState(() => localStorage.getItem('hm_map_type') || 'Tiêu chuẩn');

  useEffect(() => {
    const handleStorageChange = () => {
      setMapType(localStorage.getItem('hm_map_type') || 'Tiêu chuẩn');
    };
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('map_type_changed', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('map_type_changed', handleStorageChange);
    };
  }, []);

  // We can position markers dynamically if we had a real map, 
  // but since it's an image, we'll position a few mock markers 
  // using percentage based on the data.
  // For the sake of this mock, we map the first 3 areas to fixed positions on the image.
  const markerPositions = [
    { top: '35%', left: '45%' },
    { top: '60%', left: '30%' },
    { top: '45%', left: '70%' }
  ];

  const areas = currentData?.potentialAreas || [];

  return (
    <div className="prediction-widget map-widget" style={{ position: 'relative', padding: 0, overflow: 'hidden', borderRadius: '16px', border: '1px solid #E5E7EB', background: '#F8FAFC', display: 'flex' }}>
      
      {/* Title */}
      <div style={{ position: 'absolute', top: '24px', left: '24px', zIndex: 10, display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.9)', padding: '10px 16px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
        <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#111827', margin: 0 }}>
          Bản đồ tăng trưởng giá ({currentData?.name})
        </h3>
        <Info size={16} color="#9CA3AF" />
      </div>

      {/* Map Controls */}
      <div className="map-controls" style={{ position: 'absolute', top: '24px', right: '24px', bottom: 'auto', background: 'transparent', boxShadow: 'none', zIndex: 10, display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <div style={{ background: '#fff', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <button style={{ width: '36px', height: '36px', border: 'none', background: '#fff', borderBottom: '1px solid #F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#4B5563' }} onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}><Plus size={18} /></button>
          <button style={{ width: '36px', height: '36px', border: 'none', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#4B5563' }} onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}><Minus size={18} /></button>
        </div>
        <button style={{ width: '36px', height: '36px', border: 'none', background: '#fff', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#4B5563' }} onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}><Maximize size={18} /></button>
      </div>

      {/* Real Image Map */}
      <img 
        src={
          mapType === 'Vệ tinh' ? 'https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1000' :
          mapType === 'Địa hình' ? 'https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?auto=format&fit=crop&q=80&w=1000' :
          '/images/du-doan/ban-do.png'
        } 
        alt="Bản đồ tăng trưởng giá" 
        style={{ 
          width: '100%', 
          height: '100%', 
          display: 'block', 
          objectFit: 'cover',
          filter: mapType === 'Vệ tinh' ? 'saturate(1.2) contrast(1.1)' : 'none'
        }} 
      />

      {/* Dynamic Markers overlay */}
      {areas.slice(0, 3).map((area, index) => {
        const pos = markerPositions[index];
        const isHovered = hoveredMarker === area.id;
        return (
          <div 
            key={area.id}
            style={{
              position: 'absolute',
              top: pos.top,
              left: pos.left,
              transform: 'translate(-50%, -50%)',
              zIndex: isHovered ? 20 : 15,
              cursor: 'pointer'
            }}
            onMouseEnter={() => setHoveredMarker(area.id)}
            onMouseLeave={() => setHoveredMarker(null)}
            onClick={() => navigate(`/chi-tiet-du-doan/${area.id}`)}
          >
            {/* Marker Icon */}
            <div style={{
              width: '24px', height: '24px', 
              background: '#2563EB', borderRadius: '50%', 
              border: '3px solid #fff', boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
              transition: 'all 0.3s ease',
              transform: isHovered ? 'scale(1.2)' : 'scale(1)'
            }}></div>
            
            {/* Tooltip */}
            {isHovered && (
              <div style={{
                position: 'absolute',
                top: '-10px', left: '50%', transform: 'translate(-50%, -100%)',
                background: '#fff', borderRadius: '8px', padding: '12px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
                width: 'max-content', minWidth: '150px'
              }}>
                <h4 style={{ margin: '0 0 4px 0', fontSize: '14px', color: '#111827' }}>{area.name}</h4>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '2px' }}>
                  <span style={{ color: '#6B7280' }}>Giá:</span>
                  <span style={{ fontWeight: 600, color: '#111827' }}>{area.price} tr/m²</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
                  <span style={{ color: '#6B7280' }}>Tăng trưởng:</span>
                  <span style={{ fontWeight: 600, color: '#10B981' }}>+{area.growth}%</span>
                </div>
                <div style={{
                  position: 'absolute', bottom: '-6px', left: '50%', transform: 'translateX(-50%)',
                  width: 0, height: 0, borderLeft: '6px solid transparent', borderRight: '6px solid transparent', borderTop: '6px solid #fff'
                }}></div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default MapWidget;
