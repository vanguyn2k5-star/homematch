import React from 'react';
import { Home, MapPin, LayoutTemplate, Briefcase, Heart, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../../context/AppContext';
import './FavoritesRight.css';

const FavoritesRight = () => {
  const { favorites } = useAppContext();
  const navigate = useNavigate();

  const houses = favorites.filter(f => f.type === 'house');
  const lands = favorites.filter(f => f.type === 'land');
  const designs = favorites.filter(f => f.type === 'design');
  const architects = favorites.filter(f => f.type === 'architect');

  return (
    <aside className="fr-container">
      <div className="fr-scroll">
        
        {/* Bộ sưu tập của bạn */}
        <div className="fr-section">
          <div className="fr-section-header">
            <h2 className="fr-section-title">Bộ sưu tập của bạn</h2>
          </div>
          
          <div className="fr-collection-grid">
            <div className="fr-coll-card bg-orange-light">
              <div className="fr-coll-icon icon-orange"><Home size={18} /></div>
              <div className="fr-coll-info">
                <span className="fr-coll-label">Nhà đã lưu</span>
                <span className="fr-coll-value">{houses.length}</span>
              </div>
            </div>
            <div className="fr-coll-card bg-green-light">
              <div className="fr-coll-icon icon-green"><MapPin size={18} /></div>
              <div className="fr-coll-info">
                <span className="fr-coll-label">Đất đã lưu</span>
                <span className="fr-coll-value">{lands.length}</span>
              </div>
            </div>
            <div className="fr-coll-card bg-purple-light">
              <div className="fr-coll-icon icon-purple"><LayoutTemplate size={18} /></div>
              <div className="fr-coll-info">
                <span className="fr-coll-label">Thiết kế đã lưu</span>
                <span className="fr-coll-value">{designs.length}</span>
              </div>
            </div>
            <div className="fr-coll-card bg-blue-light">
              <div className="fr-coll-icon icon-blue"><Briefcase size={18} /></div>
              <div className="fr-coll-info">
                <span className="fr-coll-label">KTS đã lưu</span>
                <span className="fr-coll-value">{architects.length}</span>
              </div>
            </div>
          </div>
          
          <div className="fr-total-card">
            <div className="fr-total-icon"><Heart size={24} fill="#EF4444" color="#EF4444" /></div>
            <div className="fr-total-info">
              <span className="fr-total-label">Tổng cộng</span>
              <span className="fr-total-value">{favorites.length}</span>
              <span className="fr-total-sub">mục đã lưu</span>
            </div>
          </div>
        </div>

        {/* Cập nhật cho bạn */}
        <div className="fr-section mt-32">
          <div className="fr-section-header">
            <h2 className="fr-section-title">Cập nhật cho bạn</h2>
            <a href="#" onClick={(e) => { e.preventDefault(); navigate('/dashboard/thong-bao'); }} className="fr-link">Xem tất cả</a>
          </div>
          
          <div className="fr-updates-list">
            <div className="fr-update-item">
              <img src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=64" alt="Update 1" className="fr-update-img" />
              <div className="fr-update-content">
                <p className="fr-update-text">Giá nhà phố bạn đã lưu đã giảm 5%</p>
                <span className="fr-update-time">2 giờ trước</span>
              </div>
            </div>
            
            <div className="fr-update-item">
              <img src="/avatars/arch3.png" alt="Update 2" className="fr-update-img" />
              <div className="fr-update-content">
                <p className="fr-update-text">KTS. Nguyễn Hoàng Nam đã cập nhật bản vẽ mới</p>
                <span className="fr-update-time">5 giờ trước</span>
              </div>
            </div>
            
            <div className="fr-update-item">
              <div className="fr-update-icon bg-purple-gradient"><LayoutTemplate size={16} color="#FFF" /></div>
              <div className="fr-update-content">
                <p className="fr-update-text">Ưu đãi thiết kế -10% chỉ còn 2 ngày</p>
                <span className="fr-update-time">1 ngày trước</span>
              </div>
            </div>
          </div>
        </div>

        {/* Banners */}
        <div className="fr-banner compare-banner mt-32">
          <div className="fr-banner-content">
            <h3 className="fr-banner-title">So sánh thiết kế dễ dàng</h3>
            <p className="fr-banner-desc">Chọn 2-3 thiết kế để so sánh chi tiết phương án.</p>
            <button className="fr-banner-btn" onClick={() => navigate('/so-sanh-thiet-ke')}>Bắt đầu so sánh</button>
          </div>
          <img src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=200" alt="Blueprint" className="fr-banner-img" />
        </div>

        <div className="fr-banner support-banner mt-24">
          <div className="fr-banner-content">
            <h3 className="fr-banner-title">Bạn cần tư vấn?</h3>
            <p className="fr-banner-desc">Đội ngũ HomeMatch luôn sẵn sàng hỗ trợ bạn 24/7.</p>
            <button className="fr-banner-btn-outline" onClick={() => navigate('/dashboard/tro-giup')}>Liên hệ ngay <ArrowRight size={14} /></button>
          </div>
          <img src="/images/support-robot.png" alt="Robot" className="fr-support-img" />
        </div>

      </div>
    </aside>
  );
};

export default FavoritesRight;
