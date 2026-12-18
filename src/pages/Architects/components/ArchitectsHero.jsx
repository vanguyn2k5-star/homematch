import React, { useState } from 'react';
import { Search, MapPin  } from 'lucide-react';
import './ArchitectsHero.css';
import { useArchitects } from '../../../context/ArchitectsContext';

const ArchitectsHero = () => {
  const { updateFilter, toggleSpecialty, clearFilters, filters } = useArchitects();
  
  const [localSearch, setLocalSearch] = useState('');
  const [localLocation, setLocalLocation] = useState('');
  const [localService, setLocalService] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (e.currentTarget.style) {
      const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150);
    }
    
    // Apply local state to global filters
    updateFilter('search', localSearch);
    if (localLocation) updateFilter('location', localLocation);
    if (localService && !filters.specialties.includes(localService)) {
      toggleSpecialty(localService);
    }

    // Scroll to results
    window.scrollTo({ top: 700, behavior: 'smooth' });
  };

  const handleTagClick = (e, tag) => {
    e.preventDefault();
    const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150);
    
    // Nhanh chóng search tag
    if (!filters.specialties.includes(tag)) {
      toggleSpecialty(tag);
    }
    window.scrollTo({ top: 700, behavior: 'smooth' });
  };

  return (
    <section className="architects-hero">
      <div className="architects-hero-bg">
        <img 
          src="/images/Architects/banner.png" 
          alt="Architects Banner" 
        />
        <div className="architects-hero-overlay"></div>
      </div>

      <div className="container architects-hero-content">
        <div className="hero-text-section">
          <h1>Kết nối với<br/>kiến trúc sư <span className="highlight-text">phù hợp</span></h1>
          <p>
            Đội ngũ kiến trúc sư giàu kinh nghiệm, sáng tạo và tận tâm<br/>
            biến ý tưởng của bạn thành không gian sống hoàn hảo.
          </p>
        </div>

        <div className="architects-search-box">
          <form className="search-inputs-wrapper" onSubmit={handleSearch}>
            <div className="search-input-group location-group">
              <MapPin size={20} className="input-icon" />
              <select 
                className="search-select"
                value={localLocation}
                onChange={(e) => setLocalLocation(e.target.value)}
              >
                <option value="">Tất cả khu vực</option>
                <option value="HCM">TP. Hồ Chí Minh</option>
                <option value="HN">Hà Nội</option>
                <option value="DN">Đà Nẵng</option>
              </select>
            </div>
            
            <div className="search-divider"></div>

            <div className="search-input-group service-group">
              <select 
                className="search-select"
                value={localService}
                onChange={(e) => setLocalService(e.target.value)}
              >
                <option value="">Dịch vụ bạn cần</option>
                <option value="Thiết kế kiến trúc">Thiết kế kiến trúc</option>
                <option value="Thiết kế nội thất">Thiết kế nội thất</option>
                <option value="Thiết kế trọn gói">Thiết kế trọn gói</option>
              </select>
            </div>
            
            <div className="search-divider"></div>

            <div className="search-input-group keyword-group">
              <Search size={20} className="input-icon" />
              <input 
                type="text" 
                placeholder="Tìm kiếm kiến trúc sư, công ty..." 
                className="search-input"
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
              />
            </div>

            <button type="submit" className="search-submit-btn">
              <Search size={18} />
              Tìm kiếm
            </button>
          </form>
          
          <div className="popular-searches">
            <span>Tìm kiếm phổ biến:</span>
            <div className="tags-list">
              <button className="tag-btn" onClick={(e) => handleTagClick(e, 'Nhà phố')}>Nhà phố</button>
              <button className="tag-btn" onClick={(e) => handleTagClick(e, 'Biệt thự')}>Biệt thự</button>
              <button className="tag-btn" onClick={(e) => handleTagClick(e, 'Nội thất')}>Nội thất</button>
              <button className="tag-btn" onClick={(e) => handleTagClick(e, 'Nhà vườn')}>Nhà vườn</button>
              <button className="tag-btn" onClick={(e) => handleTagClick(e, 'Thiết kế trọn gói')}>Thiết kế trọn gói</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ArchitectsHero;
