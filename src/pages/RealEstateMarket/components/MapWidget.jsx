import React from 'react';
import { Info, Plus, Minus, Maximize } from 'lucide-react';

const MapWidget = () => {
  return (
    <div className="prediction-widget map-widget" style={{ position: 'relative', padding: 0, overflow: 'hidden', borderRadius: '16px', border: '1px solid #E5E7EB', background: '#F8FAFC', display: 'flex' }}>
      
      {/* Title */}
      <div style={{ position: 'absolute', top: '24px', left: '24px', zIndex: 10, display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.9)', padding: '10px 16px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
        <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#111827', margin: 0 }}>
          Bản đồ tăng trưởng giá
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
        src="/images/du-doan/ban-do.png" 
        alt="Bản đồ tăng trưởng giá" 
        style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'contain' }} 
      />
    </div>
  );
};

export default MapWidget;
