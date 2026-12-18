import React, { useState } from 'react';
import { Home, Trees, Tent, Store, CheckSquare } from 'lucide-react';

const DesignFilterSidebar = ({ filters, setFilters }) => {
  const [showMoreStyles, setShowMoreStyles] = useState(false);

  const handleCategoryChange = (val) => {
    const newCategories = filters.categories.includes(val)
      ? filters.categories.filter(c => c !== val)
      : [...filters.categories, val];
    setFilters({ ...filters, categories: newCategories });
  };

  const handleStyleChange = (val) => {
    const newStyles = filters.styles.includes(val)
      ? filters.styles.filter(s => s !== val)
      : [...filters.styles, val];
    setFilters({ ...filters, styles: newStyles });
  };

  const clearFilters = () => {
    setFilters({
      searchQuery: '',
      categories: [],
      priceRange: '',
      styles: [],
      floors: 0,
      areaRange: ''
    });
  };

  const handleApplyFilter = (e) => {
    e.preventDefault();
    const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150);
    document.querySelector('.design-list-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const extraStyles = [
    { id: 'nhiet-doi', label: 'Nhiệt đới', count: '312' },
    { id: 'dia-trung-hai', label: 'Địa Trung Hải', count: '198' },
    { id: 'scandinavian', label: 'Scandinavian', count: '156' },
  ];

  return (
    <aside className="design-filter-sidebar">
      <div className="filter-header">
        <h3>Bộ lọc</h3>
        <span className="clear-filter" onClick={clearFilters} style={{ cursor: 'pointer' }}>Xóa tất cả</span>
      </div>

      <div className="filter-group">
        <h4>Loại nhà</h4>
        <div className="checkbox-list">
          <label className={`checkbox-item custom-icon-checkbox ${filters.categories.includes('nha-pho') ? 'active' : ''}`}>
            <input type="checkbox" checked={filters.categories.includes('nha-pho')} onChange={() => handleCategoryChange('nha-pho')} />
            <span className="icon-wrapper">
               <Home size={18} className="unchecked-icon" />
               <CheckSquare size={18} className="checked-icon" fill="#5B4DFF" color="#fff" />
            </span>
            <span className="cb-text">Nhà phố</span>
            <span className="cb-count">2,156</span>
          </label>
          <label className={`checkbox-item custom-icon-checkbox ${filters.categories.includes('biet-thu') ? 'active' : ''}`}>
            <input type="checkbox" checked={filters.categories.includes('biet-thu')} onChange={() => handleCategoryChange('biet-thu')} />
            <span className="icon-wrapper">
               <Home size={18} className="unchecked-icon" />
               <CheckSquare size={18} className="checked-icon" fill="#5B4DFF" color="#fff" />
            </span>
            <span className="cb-text">Biệt thự</span>
            <span className="cb-count">1,026</span>
          </label>
          <label className={`checkbox-item custom-icon-checkbox ${filters.categories.includes('nha-vuon') ? 'active' : ''}`}>
            <input type="checkbox" checked={filters.categories.includes('nha-vuon')} onChange={() => handleCategoryChange('nha-vuon')} />
            <span className="icon-wrapper">
               <Trees size={18} className="unchecked-icon" />
               <CheckSquare size={18} className="checked-icon" fill="#5B4DFF" color="#fff" />
            </span>
            <span className="cb-text">Nhà vườn</span>
            <span className="cb-count">843</span>
          </label>
          <label className={`checkbox-item custom-icon-checkbox ${filters.categories.includes('nha-cap-4') ? 'active' : ''}`}>
            <input type="checkbox" checked={filters.categories.includes('nha-cap-4')} onChange={() => handleCategoryChange('nha-cap-4')} />
            <span className="icon-wrapper">
               <Tent size={18} className="unchecked-icon" />
               <CheckSquare size={18} className="checked-icon" fill="#5B4DFF" color="#fff" />
            </span>
            <span className="cb-text">Nhà cấp 4</span>
            <span className="cb-count">512</span>
          </label>
          <label className={`checkbox-item custom-icon-checkbox ${filters.categories.includes('shophouse') ? 'active' : ''}`}>
            <input type="checkbox" checked={filters.categories.includes('shophouse')} onChange={() => handleCategoryChange('shophouse')} />
            <span className="icon-wrapper">
               <Store size={18} className="unchecked-icon" />
               <CheckSquare size={18} className="checked-icon" fill="#5B4DFF" color="#fff" />
            </span>
            <span className="cb-text">Shophouse</span>
            <span className="cb-count">230</span>
          </label>
        </div>
      </div>

      <div className="filter-group">
        <h4>Số tầng</h4>
        <div className="btn-group">
          {[1, 2, 3, 4, 5].map(num => (
            <button 
              key={num} 
              className={`btn-select ${filters.floors === num ? 'active' : ''}`}
              onClick={() => setFilters({ ...filters, floors: filters.floors === num ? 0 : num })}
            >
              {num}{num === 5 ? '+' : ''}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <h4>Phong cách thiết kế</h4>
        <div className="checkbox-list">
          <label className={`checkbox-item ${filters.styles.includes('hien-dai') ? 'active' : ''}`}>
            <input type="checkbox" checked={filters.styles.includes('hien-dai')} onChange={() => handleStyleChange('hien-dai')} />
            <span className="cb-text">Hiện đại</span>
            <span className="cb-count">1,246</span>
          </label>
          <label className={`checkbox-item ${filters.styles.includes('toi-gian') ? 'active' : ''}`}>
            <input type="checkbox" checked={filters.styles.includes('toi-gian')} onChange={() => handleStyleChange('toi-gian')} />
            <span className="cb-text">Tối giản</span>
            <span className="cb-count">856</span>
          </label>
          <label className={`checkbox-item ${filters.styles.includes('japandi') ? 'active' : ''}`}>
            <input type="checkbox" checked={filters.styles.includes('japandi')} onChange={() => handleStyleChange('japandi')} />
            <span className="cb-text">Japandi</span>
            <span className="cb-count">643</span>
          </label>
          <label className={`checkbox-item ${filters.styles.includes('luxury') ? 'active' : ''}`}>
            <input type="checkbox" checked={filters.styles.includes('luxury')} onChange={() => handleStyleChange('luxury')} />
            <span className="cb-text">Luxury</span>
            <span className="cb-count">532</span>
          </label>
          <label className={`checkbox-item ${filters.styles.includes('indochine') ? 'active' : ''}`}>
            <input type="checkbox" checked={filters.styles.includes('indochine')} onChange={() => handleStyleChange('indochine')} />
            <span className="cb-text">Indochine</span>
            <span className="cb-count">412</span>
          </label>
          <label className={`checkbox-item ${filters.styles.includes('tan-co-dien') ? 'active' : ''}`}>
            <input type="checkbox" checked={filters.styles.includes('tan-co-dien')} onChange={() => handleStyleChange('tan-co-dien')} />
            <span className="cb-text">Tân cổ điển</span>
            <span className="cb-count">398</span>
          </label>
          {showMoreStyles && extraStyles.map(style => (
            <label className={`checkbox-item ${filters.styles.includes(style.id) ? 'active' : ''}`} key={style.id}>
              <input type="checkbox" checked={filters.styles.includes(style.id)} onChange={() => handleStyleChange(style.id)} />
              <span className="cb-text">{style.label}</span>
              <span className="cb-count">{style.count}</span>
            </label>
          ))}
          <div className="view-more" onClick={() => setShowMoreStyles(!showMoreStyles)} style={{ cursor: 'pointer' }}>
            {showMoreStyles ? 'Thu gọn ⌃' : 'Xem thêm ⌄'}
          </div>
        </div>
      </div>

      <div className="filter-actions">
        <button className="btn-filter-apply" onClick={handleApplyFilter}>Áp dụng bộ lọc</button>
      </div>
    </aside>
  );
};

export default DesignFilterSidebar;
