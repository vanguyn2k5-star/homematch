import React from 'react';
import { ChevronRight, Heart, Home, Map, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './ExploreFeatured.css';

const ExploreFeatured = () => {
  const navigate = useNavigate();

  return (
    <div className="explore-featured">
      <div className="featured-section-header">
        <h2 className="section-main-title">Các khu vực nổi bật</h2>
        <a href="#" onClick={(e) => e.preventDefault()} className="view-all-link">Xem tất cả</a>
      </div>
      
      <div className="featured-cards-grid">
        
        {/* Card 1 */}
        <div className="area-card" onClick={() => navigate('/kham-pha-khu-vuc/quan-2')} style={{cursor: 'pointer'}}>
          <div className="area-card-img-wrap">
            <img src="/images/trang-chu/modern-house.png" alt="Quận 2" className="area-card-img" />
            <button className="area-card-heart" onClick={(e) => e.stopPropagation()}><Heart size={16} /></button>
          </div>
          <div className="area-card-content">
            <div className="area-card-header">
              <h3 className="area-title">Quận 2 - TP.HCM</h3>
              <span className="badge badge-excellent">Tiềm năng cao</span>
            </div>
            
            <div className="area-stats-grid">
              <div className="area-stat">
                <Home size={14} className="text-gray" />
                <span className="stat-label">Giá nhà:</span>
                <span className="stat-val">5.8 tỷ</span>
              </div>
              <div className="area-stat">
                <Map size={14} className="text-gray" />
                <span className="stat-label">Giá đất:</span>
                <span className="stat-val">70 tr/m²</span>
              </div>
              <div className="area-stat">
                <Star size={14} className="text-gray" />
                <span className="stat-label">Đánh giá:</span>
                <span className="stat-val"><strong>95/100</strong></span>
              </div>
            </div>
            
            <button className="area-action-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>Khám phá khu vực <ChevronRight size={14} /></button>
          </div>
        </div>

        {/* Card 2 */}
        <div className="area-card" onClick={() => navigate('/kham-pha-khu-vuc/thu-duc')} style={{cursor: 'pointer'}}>
          <div className="area-card-img-wrap">
            <img src="/images/mua-nha/nha-pho-1.jpg" alt="Thủ Đức" className="area-card-img" />
            <button className="area-card-heart" onClick={(e) => e.stopPropagation()}><Heart size={16} /></button>
          </div>
          <div className="area-card-content">
            <div className="area-card-header">
              <h3 className="area-title">Thủ Đức - TP.HCM</h3>
              <span className="badge badge-good">Rất cao</span>
            </div>
            
            <div className="area-stats-grid">
              <div className="area-stat">
                <Home size={14} className="text-gray" />
                <span className="stat-label">Giá nhà:</span>
                <span className="stat-val">4.5 tỷ</span>
              </div>
              <div className="area-stat">
                <Map size={14} className="text-gray" />
                <span className="stat-label">Giá đất:</span>
                <span className="stat-val">65 tr/m²</span>
              </div>
              <div className="area-stat">
                <Star size={14} className="text-gray" />
                <span className="stat-label">Đánh giá:</span>
                <span className="stat-val"><strong>92/100</strong></span>
              </div>
            </div>
            
            <button className="area-action-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>Khám phá khu vực <ChevronRight size={14} /></button>
          </div>
        </div>

        {/* Card 3 */}
        <div className="area-card" onClick={() => navigate('/kham-pha-khu-vuc/quan-7')} style={{cursor: 'pointer'}}>
          <div className="area-card-img-wrap">
            <img src="/images/mua-nha/nha-pho-2.jpg" alt="Quận 7" className="area-card-img" />
            <button className="area-card-heart" onClick={(e) => e.stopPropagation()}><Heart size={16} /></button>
          </div>
          <div className="area-card-content">
            <div className="area-card-header">
              <h3 className="area-title">Quận 7 - TP.HCM</h3>
              <span className="badge badge-good">Cao</span>
            </div>
            
            <div className="area-stats-grid">
              <div className="area-stat">
                <Home size={14} className="text-gray" />
                <span className="stat-label">Giá nhà:</span>
                <span className="stat-val">5.2 tỷ</span>
              </div>
              <div className="area-stat">
                <Map size={14} className="text-gray" />
                <span className="stat-label">Giá đất:</span>
                <span className="stat-val">78 tr/m²</span>
              </div>
              <div className="area-stat">
                <Star size={14} className="text-gray" />
                <span className="stat-label">Đánh giá:</span>
                <span className="stat-val"><strong>88/100</strong></span>
              </div>
            </div>
            
            <button className="area-action-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>Khám phá khu vực <ChevronRight size={14} /></button>
          </div>
        </div>

        {/* Card 4 */}
        <div className="area-card" onClick={() => navigate('/kham-pha-khu-vuc/binh-tan')} style={{cursor: 'pointer'}}>
          <div className="area-card-img-wrap">
            <img src="/images/mua-nha/nha-pho-3.jpg" alt="Bình Tân" className="area-card-img" />
            <button className="area-card-heart" onClick={(e) => e.stopPropagation()}><Heart size={16} /></button>
          </div>
          <div className="area-card-content">
            <div className="area-card-header">
              <h3 className="area-title">Bình Tân - TP.HCM</h3>
              <span className="badge badge-fair">Khá</span>
            </div>
            
            <div className="area-stats-grid">
              <div className="area-stat">
                <Home size={14} className="text-gray" />
                <span className="stat-label">Giá nhà:</span>
                <span className="stat-val">3.2 tỷ</span>
              </div>
              <div className="area-stat">
                <Map size={14} className="text-gray" />
                <span className="stat-label">Giá đất:</span>
                <span className="stat-val">45 tr/m²</span>
              </div>
              <div className="area-stat">
                <Star size={14} className="text-gray" />
                <span className="stat-label">Đánh giá:</span>
                <span className="stat-val"><strong>80/100</strong></span>
              </div>
            </div>
            
            <button className="area-action-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>Khám phá khu vực <ChevronRight size={14} /></button>
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default ExploreFeatured;
