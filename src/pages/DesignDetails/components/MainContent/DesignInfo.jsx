import React from 'react';
import { Star, Maximize, Layers, BedDouble, Bath, Sofa, Utensils, BookOpen, Car } from 'lucide-react';
import './DesignInfo.css';

const DesignInfo = ({ design }) => {
  // Parse specs string fallback
  const parseSpecs = (specs) => {
    if (!specs) return {};
    const parts = specs.split('•').map(s => s.trim());
    return { raw: parts };
  };

  const specsData = parseSpecs(design?.specs);

  // Lấy style tag từ data thật
  const styleLabel = design?.style || design?.tags?.[0] || 'Hiện đại';

  return (
    <div className="dd-v2-info">
      <div className="dd-v2-tag">{styleLabel.toUpperCase()}</div>
      <h1 className="dd-v2-title">{design?.title || 'Thiết kế'}</h1>
      
      <div className="dd-v2-stats">
        <div className="dd-v2-rating">
          <Star size={16} fill="#F59E0B" color="#F59E0B" />
          <span className="rating-score">{design?.rating || 0}</span>
          <div className="stars-group">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={12} fill={i < Math.round(design?.rating || 0) ? '#F59E0B' : '#E2E8F0'} color={i < Math.round(design?.rating || 0) ? '#F59E0B' : '#E2E8F0'} />
            ))}
          </div>
          <span className="rating-count">({design?.reviews || 0} đánh giá)</span>
        </div>
        <span className="stats-divider">|</span>
        <span className="views-count">{(design?.views || 0).toLocaleString()} lượt xem</span>
      </div>

      <p className="dd-v2-desc">
        {design?.description || 'Mẫu thiết kế nhà chất lượng cao từ đội ngũ kiến trúc sư HomeMatch.'}
      </p>

      <div className="dd-v2-specs-grid">
        {design?.frontage && design?.depth && (
          <div className="spec-item">
            <Maximize size={24} strokeWidth={1.5} color="#475569" />
            <span className="spec-value">{design.frontage}x{design.depth}m</span>
            <span className="spec-label">Kích thước đất</span>
          </div>
        )}
        {design?.floors && (
          <div className="spec-item">
            <Layers size={24} strokeWidth={1.5} color="#475569" />
            <span className="spec-value">{design.floors} tầng</span>
            <span className="spec-label">Số tầng</span>
          </div>
        )}
        {design?.bedrooms && (
          <div className="spec-item">
            <BedDouble size={24} strokeWidth={1.5} color="#475569" />
            <span className="spec-value">{design.bedrooms} PN</span>
            <span className="spec-label">Phòng ngủ</span>
          </div>
        )}
        {design?.bathrooms && (
          <div className="spec-item">
            <Bath size={24} strokeWidth={1.5} color="#475569" />
            <span className="spec-value">{design.bathrooms} WC</span>
            <span className="spec-label">Phòng tắm</span>
          </div>
        )}
        {/* Rooms breakdown */}
        {(design?.rooms || []).filter(r => r.name.includes('Phòng khách')).length > 0 && (
          <div className="spec-item">
            <Sofa size={24} strokeWidth={1.5} color="#475569" />
            <span className="spec-value">{(design?.rooms || []).filter(r => r.name.includes('Phòng khách')).length} Phòng khách</span>
          </div>
        )}
        {(design?.rooms || []).filter(r => r.name.toLowerCase().includes('bếp')).length > 0 && (
          <div className="spec-item">
            <Utensils size={24} strokeWidth={1.5} color="#475569" />
            <span className="spec-value">{(design?.rooms || []).filter(r => r.name.toLowerCase().includes('bếp')).length} Bếp</span>
          </div>
        )}
        {(design?.rooms || []).filter(r => r.name.includes('thờ')).length > 0 && (
          <div className="spec-item">
            <BookOpen size={24} strokeWidth={1.5} color="#475569" />
            <span className="spec-value">{(design?.rooms || []).filter(r => r.name.includes('thờ')).length} Phòng thờ</span>
          </div>
        )}
        {(design?.rooms || []).filter(r => r.name.toLowerCase().includes('gara') || r.name.toLowerCase().includes('garage')).length > 0 && (
          <div className="spec-item">
            <Car size={24} strokeWidth={1.5} color="#475569" />
            <span className="spec-value">{(design?.rooms || []).filter(r => r.name.toLowerCase().includes('gara') || r.name.toLowerCase().includes('garage')).length} Gara ô tô</span>
          </div>
        )}
      </div>

      <div className="dd-v2-tags-group">
        <div className="tag-row">
          <span className="tag-label">Phong cách</span>
          <div className="tag-list">
            <span className="style-tag">{design?.style || 'Hiện đại'}</span>
          </div>
        </div>
        {design?.tags && design.tags.length > 0 && (
          <div className="tag-row">
            <span className="tag-label">Đặc điểm</span>
            <div className="tag-list">
              {design.tags.map((tag, i) => (
                <span key={i} className="fit-tag">{tag}</span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DesignInfo;
