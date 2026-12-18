import React from 'react';
import { Search, MapPin, ChevronDown, BarChart2, Coffee, Star, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './ExploreHero.css';

const ExploreHero = () => {
  const navigate = useNavigate();

  const [query, setQuery] = React.useState('');
  const search = () => navigate(`/kham-pha-khu-vuc${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''}`);

  return (
    <div className="explore-hero">
      <div className="explore-hero-left">
        <div className="explore-badge">
          <MapPin size={14} className="text-blue" />
          <span>KHÁM PHÁ KHU VỰC</span>
        </div>
        
        <h1 className="explore-title">Tìm nơi phù hợp với bạn</h1>
        <p className="explore-subtitle">Phân tích dữ liệu, đánh giá tiềm năng và đề xuất những khu vực đáng sống nhất, đầu tư hiệu quả nhất.</p>
        
        <div className="explore-search-bar">
          <div className="explore-search-input-wrap">
            <Search size={18} className="search-icon" />
            <input 
              type="text" 
              placeholder="Nhập khu vực, quận/huyện, thành phố..." 
              className="explore-search-input" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') search(); }}
            />
          </div>
          <div className="explore-search-divider"></div>
          <div className="explore-search-location">
            <MapPin size={18} className="location-icon" />
            <span>Toàn quốc</span>
            <ChevronDown size={16} />
          </div>
          <button className="explore-search-btn" onClick={search}>
            <Search size={16} /> Tìm kiếm
          </button>
        </div>
      </div>
      
      <div className="explore-hero-right">
        <div className="explore-features">
          <div className="explore-feature-item">
            <div className="feature-icon bg-blue-light text-blue"><BarChart2 size={16} /></div>
            <span>Dữ liệu thị trường</span>
          </div>
          <div className="explore-feature-item">
            <div className="feature-icon bg-blue-light text-blue"><Coffee size={16} /></div>
            <span>Tiện ích xung quanh</span>
          </div>
          <div className="explore-feature-item">
            <div className="feature-icon bg-blue-light text-blue"><Star size={16} /></div>
            <span>Đánh giá chuyên sâu</span>
          </div>
          <div className="explore-feature-item">
            <div className="feature-icon bg-blue-light text-blue"><Sparkles size={16} /></div>
            <span>Gợi ý từ AI</span>
          </div>
        </div>
        <img src="/images/city-skyline.png" alt="City Skyline" className="explore-hero-bg-img" />
      </div>
    </div>
  );
};

export default ExploreHero;
