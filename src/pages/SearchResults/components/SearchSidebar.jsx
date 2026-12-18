import React from 'react';
import { ChevronDown, Star, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './SearchSidebar.css';

const SearchSidebar = () => {
  const navigate = useNavigate();
  return (
    <div className="search-sidebar">
      <div className="sidebar-header">
        <h2 className="sidebar-title">Bộ lọc tìm kiếm</h2>
        <button className="sidebar-reset-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>Đặt lại</button>
      </div>

      {/* Khu vực */}
      <div className="sidebar-section">
        <h3 className="sidebar-section-title">Khu vực</h3>
        <div className="custom-select">
          <div className="select-icon"><MapPin size={16} /></div>
          <span>TP. Hồ Chí Minh</span>
          <ChevronDown size={16} className="chevron" />
        </div>
      </div>

      {/* Quận/Huyện */}
      <div className="sidebar-section">
        <h3 className="sidebar-section-title">Quận/Huyện</h3>
        <div className="custom-select">
          <span>Tất cả quận/huyện</span>
          <ChevronDown size={16} className="chevron" />
        </div>
      </div>

      {/* Khoảng giá */}
      <div className="sidebar-section">
        <h3 className="sidebar-section-title">Khoảng giá</h3>
        <p className="slider-label">Từ 2 tỷ - 5 tỷ</p>
        <div className="range-slider">
          <div className="range-track">
            <div className="range-fill" style={{ left: '20%', right: '40%' }}></div>
            <div className="range-thumb" style={{ left: '20%' }}></div>
            <div className="range-thumb" style={{ left: '60%' }}></div>
          </div>
        </div>
        <div className="range-values">
          <span>2 tỷ</span>
          <span>5 tỷ</span>
        </div>
      </div>

      {/* Diện tích */}
      <div className="sidebar-section">
        <h3 className="sidebar-section-title">Diện tích</h3>
        <p className="slider-label">Từ 50 - 150 m²</p>
        <div className="range-slider">
          <div className="range-track">
            <div className="range-fill" style={{ left: '10%', right: '30%' }}></div>
            <div className="range-thumb" style={{ left: '10%' }}></div>
            <div className="range-thumb" style={{ left: '70%' }}></div>
          </div>
        </div>
        <div className="range-values">
          <span>50 m²</span>
          <span>150 m²</span>
        </div>
      </div>

      {/* Số phòng ngủ */}
      <div className="sidebar-section">
        <h3 className="sidebar-section-title">Số phòng ngủ</h3>
        <div className="pill-group">
          <button className="pill-btn" onClick={(e) => { e.preventDefault(); const p = e.currentTarget.parentElement; if(p) { p.querySelectorAll('button').forEach(b => b.classList.remove('active')); } e.currentTarget.classList.add('active'); }}>1+</button>
          <button className="pill-btn" onClick={(e) => { e.preventDefault(); const p = e.currentTarget.parentElement; if(p) { p.querySelectorAll('button').forEach(b => b.classList.remove('active')); } e.currentTarget.classList.add('active'); }}>2+</button>
          <button className="pill-btn active" onClick={(e) => { e.preventDefault(); const p = e.currentTarget.parentElement; if(p) { p.querySelectorAll('button').forEach(b => b.classList.remove('active')); } e.currentTarget.classList.add('active'); }}>3+</button>
          <button className="pill-btn" onClick={(e) => { e.preventDefault(); const p = e.currentTarget.parentElement; if(p) { p.querySelectorAll('button').forEach(b => b.classList.remove('active')); } e.currentTarget.classList.add('active'); }}>4+</button>
        </div>
      </div>

      {/* Loại bất động sản */}
      <div className="sidebar-section">
        <h3 className="sidebar-section-title">Loại bất động sản</h3>
        <div className="checkbox-group">
          <label className="checkbox-label">
            <input type="checkbox" defaultChecked />
            <span className="search-checkmark"></span>
            Nhà phố
          </label>
          <label className="checkbox-label">
            <input type="checkbox" />
            <span className="search-checkmark"></span>
            Biệt thự
          </label>
          <label className="checkbox-label">
            <input type="checkbox" />
            <span className="search-checkmark"></span>
            Nhà mặt tiền
          </label>
          <label className="checkbox-label">
            <input type="checkbox" />
            <span className="search-checkmark"></span>
            Nhà hẻm
          </label>
        </div>
      </div>

      {/* Phong cách thiết kế */}
      <div className="sidebar-section">
        <h3 className="sidebar-section-title">Phong cách thiết kế</h3>
        <div className="checkbox-group">
          <label className="checkbox-label">
            <input type="checkbox" defaultChecked />
            <span className="search-checkmark"></span>
            Hiện đại
          </label>
          <label className="checkbox-label">
            <input type="checkbox" />
            <span className="search-checkmark"></span>
            Tân cổ điển
          </label>
          <label className="checkbox-label">
            <input type="checkbox" />
            <span className="search-checkmark"></span>
            Minimalist
          </label>
          <label className="checkbox-label">
            <input type="checkbox" />
            <span className="search-checkmark"></span>
            Indochine
          </label>
          <label className="checkbox-label">
            <input type="checkbox" />
            <span className="search-checkmark"></span>
            Luxury
          </label>
        </div>
      </div>

      {/* Đánh giá */}
      <div className="sidebar-section">
        <h3 className="sidebar-section-title">Đánh giá</h3>
        <div className="rating-filter">
          <div className="stars">
            <Star size={16} fill="#F59E0B" color="#F59E0B" />
            <Star size={16} fill="#F59E0B" color="#F59E0B" />
            <Star size={16} fill="#F59E0B" color="#F59E0B" />
            <Star size={16} fill="#F59E0B" color="#F59E0B" />
            <Star size={16} color="#CBD5E1" />
          </div>
          <span className="rating-text">Từ 4 sao trở lên</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="sidebar-actions">
        <button className="apply-btn" onClick={() => navigate('/tim-kiem?q=Nhà phố')}>Áp dụng bộ lọc</button>
        <button className="clear-btn" onClick={() => navigate('/tim-kiem')}>Xóa bộ lọc</button>
      </div>
    </div>
  );
};

export default SearchSidebar;
