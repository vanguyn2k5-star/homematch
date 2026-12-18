import React from 'react';
import { ChevronRight, Home, Map, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './ExploreFeatured.css';

const formatMoney = value => value == null ? 'Chưa có dữ liệu' : `${Number(value).toLocaleString('vi-VN')} đ`;

const ExploreFeaturedLive = ({ areas = [], loading }) => {
  const navigate = useNavigate();
  return (
    <div className="explore-featured">
      <div className="featured-section-header">
        <h2 className="section-main-title">Các khu vực nổi bật</h2>
        <button type="button" onClick={() => navigate('/kham-pha-khu-vuc')} className="view-all-link">Xem tất cả <ChevronRight size={14} /></button>
      </div>
      <div className="featured-cards-grid">
        {loading ? <div className="explore-empty-state">Đang tải dữ liệu khu vực...</div> : areas.length === 0 ? <div className="explore-empty-state">Chưa có khu vực được cấu hình trong dữ liệu hệ thống.</div> : areas.map(area => (
          <div key={area.AreaId} className="area-card" onClick={() => navigate(`/kham-pha-khu-vuc/${area.Slug}`)}>
            <div className="area-card-img-wrap"><div className="area-card-img" aria-hidden="true" /><div className="area-card-heart" aria-hidden="true"><Map size={16} /></div></div>
            <div className="area-card-content">
              <div className="area-card-header"><h3 className="area-title">{area.Name}</h3><span className="badge badge-good">{area.City || 'Khu vực'}</span></div>
              <div className="area-stats-grid">
                <div className="area-stat"><Home size={14} className="text-gray" /><span className="stat-label">Vĩ độ:</span><span className="stat-val">{area.Latitude ?? 'Chưa có'}</span></div>
                <div className="area-stat"><Map size={14} className="text-gray" /><span className="stat-label">Kinh độ:</span><span className="stat-val">{area.Longitude ?? 'Chưa có'}</span></div>
                <div className="area-stat"><Star size={14} className="text-gray" /><span className="stat-label">Dữ liệu:</span><span className="stat-val"><strong>{area.AreaKm2 ? `${area.AreaKm2} km²` : 'Chưa có'}</strong></span></div>
              </div>
              <button type="button" className="area-action-btn" onClick={() => navigate(`/kham-pha-khu-vuc/${area.Slug}`)}>Khám phá khu vực <ChevronRight size={14} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExploreFeaturedLive;