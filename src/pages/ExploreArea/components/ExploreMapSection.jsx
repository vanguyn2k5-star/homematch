import React from 'react';
import { ChevronDown, Plus, Minus, Home, Map, TrendingUp, ChevronRight, GraduationCap, Cross, ShoppingBag, Train, Car } from 'lucide-react';
import './ExploreMapSection.css';

const ExploreMapSection = () => {
  return (
    <div className="explore-map-section">
      
      {/* Left: Map Area */}
      <div className="explore-map-container">
        
        {/* Map Header */}
        <div className="map-header">
          <div className="map-tabs">
            <button className="map-tab active" onClick={(e) => { e.preventDefault(); const p = e.currentTarget.parentElement; if(p) { p.querySelectorAll('button').forEach(b => b.classList.remove('active')); } e.currentTarget.classList.add('active'); }}>Tất cả</button>
            <button className="map-tab" onClick={(e) => { e.preventDefault(); const p = e.currentTarget.parentElement; if(p) { p.querySelectorAll('button').forEach(b => b.classList.remove('active')); } e.currentTarget.classList.add('active'); }}>Nhà ở</button>
            <button className="map-tab" onClick={(e) => { e.preventDefault(); const p = e.currentTarget.parentElement; if(p) { p.querySelectorAll('button').forEach(b => b.classList.remove('active')); } e.currentTarget.classList.add('active'); }}>Đất nền</button>
            <button className="map-tab" onClick={(e) => { e.preventDefault(); const p = e.currentTarget.parentElement; if(p) { p.querySelectorAll('button').forEach(b => b.classList.remove('active')); } e.currentTarget.classList.add('active'); }}>Tiện ích</button>
            <button className="map-tab" onClick={(e) => { e.preventDefault(); const p = e.currentTarget.parentElement; if(p) { p.querySelectorAll('button').forEach(b => b.classList.remove('active')); } e.currentTarget.classList.add('active'); }}>Giao thông</button>
          </div>
          <div className="map-location-dropdown">
            <span>TP. Hồ Chí Minh</span>
            <ChevronDown size={14} />
          </div>
        </div>
        
        {/* Map Interactive Area */}
        <div className="map-interactive-area">
          {/* We'll use a placeholder image for the map background */}
          <div className="map-bg"></div>
          
          {/* Map Pins / Tags */}
          <div className="map-pin text-only" style={{ top: '25%', left: '30%' }}>Quận 12</div>
          <div className="map-pin text-only" style={{ top: '45%', left: '42%' }}>Bình Thạnh</div>
          <div className="map-pin text-only" style={{ top: '55%', left: '35%' }}>Quận 1</div>
          <div className="map-pin text-only" style={{ top: '48%', left: '55%' }}>Quận 2</div>
          <div className="map-pin text-only" style={{ top: '75%', left: '50%' }}>Nhà Bè</div>

          {/* Detailed Tags */}
          <div className="map-tag tag-green" style={{ top: '22%', left: '48%' }}>
            <span className="tag-title">Thủ Đức</span>
            <span className="tag-price">4.5 tỷ - 75 tr/m² <TrendingUp size={12}/></span>
          </div>

          <div className="map-tag tag-yellow" style={{ top: '30%', left: '30%' }}>
            <span className="tag-title">Gò Vấp</span>
            <span className="tag-price">3.8 tỷ - 65 tr/m² <TrendingUp size={12}/></span>
          </div>

          <div className="map-tag tag-blue" style={{ top: '32%', left: '62%' }}>
            <span className="tag-title">Quận 9</span>
            <span className="tag-price">3.2 tỷ - 52 tr/m² <TrendingUp size={12}/></span>
          </div>

          <div className="map-tag tag-red" style={{ top: '55%', left: '15%' }}>
            <span className="tag-title">Bình Tân</span>
            <span className="tag-price">2.9 tỷ - 45 tr/m² <TrendingUp size={12}/></span>
          </div>

          <div className="map-tag tag-purple" style={{ top: '60%', left: '42%' }}>
            <span className="tag-title">Quận 7</span>
            <span className="tag-price">5.8 tỷ - 78 tr/m² <TrendingUp size={12}/></span>
          </div>
          
          {/* Map Legend */}
          <div className="map-legend">
            <div className="legend-item"><GraduationCap size={14} className="text-gray" /> Trường học</div>
            <div className="legend-item"><Cross size={14} className="text-red" /> Bệnh viện</div>
            <div className="legend-item"><ShoppingBag size={14} className="text-blue" /> Trung tâm thương mại</div>
            <div className="legend-item"><Train size={14} className="text-blue" /> Ga metro</div>
            <div className="legend-item"><Car size={14} className="text-orange" /> Cao tốc</div>
          </div>
          
          {/* Zoom Controls */}
          <div className="map-zoom-controls">
            <button className="zoom-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}><Plus size={16} /></button>
            <div className="zoom-divider"></div>
            <button className="zoom-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}><Minus size={16} /></button>
          </div>
          
        </div>
      </div>
      
      {/* Right: Market Stats */}
      <div className="explore-market-stats">
        
        <div className="stats-header">
          <div>
            <h3 className="stats-title">Tổng quan thị trường</h3>
            <p className="stats-subtitle">Cập nhật: 06/2026</p>
          </div>
          <span className="stats-location">TP. Hồ Chí Minh</span>
        </div>
        
        <div className="stats-cards">
          <div className="stat-card">
            <div className="stat-icon bg-blue-light"><Home size={18} className="text-blue" /></div>
            <div className="stat-info">
              <span className="stat-label">Giá nhà trung bình</span>
              <span className="stat-value">4.2 tỷ</span>
              <span className="stat-trend trend-up">(+8% so với năm trước)</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon bg-green-light"><Map size={18} className="text-green" /></div>
            <div className="stat-info">
              <span className="stat-label">Giá đất trung bình</span>
              <span className="stat-value">52 tr/m²</span>
              <span className="stat-trend trend-up">(+12% so với năm trước)</span>
            </div>
          </div>
        </div>
        
        <div className="featured-areas-header">
          <h3 className="stats-title">Khu vực nổi bật</h3>
        </div>
        
        <div className="featured-list">
          
          <div className="featured-item">
            <img src="/images/mua-nha/nha-pho-1.jpg" alt="Quận 2" className="featured-img" />
            <div className="featured-info">
              <div className="featured-top">
                <h4 className="featured-name">Quận 2</h4>
                <span className="badge badge-excellent">Rất cao</span>
              </div>
              <p className="featured-prices">Giá nhà: 5.8 tỷ <span className="dot"></span> Đất: 70 tr/m²</p>
              <p className="featured-potential">Tiềm năng: <strong>95/100</strong></p>
            </div>
          </div>
          
          <div className="featured-item">
            <img src="/images/mua-nha/nha-pho-2.jpg" alt="Thủ Đức" className="featured-img" />
            <div className="featured-info">
              <div className="featured-top">
                <h4 className="featured-name">Thủ Đức</h4>
                <span className="badge badge-good">Cao</span>
              </div>
              <p className="featured-prices">Giá nhà: 4.5 tỷ <span className="dot"></span> Đất: 65 tr/m²</p>
              <p className="featured-potential">Tiềm năng: <strong>92/100</strong></p>
            </div>
          </div>
          
          <div className="featured-item">
            <img src="/images/mua-nha/nha-pho-3.jpg" alt="Quận 7" className="featured-img" />
            <div className="featured-info">
              <div className="featured-top">
                <h4 className="featured-name">Quận 7</h4>
                <span className="badge badge-good">Cao</span>
              </div>
              <p className="featured-prices">Giá nhà: 5.2 tỷ <span className="dot"></span> Đất: 78 tr/m²</p>
              <p className="featured-potential">Tiềm năng: <strong>88/100</strong></p>
            </div>
          </div>
          
          <div className="featured-item">
            <img src="/images/mua-nha/nha-pho-4.jpg" alt="Bình Tân" className="featured-img" />
            <div className="featured-info">
              <div className="featured-top">
                <h4 className="featured-name">Bình Tân</h4>
                <span className="badge badge-fair">Khá</span>
              </div>
              <p className="featured-prices">Giá nhà: 3.2 tỷ <span className="dot"></span> Đất: 45 tr/m²</p>
              <p className="featured-potential">Tiềm năng: <strong>80/100</strong></p>
            </div>
          </div>
          
        </div>
        
        <a href="#" onClick={(e) => e.preventDefault()} className="view-all-link">Xem tất cả khu vực <ChevronRight size={16} /></a>
        
      </div>
    </div>
  );
};

export default ExploreMapSection;
