import React, { useRef } from 'react';
import { ChevronRight, MapPin, Flame } from 'lucide-react';
import { useAreaPrediction } from '../../AreaPredictionDetails';
import './OutstandingProjectsWidget.css';

const OutstandingProjectsWidget = () => {
  const prediction = useAreaPrediction();
  const scrollRef = useRef(null);
  
  if (!prediction) return null;

  const projects = prediction.upcomingProjects || [];

  const getImageForProject = (name) => {
    const lower = name.toLowerCase();
    if (lower.includes('lotte')) return '/images/du-an/project_lotte_eco.jpg';
    if (lower.includes('global')) return '/images/du-an/project_global_city.jpg';
    if (lower.includes('king')) return '/images/du-an/project_king_crown.jpg';
    return 'https://via.placeholder.com/300x200?text=Premium+Project';
  };

  const handleScroll = (e) => {
    e.preventDefault();
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };

  return (
    <div className="apd-block" style={{ padding: '24px 24px 32px 24px' }}>
      <div className="apd-block-header">
        <h3>Dự án nổi bật trong khu vực</h3>
        <span className="apd-link-blue" style={{ cursor: 'pointer' }}>Xem tất cả</span>
      </div>
      
      <div className="opw-carousel-wrap-modern">
        <div className="opw-grid-modern" ref={scrollRef}>
          {projects.map((p, i) => (
            <div key={p.id} className="opw-card-modern">
              <div className="opw-card-img-modern">
                <img src={getImageForProject(p.name)} alt={p.name} onError={(e) => { e.target.src = 'https://via.placeholder.com/300x200?text=Hình+ảnh+đang+cập+nhật'; }} />
                {i === 0 && (
                  <div style={{ position: 'absolute', top: 12, right: 12, background: 'rgba(239, 68, 68, 0.9)', color: 'white', padding: '4px 8px', borderRadius: '4px', fontSize: 10, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 4 }}>
                    <Flame size={12} /> HOT
                  </div>
                )}
              </div>
              <div className="opw-card-content-modern">
                <h4>{p.name}</h4>
                <div className="opw-loc-modern"><MapPin size={12}/> {prediction.name}</div>
                <div className="opw-tags-modern">
                  <div className="opw-badge-modern launch">Dự kiến: {p.launchDate}</div>
                </div>
                <div className="opw-price-wrap-modern">
                  <span className="opw-price-label-modern">Quy mô dự án</span>
                  <span className="opw-price-val-modern">{p.units} sản phẩm</span>
                </div>
              </div>
            </div>
          ))}
          {projects.length === 0 && (
            <div style={{ color: '#64748B', fontStyle: 'italic', padding: '20px' }}>Chưa có dự án nào được cập nhật.</div>
          )}
        </div>
        
        {projects.length >= 3 && (
          <button className="opw-btn-next-modern" onClick={handleScroll}>
            <ChevronRight size={20} />
          </button>
        )}
      </div>
    </div>
  );
};

export default OutstandingProjectsWidget;
