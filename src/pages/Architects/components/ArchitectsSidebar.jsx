import React from 'react';
import { ChevronDown, Star } from 'lucide-react';
import './ArchitectsSidebar.css';
import { useArchitects } from '../../../context/ArchitectsContext';

const ArchitectsSidebar = () => {
  const { filters, updateFilter, toggleSpecialty, clearFilters } = useArchitects();

  return (
    <div className="architects-sidebar">
      <div className="sidebar-header">
        <h3>Bộ lọc tìm kiếm</h3>
        <button 
          className="clear-filter-btn" 
          onClick={(e) => { 
            e.preventDefault(); 
            const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150);
            clearFilters();
          }}
        >
          Xóa bộ lọc
        </button>
      </div>

      <div className="filter-section">
        <h4 className="filter-title">Dịch vụ</h4>
        <div className="checkbox-list">
          {['Thiết kế kiến trúc', 'Thiết kế nội thất', 'Thiết kế trọn gói', 'Cải tạo / Renovation', 'Tư vấn phong thủy'].map(service => (
            <label key={service} className="checkbox-item">
              <input 
                type="checkbox" 
                checked={filters.specialties.includes(service)}
                onChange={() => toggleSpecialty(service)} 
              />
              <span className="checkmark"></span>
              {service}
            </label>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <h4 className="filter-title">Loại công trình</h4>
        <div className="checkbox-list">
          {['Nhà phố', 'Biệt thự', 'Chung cư', 'Nhà vườn', 'Khách sạn / Resort', 'Văn phòng', 'Khác'].map(type => (
            <label key={type} className="checkbox-item">
              <input 
                type="checkbox" 
                checked={filters.specialties.includes(type)}
                onChange={() => toggleSpecialty(type)} 
              />
              <span className="checkmark"></span>
              {type}
            </label>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <h4 className="filter-title">Khu vực</h4>
        <div className="select-wrapper">
          <select 
            className="filter-select"
            value={filters.location}
            onChange={(e) => updateFilter('location', e.target.value)}
          >
            <option value="">Chọn khu vực</option>
            <option value="HCM">TP. Hồ Chí Minh</option>
            <option value="HN">Hà Nội</option>
            <option value="DN">Đà Nẵng</option>
          </select>
          <ChevronDown size={16} className="select-icon" />
        </div>
      </div>

      <div className="filter-section">
        <h4 className="filter-title">Phong cách thiết kế</h4>
        <div className="select-wrapper">
          <select 
            className="filter-select"
            value={filters.style}
            onChange={(e) => updateFilter('style', e.target.value)}
          >
            <option value="">Chọn phong cách</option>
            <option value="modern">Hiện đại (Modern)</option>
            <option value="minimalist">Tối giản (Minimalist)</option>
            <option value="classic">Cổ điển (Classic)</option>
            <option value="japandi">Japandi</option>
            <option value="tropical">Nhiệt đới (Tropical)</option>
          </select>
          <ChevronDown size={16} className="select-icon" />
        </div>
      </div>

      <div className="filter-section">
        <h4 className="filter-title">Khoảng giá thiết kế</h4>
        <div className="range-slider-container">
          <div className="range-track">
            <div className="range-fill" style={{ width: '100%', left: '0%' }}></div>
            <div className="range-thumb" style={{ left: '0%' }}></div>
            <div className="range-thumb" style={{ left: '100%' }}></div>
          </div>
          <div className="range-labels">
            <span>Tất cả mức giá</span>
          </div>
        </div>
      </div>

      <div className="filter-section">
        <h4 className="filter-title">Kinh nghiệm</h4>
        <div className="experience-chips">
          {[
            { label: 'Tất cả', value: 0 },
            { label: '5+ năm', value: 5 },
            { label: '10+ năm', value: 10 },
            { label: '15+ năm', value: 15 }
          ].map(exp => (
            <button 
              key={exp.value}
              className={`exp-chip ${filters.experience === exp.value ? 'active' : ''}`} 
              onClick={(e) => { 
                e.preventDefault(); 
                const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150);
                updateFilter('experience', exp.value);
              }}
            >
              {exp.label}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <h4 className="filter-title">Xếp hạng</h4>
        <div className="checkbox-list">
          {[5, 4, 3, 2, 1].map((rating) => (
            <label key={rating} className="checkbox-item">
              <input 
                type="radio" 
                name="rating_filter"
                checked={filters.minRating === rating}
                onChange={() => updateFilter('minRating', rating)}
              />
              <span className="checkmark" style={{ borderRadius: '50%' }}></span>
              <div className="stars-row">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={14} 
                    fill={i < rating ? "#F59E0B" : "transparent"} 
                    color={i < rating ? "#F59E0B" : "#CBD5E1"} 
                  />
                ))}
              </div>
              <span className="rating-text">trở lên</span>
            </label>
          ))}
        </div>
      </div>

      <div className="filter-actions">
        {/* Áp dụng bộ lọc không cần code phức tạp vì filters được update realtime */}
        <button 
          className="btn-apply-filter" 
          onClick={(e) => { 
            e.preventDefault(); 
            const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150);
          }}
        >
          Áp dụng bộ lọc
        </button>
        <button 
          className="btn-clear-all" 
          onClick={(e) => { 
            e.preventDefault(); 
            const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150);
            clearFilters();
          }}
        >
          Xóa tất cả
        </button>
      </div>
    </div>
  );
};

export default ArchitectsSidebar;
