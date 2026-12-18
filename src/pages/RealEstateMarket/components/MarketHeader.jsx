import React from 'react';
import { MapPin, ChevronRight, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

const MarketHeader = () => {
  return (
    <div className="market-header" style={{ backgroundColor: '#fff', borderBottom: '1px solid #E5E7EB', paddingBottom: '24px' }}>
      <div className="market-header-inner" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div className="header-left" style={{ display: 'flex', flexDirection: 'column' }}>
          <div className="breadcrumb" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#6B7280', marginBottom: '24px' }}>
            <Link to="/" style={{ color: '#6B7280', textDecoration: 'none' }}>Trang chủ</Link>
            <ChevronRight size={14} />
            <Link to="/du-doan" style={{ color: '#6B7280', textDecoration: 'none' }}>Dự đoán</Link>
            <ChevronRight size={14} />
            <span className="current" style={{ color: '#111827', fontWeight: 500 }}>Thị trường bất động sản</span>
          </div>
          
          <h1 style={{ fontSize: '32px', fontWeight: 700, color: '#111827', margin: '0 0 12px 0' }}>Dự đoán thị trường bất động sản</h1>
          <p style={{ fontSize: '15px', color: '#4B5563', margin: 0 }}>Phân tích xu hướng, dự báo giá và tiềm năng tăng trưởng của thị trường bất động sản Việt Nam.</p>
        </div>
        
        <div className="header-right" style={{ display: 'flex' }}>
          <div className="location-selector" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 16px', border: '1px solid #E5E7EB', borderRadius: '8px', backgroundColor: '#fff', cursor: 'pointer', position: 'relative' }}>
            <MapPin size={18} color="#4B5563" />
            <select defaultValue="hcm" style={{ border: 'none', outline: 'none', appearance: 'none', background: 'transparent', fontSize: '14px', fontWeight: 500, color: '#111827', paddingRight: '16px', cursor: 'pointer' }}>
              <option value="hcm">TP. Hồ Chí Minh</option>
              <option value="hn">Hà Nội</option>
              <option value="dn">Đà Nẵng</option>
            </select>
            <ChevronDown size={16} color="#6B7280" className="select-arrow" style={{ position: 'absolute', right: '12px', pointerEvents: 'none' }} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketHeader;
