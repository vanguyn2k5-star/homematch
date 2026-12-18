import React, { useState } from 'react';
import { ArrowRight, Cross, GraduationCap, ShoppingBag, Train, TreePine } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './ExploreBottomSection.css';

const categories = [
  { id: 'all', label: 'Tất cả', title: 'Tiện ích', Icon: GraduationCap },
  { id: 'education', label: 'Giáo dục', title: 'Giáo dục', Icon: GraduationCap },
  { id: 'health', label: 'Y tế', title: 'Y tế', Icon: Cross },
  { id: 'shopping', label: 'Mua sắm', title: 'Mua sắm', Icon: ShoppingBag },
  { id: 'leisure', label: 'Giải trí', title: 'Giải trí', Icon: TreePine },
  { id: 'transport', label: 'Giao thông', title: 'Giao thông', Icon: Train }
];

const ExploreBottomClean = () => {
  const navigate = useNavigate();
  const [category, setCategory] = useState('all');
  const selected = categories.find(item => item.id === category) || categories[0];
  const Icon = selected.Icon;

  return <div className="explore-bottom-section">
    <div className="bottom-widget">
      <h3 className="bottom-widget-title">Tiện ích nổi bật</h3>
      <div className="amenities-tabs">
        {categories.map(item => <button key={item.id} type="button" className={`amenity-tab ${category === item.id ? 'active' : ''}`} onClick={() => setCategory(item.id)}>{item.label}</button>)}
      </div>
      <div className="amenities-grid">
        <div className="amenity-card">
          <div className="amenity-icon bg-blue-light text-blue"><Icon size={20} /></div>
          <span className="amenity-name">{selected.title}</span>
          <span className="amenity-count">Chưa có dữ liệu trong database</span>
        </div>
      </div>
    </div>

    <div className="bottom-widget">
      <div className="widget-header">
        <h3 className="bottom-widget-title">Đánh giá từ người dùng</h3>
        <button type="button" onClick={() => navigate('/tin-tuc')} className="view-more-link">Xem thêm</button>
      </div>
      <div className="testimonial-card">
        <p className="testimonial-text">Chưa có đánh giá xác thực cho khu vực trong dữ liệu hệ thống.</p>
        <span className="testimonial-date">Chưa có dữ liệu</span>
      </div>
    </div>

    <div className="bottom-widget promo-widget">
      <img src="/images/city-skyline.png" alt="City" className="promo-widget-bg" />
      <div className="promo-widget-overlay" />
      <div className="promo-widget-content">
        <h3 className="promo-widget-title">Đầu tư thông minh<br />Chọn đúng khu vực</h3>
        <p className="promo-widget-desc">Xem các khu vực đã được cấu hình và dữ liệu thực tế trên HomeMatch.</p>
        <button type="button" className="promo-widget-btn" onClick={() => navigate('/kham-pha-khu-vuc')}>Khám phá ngay <ArrowRight size={14} /></button>
      </div>
    </div>
  </div>;
};

export default ExploreBottomClean;