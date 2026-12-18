import React, { useMemo, useState } from 'react';
import { ChevronDown, Home, Map, Plus, Minus, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './ExploreMapSection.css';

const ExploreMapLive = ({ areas = [], loading }) => {
  const navigate = useNavigate();
  const [activeType, setActiveType] = useState('all');
  const coordinates = useMemo(() => {
    const valid = areas.filter(area => area.Latitude != null && area.Longitude != null);
    if (!valid.length) return [];
    const lats = valid.map(area => Number(area.Latitude));
    const lngs = valid.map(area => Number(area.Longitude));
    const minLat = Math.min(...lats); const maxLat = Math.max(...lats);
    const minLng = Math.min(...lngs); const maxLng = Math.max(...lngs);
    return valid.map(area => ({ ...area, top: maxLat === minLat ? 50 : 15 + ((maxLat - Number(area.Latitude)) / (maxLat - minLat)) * 70, left: maxLng === minLng ? 50 : 15 + ((Number(area.Longitude) - minLng) / (maxLng - minLng)) * 70 }));
  }, [areas]);

  return <div className="explore-map-section">
    <div className="explore-map-container">
      <div className="map-header">
        <div className="map-tabs">{[['all', 'Tất cả'], ['house', 'Nhà ở'], ['land', 'Đất nền']].map(([type, label]) => <button key={type} className={`map-tab ${activeType === type ? 'active' : ''}`} onClick={() => setActiveType(type)}>{label}</button>)}</div>
        <div className="map-location-dropdown"><span>Khu vực có dữ liệu</span><ChevronDown size={14} /></div>
      </div>
      <div className="map-interactive-area">
        <div className="map-bg" />
        {loading ? <div className="explore-empty-state">Đang tải bản đồ khu vực...</div> : coordinates.length === 0 ? <div className="explore-empty-state">Chưa có tọa độ khu vực để hiển thị bản đồ.</div> : coordinates.map(area => <button key={area.AreaId} className="map-tag tag-green" style={{ top: `${area.top}%`, left: `${area.left}%` }} onClick={() => navigate(`/kham-pha-khu-vuc/${area.Slug}`)}><span className="tag-title">{area.Name}</span><span className="tag-price">{area.City || 'Xem chi tiết'}</span></button>)}
        <div className="map-legend"><span><Map size={14} /> Khu vực có tọa độ thật</span></div>
        <div className="map-zoom-controls"><button className="zoom-btn" type="button" aria-label="Phóng to"><Plus size={16} /></button><div className="zoom-divider" /><button className="zoom-btn" type="button" aria-label="Thu nhỏ"><Minus size={16} /></button></div>
      </div>
    </div>
    <div className="explore-market-stats">
      <div className="stats-header"><div><h3 className="stats-title">Tổng quan dữ liệu khu vực</h3><p className="stats-subtitle">Số liệu lấy từ cơ sở dữ liệu hiện tại</p></div><span className="stats-location">{areas.length} khu vực</span></div>
      <div className="stats-cards"><div className="stat-card"><div className="stat-icon bg-blue-light"><Home size={18} className="text-blue" /></div><div className="stat-info"><span className="stat-label">Khu vực có dữ liệu</span><span className="stat-value">{areas.length}</span><span className="stat-trend">Không suy diễn số liệu</span></div></div><div className="stat-card"><div className="stat-icon bg-green-light"><Map size={18} className="text-green" /></div><div className="stat-info"><span className="stat-label">Có tọa độ bản đồ</span><span className="stat-value">{coordinates.length}</span><span className="stat-trend">Từ Areas</span></div></div></div>
      <button type="button" className="view-all-link" onClick={() => navigate('/kham-pha-khu-vuc')}>Xem tất cả khu vực <ChevronRight size={16} /></button>
    </div>
  </div>;
};

export default ExploreMapLive;