import React from 'react';
import { MapPin, Heart, Share2, CloudSun, Users, Maximize, Navigation2 } from 'lucide-react';
import './AreaHero.css';

const AreaHero = ({ areaId, area, loading }) => {
  const displayName = loading ? 'Đang tải khu vực...' : area?.Name || 'Khu vực chưa có dữ liệu';
  return (
    <div className="area-hero">
      <img src="/images/city-skyline.png" alt={displayName} className="area-hero-bg" />
      <div className="area-hero-overlay"></div>
      
      <div className="area-hero-content">
        <div className="area-hero-left">
          <div className="area-hero-badge">
            <MapPin size={14} />
            <span>Khu vực nổi bật</span>
          </div>
          
          <h1 className="area-hero-title">{displayName}</h1>
          <p className="area-hero-subtitle">{area?.City || 'Chưa có thông tin địa giới'}</p>
          
          <div className="area-hero-score-box">
            <div className="score-circle">--</div>
            <div className="score-info">
              <span className="score-value">Chưa có dữ liệu</span>
              <span className="score-label">Tổng điểm khu vực</span>
            </div>
            <span className="score-tag">Chưa đánh giá</span>
          </div>
        </div>
        
        <div className="area-hero-right">
          <div className="area-hero-stats">
            <div className="stat-item">
              <CloudSun size={20} className="text-yellow" />
              <div className="stat-text">
                <span className="stat-val">32°C</span>
                <span className="stat-lbl">Trời nắng nhẹ</span>
              </div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <Users size={16} className="text-gray" />
              <div className="stat-text">
                <span className="stat-lbl">Dân số</span>
                <span className="stat-val-small">{area?.Population ?? 'Chưa có dữ liệu'}</span>
              </div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <Maximize size={16} className="text-gray" />
              <div className="stat-text">
                <span className="stat-lbl">Diện tích</span>
                <span className="stat-val-small">{area?.AreaKm2 ? `${area.AreaKm2} km²` : 'Chưa có dữ liệu'}</span>
              </div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <Navigation2 size={16} className="text-gray" />
              <div className="stat-text">
                <span className="stat-lbl">Vị trí</span>
                <span className="stat-val-small">{area?.Latitude && area?.Longitude ? `${area.Latitude}, ${area.Longitude}` : 'Chưa có tọa độ'}</span>
              </div>
            </div>
          </div>
          
          <div className="area-hero-actions">
            <button className="area-action-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}><Heart size={16} /> Lưu khu vực</button>
            <button className="area-action-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}><Share2 size={16} /> Chia sẻ</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AreaHero;
