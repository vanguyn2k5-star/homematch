import React, { useState } from 'react';
import { ArrowRight, GraduationCap, Cross, ShoppingBag, TreePine, Train, ShoppingCart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './ExploreBottomSection.css';

const amenityTypes = [
  ['all', 'Tất cả', GraduationCap, 'Tiện ích'],
  ['education', 'Giáo dục', GraduationCap, 'Giáo dục'],
  ['health', 'Y tế', Cross, 'Y tế'],
  ['shopping', 'Mua sắm', ShoppingBag, 'Mua sắm'],
  ['leisure', 'Giải trí', TreePine, 'Giải trí'],
  ['transport', 'Giao thông', Train, 'Giao thông']
];

const ExploreBottomLive = () => {
  const navigate = useNavigate();
  const [activeType, setActiveType] = useState('all');
  const visibleType = amenityTypes.find(item => item[0] === activeType);
  const Icon = visibleType[2];
  return <div className="explore-bottom-section">
    <div className="bottom-widget">
      <h3 className="bottom-widget-title">Tiện ích nổi bật</h3>
      <div className="amenities-tabs">{amenityTypes.map(([type, label]) => <button key={type} type="button" className={`amenity-tab ${activeType === type ? 'active' : ''}`} onClick={() => setActiveType(type)}>{label}</button>)}</div>
      <div className="amenities-grid"><div className="amenity-card"><div className="amenity-icon bg-blue-light text-blue"><Icon size={20} /></div><span className="amenity-name">{visibleType[3]}</span><span className="amenity-count">Chưa có dữ liệu</span></div></div>
    </div>

    <div className="bottom-widget">
      <div className="widget-header"><h3 className="bottom-widget-title">Đánh giá từ người dùng</h3><button type="button" onClick={() => navigate('/tin-tuc')} className="view-more-link">Xem thêm</button></div>
      <div className="testimonial-card"><p className="testimonial-text">Khu vực hiện chưa có đánh giá được lưu trong hệ thống.</p><span className="testimonial-date">Chưa có dữ liệu</span></div>
    </div>

    <div className="bottom-widget promo-widget">
      <img src="/images/city-skyline.png" alt="City" className="promo-widget-bg" /><div className="promo-widget-overlay" />
      <div className="promo-widget-content"><h3 className="promo-widget-title">Đầu tư thông minh<br />Chọn đúng khu vực</h3><p className="promo-widget-desc">Xem các khu vực đã được cấu hình và dữ liệu thực tế trên HomeMatch.</p><button type="button" className="promo-widget-btn" onClick={() => navigate('/kham-pha-khu-vuc')}>Khám phá ngay <ArrowRight size={14} /></button></div>
    </div>
  </div>;
};

export default ExploreBottomLive;