import React, { useState } from 'react';
import { MapPin, ChevronDown, Search, Star } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const SearchBanner = ({ filters, setFilters }) => {
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    document.querySelector('.property-list-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSuggestion = (text) => {
    setFilters({ ...filters, searchQuery: text });
    document.querySelector('.property-list-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const getCategoryLabel = (val) => {
    const labels = {
      'nha-pho': 'Nhà phố',
      'biet-thu': 'Biệt thự',
      'chung-cu': 'Căn hộ chung cư',
      'shophouse': 'Shophouse'
    };
    return labels[val] || 'Loại bất động sản';
  };

  return (
    <div className="search-banner">
      <div className="container">
        <h1 className="search-banner-title">Mua nhà</h1>
        <p className="search-banner-desc">Tìm ngôi nhà phù hợp với nhu cầu và ngân sách của bạn</p>
        
        <div className="search-bar-wrapper">
          <div className="search-bar-top">
            <div className="search-inputs">
              <form className="search-input-group has-icon" onSubmit={handleSearch} style={{ flex: 1, display: 'flex', alignItems: 'center', cursor: 'text' }}>
                <MapPin size={18} color="#6B7280" />
                <input 
                  type="text"
                  placeholder="Từ khóa, ví dụ: 'Biệt thự'"
                  value={filters?.searchQuery || ''}
                  onChange={(e) => setFilters({ ...filters, searchQuery: e.target.value })}
                  style={{ border: 'none', outline: 'none', background: 'transparent', width: '100%', color: '#111827', fontSize: '15px' }}
                />
              </form>
              <div className="search-input-group" style={{ padding: '0 8px', borderRight: '1px solid #E5E7EB', position: 'relative' }}>
                <select 
                  style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer' }}
                  value={filters?.categories?.[0] || ''}
                  onChange={(e) => setFilters({ ...filters, categories: e.target.value ? [e.target.value] : [] })}
                >
                  <option value="">Loại bất động sản</option>
                  <option value="nha-pho">Nhà phố</option>
                  <option value="biet-thu">Biệt thự</option>
                  <option value="chung-cu">Căn hộ chung cư</option>
                  <option value="shophouse">Shophouse</option>
                </select>
                <span className="placeholder" style={{ color: filters?.categories?.length ? '#111827' : '#6B7280' }}>
                  {filters?.categories?.length ? getCategoryLabel(filters.categories[0]) : 'Loại bất động sản'}
                </span>
                <ChevronDown size={16} color="#9CA3AF" style={{marginLeft: 'auto'}} />
              </div>
              <div className="search-input-group" style={{ position: 'relative' }}>
                <select 
                  style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer' }}
                  value={filters?.priceRange || ''}
                  onChange={(e) => setFilters({ ...filters, priceRange: e.target.value })}
                >
                  <option value="">Khoảng giá</option>
                  <option value="Dưới 2 tỷ">Dưới 2 tỷ</option>
                  <option value="2 - 3 tỷ">2 - 3 tỷ</option>
                  <option value="3 - 10 tỷ">3 - 10 tỷ</option>
                  <option value="Trên 10 tỷ">Trên 10 tỷ</option>
                </select>
                <span className="placeholder" style={{ color: filters?.priceRange ? '#111827' : '#6B7280' }}>
                  {filters?.priceRange || 'Khoảng giá'}
                </span>
                <ChevronDown size={16} color="#9CA3AF" style={{marginLeft: 'auto'}} />
              </div>
              <div className="search-input-group" style={{ position: 'relative' }}>
                <select 
                  style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer' }}
                  value={filters?.areaRange || ''}
                  onChange={(e) => setFilters({ ...filters, areaRange: e.target.value })}
                >
                  <option value="">Diện tích</option>
                  <option value="Dưới 50 m²">Dưới 50 m²</option>
                  <option value="50 - 100 m²">50 - 100 m²</option>
                  <option value="100 - 200 m²">100 - 200 m²</option>
                  <option value="Trên 200 m²">Trên 200 m²</option>
                </select>
                <span className="placeholder" style={{ color: filters?.areaRange ? '#111827' : '#6B7280' }}>
                  {filters?.areaRange || 'Diện tích'}
                </span>
                <ChevronDown size={16} color="#9CA3AF" style={{marginLeft: 'auto'}} />
              </div>
              <div className="search-input-group" onClick={() => document.querySelector('.buy-house-layout')?.scrollIntoView({ behavior: 'smooth' })}>
                <span className="placeholder">Thêm bộ lọc</span>
                {((filters?.categories?.length > 0 ? 1 : 0) + (filters?.priceRange ? 1 : 0) + (filters?.areaRange ? 1 : 0) + (filters?.bedrooms ? 1 : 0) + (filters?.amenities?.length > 0 ? 1 : 0)) > 0 && (
                  <span className="filter-badge">
                    {(filters?.categories?.length > 0 ? 1 : 0) + (filters?.priceRange ? 1 : 0) + (filters?.areaRange ? 1 : 0) + (filters?.bedrooms ? 1 : 0) + (filters?.amenities?.length > 0 ? 1 : 0)}
                  </span>
                )}
                <ChevronDown size={16} color="#9CA3AF" style={{marginLeft: 'auto'}} />
              </div>
            </div>
            <button className="btn-search-primary" onClick={(e) => { handleSearch(e); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>
              <Search size={18} /> Tìm kiếm
            </button>
          </div>

          <div className="search-suggestions">
            <div className="suggestions-left">
              <span className="suggestion-label">Gợi ý:</span>
              <div className="suggestion-chips">
                {['Nhà phố', 'Biệt thự', 'Chung cư', 'Dưới 3 tỷ', 'Có gara', 'Gần trường học'].map(chip => (
                  <span key={chip} className="chip" onClick={() => handleSuggestion(chip)} style={{ cursor: 'pointer' }}>{chip}</span>
                ))}
              </div>
            </div>
            <button className="btn-saved-filter" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>
              <Star size={16} color="#D97706" /> Bộ lọc đã lưu
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchBanner;
