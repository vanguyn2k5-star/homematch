import React from 'react';
import { MapPin, Crosshair, ChevronDown } from 'lucide-react';

const FilterSidebar = ({ filters, setFilters }) => {

  const handleCategoryChange = (val) => {
    const newCategories = filters.categories.includes(val)
      ? filters.categories.filter(c => c !== val)
      : [...filters.categories, val];
    setFilters({ ...filters, categories: newCategories });
  };

  const clearFilters = () => {
    setFilters({
      searchQuery: filters.searchQuery || '', // Keep search query intact
      location: '',
      categories: [],
      bedrooms: 0,
      priceRange: '',
      areaRange: '',
      amenities: []
    });
  };

  return (
    <aside className="filter-sidebar">
      <div className="filter-header">
        <h3 className="filter-title">Bộ lọc</h3>
        <span className="filter-clear" onClick={clearFilters} style={{ cursor: 'pointer' }}>Xóa tất cả</span>
      </div>

      <div className="filter-group">
        <label className="filter-label">Vị trí</label>
        <div className="filter-input-wrapper">
          <MapPin size={16} className="filter-icon-left" />
          <select 
            style={{ appearance: 'none', cursor: 'pointer', width: '100%', padding: '10px 36px', border: '1px solid #E5E7EB', borderRadius: '8px', outline: 'none', color: '#111827', fontSize: '14px' }} 
            value={filters.location || ''}
            onChange={(e) => setFilters({ ...filters, location: e.target.value })}
          >
            <option value="">Tất cả địa điểm</option>
            <option value="HCM">TP. Hồ Chí Minh</option>
            <option value="HN">Hà Nội</option>
            <option value="DN">Đà Nẵng</option>
            <option value="CT">Cần Thơ</option>
            <option value="HP">Hải Phòng</option>
          </select>
          <ChevronDown size={16} className="filter-icon-right" style={{ pointerEvents: 'none' }} />
        </div>
      </div>

      <div className="filter-group">
        <label className="filter-label">Loại bất động sản</label>
        <div className="filter-checkbox-list">
          <label className="filter-checkbox">
            <input type="checkbox" checked={filters.categories.includes('nha-pho')} onChange={() => handleCategoryChange('nha-pho')} /> Nhà phố
          </label>
          <label className="filter-checkbox">
            <input type="checkbox" checked={filters.categories.includes('biet-thu')} onChange={() => handleCategoryChange('biet-thu')} /> Biệt thự
          </label>
          <label className="filter-checkbox">
            <input type="checkbox" checked={filters.categories.includes('chung-cu')} onChange={() => handleCategoryChange('chung-cu')} /> Căn hộ chung cư
          </label>
          <label className="filter-checkbox">
            <input type="checkbox" checked={filters.categories.includes('shophouse')} onChange={() => handleCategoryChange('shophouse')} /> Shophouse
          </label>
        </div>
      </div>

      <div className="filter-group">
        <label className="filter-label">Khoảng giá</label>
        <div className="filter-pill-grid">
          {['Dưới 2 tỷ', '2 - 3 tỷ', '3 - 10 tỷ', 'Trên 10 tỷ'].map(price => (
            <span 
              key={price} 
              className={`filter-pill ${filters.priceRange === price ? 'active' : ''}`}
              onClick={() => setFilters({ ...filters, priceRange: filters.priceRange === price ? '' : price })}
              style={{ background: filters.priceRange === price ? '#111827' : '', color: filters.priceRange === price ? '#fff' : '' }}
            >
              {price}
            </span>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <label className="filter-label">Diện tích</label>
        <div className="filter-pill-grid">
          {['Dưới 50 m²', '50 - 100 m²', '100 - 200 m²', 'Trên 200 m²'].map(area => (
            <span 
              key={area} 
              className={`filter-pill ${filters.areaRange === area ? 'active' : ''}`}
              onClick={() => setFilters({ ...filters, areaRange: filters.areaRange === area ? '' : area })}
              style={{ background: filters.areaRange === area ? '#111827' : '', color: filters.areaRange === area ? '#fff' : '' }}
            >
              {area}
            </span>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <label className="filter-label">Phòng ngủ</label>
        <div className="filter-toggle-group">
          {[1, 2, 3, 4, 5].map(num => (
            <span 
              key={num} 
              className={`filter-toggle ${filters.bedrooms === num ? 'active' : ''}`}
              onClick={() => setFilters({ ...filters, bedrooms: filters.bedrooms === num ? 0 : num })}
            >
              {num}+
            </span>
          ))}
        </div>
      </div>

      <div className="filter-actions">
        <button className="btn-filter-apply" onClick={(e) => { 
          e.preventDefault(); 
          const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150);
          document.querySelector('.property-list-section')?.scrollIntoView({ behavior: 'smooth' });
        }}>Áp dụng bộ lọc</button>
      </div>
    </aside>
  );
};

export default FilterSidebar;
