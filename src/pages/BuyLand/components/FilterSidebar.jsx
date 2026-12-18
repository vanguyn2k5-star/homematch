import React from 'react';
import { MapPin, Search, ChevronDown } from 'lucide-react';

const FilterSidebar = ({ filters, setFilters }) => {

  const handleCategoryChange = (val) => {
    const newCategories = filters.categories.includes(val)
      ? filters.categories.filter(c => c !== val)
      : [...filters.categories, val];
    setFilters({ ...filters, categories: newCategories });
  };

  const clearFilters = () => {
    setFilters({
      searchQuery: filters.searchQuery, // Keep search query intact
      categories: [],
      priceRange: '',
      areaRange: '',
      amenities: []
    });
  };

  const handleAmenityChange = (val) => {
    const newAmenities = filters.amenities?.includes(val)
      ? filters.amenities.filter(a => a !== val)
      : [...(filters.amenities || []), val];
    setFilters({ ...filters, amenities: newAmenities });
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
          <select style={{ appearance: 'none', cursor: 'pointer' }} defaultValue="HCM">
            <option value="HCM">TP. Hồ Chí Minh</option>
            <option value="HN">Hà Nội</option>
            <option value="DN">Đà Nẵng</option>
            <option value="CT">Cần Thơ</option>
            <option value="HP">Hải Phòng</option>
          </select>
          <ChevronDown size={16} className="filter-icon-right" style={{ pointerEvents: 'none' }} />
        </div>
        <div className="filter-input-wrapper" style={{ marginTop: '12px' }}>
          <Search size={16} className="filter-icon-left" />
          <select style={{ appearance: 'none', cursor: 'pointer' }} defaultValue="">
            <option value="" disabled hidden>Chọn quận/huyện</option>
            <option value="Q1">Quận 1</option>
            <option value="Q2">Quận 2 (TP Thủ Đức)</option>
            <option value="Q3">Quận 3</option>
            <option value="Q7">Quận 7</option>
            <option value="Q9">Quận 9 (TP Thủ Đức)</option>
            <option value="Q10">Quận 10</option>
            <option value="GV">Gò Vấp</option>
            <option value="BT">Bình Thạnh</option>
          </select>
          <ChevronDown size={16} className="filter-icon-right" style={{ pointerEvents: 'none' }} />
        </div>
      </div>

      <div className="filter-group">
        <label className="filter-label">Loại đất</label>
        <div className="filter-checkbox-list">
          <label className="filter-checkbox">
            <input type="checkbox" checked={filters.categories.includes('dat-tho-cu')} onChange={() => handleCategoryChange('dat-tho-cu')} /> Đất thổ cư
          </label>
          <label className="filter-checkbox">
            <input type="checkbox" checked={filters.categories.includes('dat-du-an')} onChange={() => handleCategoryChange('dat-du-an')} /> Đất dự án
          </label>
          <label className="filter-checkbox">
            <input type="checkbox" checked={filters.categories.includes('dat-nen')} onChange={() => handleCategoryChange('dat-nen')} /> Đất nền phân lô
          </label>
          <label className="filter-checkbox">
            <input type="checkbox" checked={filters.categories.includes('dat-vuon')} onChange={() => handleCategoryChange('dat-vuon')} /> Đất vườn
          </label>
          <label className="filter-checkbox">
            <input type="checkbox" checked={filters.categories.includes('dat-nong-nghiep')} onChange={() => handleCategoryChange('dat-nong-nghiep')} /> Đất nông nghiệp
          </label>
        </div>
      </div>

      <div className="filter-group">
        <label className="filter-label">Khoảng giá</label>
        <div className="filter-pill-grid">
          {['Dưới 1 tỷ', '1 - 2 tỷ', '2 - 5 tỷ', '5 - 10 tỷ', '10 - 20 tỷ', 'Trên 20 tỷ'].map(price => (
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
          {['Dưới 50 m²', '50 - 100 m²', '100 - 200 m²', '200 - 500 m²', '500 - 1000 m²', 'Trên 1000 m²'].map(area => (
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
        <label className="filter-label">Tiện ích xung quanh</label>
        <div className="filter-checkbox-list">
          <label className="filter-checkbox"><input type="checkbox" checked={filters.amenities?.includes('Gần trường học')} onChange={() => handleAmenityChange('Gần trường học')} /> Gần trường học</label>
          <label className="filter-checkbox"><input type="checkbox" checked={filters.amenities?.includes('Gần chợ / siêu thị')} onChange={() => handleAmenityChange('Gần chợ / siêu thị')} /> Gần chợ / siêu thị</label>
          <label className="filter-checkbox"><input type="checkbox" checked={filters.amenities?.includes('Gần bệnh viện')} onChange={() => handleAmenityChange('Gần bệnh viện')} /> Gần bệnh viện</label>
          <label className="filter-checkbox"><input type="checkbox" checked={filters.amenities?.includes('Gần khu công nghiệp')} onChange={() => handleAmenityChange('Gần khu công nghiệp')} /> Gần khu công nghiệp</label>
          <label className="filter-checkbox"><input type="checkbox" checked={filters.amenities?.includes('Gần trung tâm hành chính')} onChange={() => handleAmenityChange('Gần trung tâm hành chính')} /> Gần trung tâm hành chính</label>
        </div>
      </div>

      <div className="filter-actions">
        <button className="btn-filter-apply" style={{ width: '100%', background: '#0B1120', color: '#fff', padding: '12px', borderRadius: '8px', border: 'none', fontWeight: '600', fontSize: '13px', cursor: 'pointer' }} onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); window.scrollTo({ top: document.querySelector('.property-list-section')?.offsetTop - 100, behavior: 'smooth' }); }}>Áp dụng bộ lọc</button>
      </div>
    </aside>
  );
};

export default FilterSidebar;
