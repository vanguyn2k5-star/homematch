import React, { useState } from 'react';
import { ChevronRight, MapPin, Maximize, BedDouble, Bath } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './AreaProperties.css';

const AreaPropertiesLive = ({ areaData, loading }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('property');
  const items = activeTab === 'land' ? (areaData?.lands || []) : (areaData?.properties || []);
  return <div className="area-properties">
    <div className="properties-header"><h3 className="card-title">Bất động sản trong khu vực</h3><button type="button" onClick={() => navigate('/mua-nha')} className="view-all-link">Xem tất cả <ChevronRight size={14} /></button></div>
    <div className="properties-tabs"><button className={`prop-tab-btn ${activeTab === 'property' ? 'active' : ''}`} onClick={() => setActiveTab('property')}>Nhà</button><button className={`prop-tab-btn ${activeTab === 'land' ? 'active' : ''}`} onClick={() => setActiveTab('land')}>Đất</button></div>
    <div className="properties-grid">
      {loading ? <div className="area-empty-state">Đang tải bất động sản...</div> : items.length === 0 ? <div className="area-empty-state">Khu vực này hiện chưa có bất động sản phù hợp.</div> : items.map(item => {
        const isLand = activeTab === 'land';
        const detailPath = isLand ? `/mua-dat/${item.LandId}` : `/chi-tiet-nha/${item.PropertyId}`;
        return <div key={isLand ? item.LandId : item.PropertyId} className="prop-card">
          <div className="prop-img-wrap"><div className="prop-img" aria-hidden="true" /></div>
          <div className="prop-content"><h4 className="prop-title">{item.Title}</h4><div className="prop-location"><MapPin size={12} /><span>{item.City || item.Address || 'Chưa có vị trí'}</span></div><div className="prop-features"><div className="prop-feature"><Maximize size={14} /><span>{item.Area ? `${item.Area} m²` : 'Chưa có diện tích'}</span></div>{!isLand && item.Bedrooms ? <div className="prop-feature"><BedDouble size={14} /><span>{item.Bedrooms} PN</span></div> : null}{!isLand && item.Bathrooms ? <div className="prop-feature"><Bath size={14} /><span>{item.Bathrooms} WC</span></div> : null}</div><div className="prop-price-row"><span className="prop-price-main">{item.Price != null ? `${Number(item.Price).toLocaleString('vi-VN')} đ` : 'Chưa có giá'}</span></div><button type="button" className="prop-detail-btn" onClick={() => navigate(detailPath)}>Xem chi tiết <ChevronRight size={14} /></button></div>
        </div>;
      })}
    </div>
  </div>;
};

export default AreaPropertiesLive;