import React from 'react';
import { Star, Maximize, Layers, BedDouble, Bath, Sofa, ChefHat, Flame, Car } from 'lucide-react';
import './DesignInfo.css';

const DesignInfo = ({ design }) => {
  return (
    <div className="design-info-container">
      <div className="info-badge">HIỆN ĐẠI</div>
      <h1 className="info-title">{design?.title || 'Modern House 024'}</h1>

      <div className="info-rating-row">
        <span className="rating-score">4.9</span>
        <div className="rating-stars">
          {[1, 2, 3, 4, 5].map(i => <Star key={i} size={14} fill="#F59E0B" color="#F59E0B" />)}
        </div>
        <span className="rating-text">(126 đánh giá)</span>
        <span className="rating-divider">|</span>
        <span className="views-text">2,548 lượt xem</span>
      </div>

      <p className="info-desc">
        Mẫu nhà phố 3 tầng hiện đại, thiết kế tối ưu không gian, ánh sáng tự nhiên và công năng sử dụng.
      </p>

      <div className="info-specs-grid">
        <div className="spec-item">
          <Maximize size={24} strokeWidth={1.5} />
          <span className="spec-value">5x20m</span>
          <span className="spec-label">Kích thước đất</span>
        </div>
        <div className="spec-item">
          <Layers size={24} strokeWidth={1.5} />
          <span className="spec-value">3 tầng</span>
          <span className="spec-label">Số tầng</span>
        </div>
        <div className="spec-item">
          <BedDouble size={24} strokeWidth={1.5} />
          <span className="spec-value">4 PN</span>
          <span className="spec-label">Phòng ngủ</span>
        </div>
        <div className="spec-item">
          <Bath size={24} strokeWidth={1.5} />
          <span className="spec-value">5 WC</span>
          <span className="spec-label">Phòng tắm</span>
        </div>

        <div className="spec-item">
          <Sofa size={24} strokeWidth={1.5} />
          <span className="spec-value">1 Phòng khách</span>
        </div>
        <div className="spec-item">
          <ChefHat size={24} strokeWidth={1.5} />
          <span className="spec-value">1 Bếp + Ăn</span>
        </div>
        <div className="spec-item">
          <Flame size={24} strokeWidth={1.5} />
          <span className="spec-value">1 Phòng thờ</span>
        </div>
        <div className="spec-item">
          <Car size={24} strokeWidth={1.5} />
          <span className="spec-value">1 Gara ô tô</span>
        </div>
      </div>

      <div className="info-tags-section">
        <h4>Phong cách</h4>
        <div className="tags-list">
          <span className="tag-pill">Hiện đại</span>
        </div>
      </div>

      <div className="info-tags-section">
        <h4>Phù hợp với</h4>
        <div className="tags-list">
          <span className="tag-pill">Gia đình trẻ</span>
          <span className="tag-pill">Nhà phố</span>
          <span className="tag-pill">Đầu tư</span>
        </div>
      </div>
    </div>
  );
};

export default DesignInfo;
