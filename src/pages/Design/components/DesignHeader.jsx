import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ChevronDown, SlidersHorizontal } from 'lucide-react';

const DesignHeader = ({ filters, setFilters }) => {
  const navigate = useNavigate();

  const getCategoryLabel = (val) => {
    const labels = { 'nha-pho': 'Nhà phố', 'biet-thu': 'Biệt thự', 'nha-vuon': 'Nhà vườn', 'nha-cap-4': 'Nhà cấp 4', 'shophouse': 'Shophouse' };
    return labels[val] || 'Loại nhà';
  };

  const getStyleLabel = (val) => {
    const labels = { 'hien-dai': 'Hiện đại', 'toi-gian': 'Tối giản', 'japandi': 'Japandi', 'luxury': 'Luxury', 'indochine': 'Indochine', 'tan-co-dien': 'Tân cổ điển' };
    return labels[val] || 'Phong cách';
  };

  const handleSearch = (e) => {
    e.preventDefault();
    document.querySelector('.design-list-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAdvancedFilter = (e) => {
    e.preventDefault();
    document.querySelector('.design-filter-sidebar')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSuggestion = (text) => {
    setFilters({ ...filters, searchQuery: text });
    document.querySelector('.design-list-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleTrendingStyle = (styleId) => {
    const newStyles = filters.styles.includes(styleId)
      ? filters.styles.filter(s => s !== styleId)
      : [styleId];
    setFilters({ ...filters, styles: newStyles });
    document.querySelector('.design-list-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleViewAllTrending = (e) => {
    e.preventDefault();
    setFilters({ ...filters, styles: [] });
    document.querySelector('.design-list-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="design-header">
      <div className="container">
        <div className="design-header-inner">
          <div className="design-header-content">
            <h1 className="serif-title">Thiết kế ngôi nhà<br />phù hợp với bạn</h1>
            <p>
              Khám phá hàng ngàn mẫu thiết kế đẹp, hiện đại và tối ưu công năng.<br />
              Tải bản vẽ chất lượng cao và hiện thực hóa ngôi nhà mơ ước của bạn.
            </p>
            <button 
              className="btn-sparkle"
              onClick={() => navigate('/find-my-home')}
            >
              <svg className="sparkle-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9L12 2Z" fill="currentColor"/>
              </svg>
              Trải nghiệm Find My Home (AI)
            </button>
          </div>

          <div className="trending-styles-widget">
            <h4>Phong cách thịnh hành</h4>
            <div className="trending-list">
              <div className="trending-item" onClick={() => handleTrendingStyle('hien-dai')} style={{ cursor: 'pointer' }}>
                <div className="t-icon">🏠</div> Modern <span className="t-count">1,246 mẫu ↗</span>
              </div>
              <div className="trending-item" onClick={() => handleTrendingStyle('toi-gian')} style={{ cursor: 'pointer' }}>
                <div className="t-icon">⬜</div> Minimalist <span className="t-count">856 mẫu ↗</span>
              </div>
              <div className="trending-item" onClick={() => handleTrendingStyle('japandi')} style={{ cursor: 'pointer' }}>
                <div className="t-icon">🌿</div> Japandi <span className="t-count">643 mẫu ↗</span>
              </div>
              <div className="trending-item" onClick={() => handleTrendingStyle('luxury')} style={{ cursor: 'pointer' }}>
                <div className="t-icon">✨</div> Luxury <span className="t-count">532 mẫu ↗</span>
              </div>
              <div className="trending-item" onClick={() => handleTrendingStyle('indochine')} style={{ cursor: 'pointer' }}>
                <div className="t-icon">🏮</div> Indochine <span className="t-count">412 mẫu ↗</span>
              </div>
            </div>
            <button className="btn-view-all-trending" onClick={handleViewAllTrending}>Xem tất cả</button>
          </div>

          <div className="design-banner-overlays">
            <div className="design-search-box">
              <div className="search-field" style={{ position: 'relative' }}>
                <select
                  style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer' }}
                  value={filters?.categories?.[0] || ''}
                  onChange={(e) => setFilters({ ...filters, categories: e.target.value ? [e.target.value] : [] })}
                >
                  <option value="">Tất cả loại nhà</option>
                  <option value="nha-pho">Nhà phố</option>
                  <option value="biet-thu">Biệt thự</option>
                  <option value="nha-vuon">Nhà vườn</option>
                  <option value="nha-cap-4">Nhà cấp 4</option>
                  <option value="shophouse">Shophouse</option>
                </select>
                <span style={{ color: filters?.categories?.length ? '#111827' : undefined }}>{filters?.categories?.length ? getCategoryLabel(filters.categories[0]) : 'Loại nhà'}</span>
                <ChevronDown size={16} color="#6B7280" />
              </div>
              <div className="search-field" style={{ position: 'relative' }}>
                <select
                  style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer' }}
                  value={filters?.areaRange || ''}
                  onChange={(e) => setFilters({ ...filters, areaRange: e.target.value })}
                >
                  <option value="">Tất cả diện tích</option>
                  <option value="Dưới 50 m²">Dưới 50 m²</option>
                  <option value="50 - 100 m²">50 - 100 m²</option>
                  <option value="100 - 200 m²">100 - 200 m²</option>
                  <option value="200 - 300 m²">200 - 300 m²</option>
                  <option value="Trên 300 m²">Trên 300 m²</option>
                </select>
                <span style={{ color: filters?.areaRange ? '#111827' : undefined }}>{filters?.areaRange || 'Diện tích'}</span>
                <ChevronDown size={16} color="#6B7280" />
              </div>
              <div className="search-field" style={{ position: 'relative' }}>
                <select
                  style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer' }}
                  value={filters?.floors || 0}
                  onChange={(e) => setFilters({ ...filters, floors: parseInt(e.target.value) || 0 })}
                >
                  <option value="0">Tất cả số tầng</option>
                  <option value="1">1 tầng</option>
                  <option value="2">2 tầng</option>
                  <option value="3">3 tầng</option>
                  <option value="4">4 tầng</option>
                  <option value="5">5+ tầng</option>
                </select>
                <span style={{ color: filters?.floors ? '#111827' : undefined }}>{filters?.floors ? (filters.floors === 5 ? '5+ tầng' : `${filters.floors} tầng`) : 'Số tầng'}</span>
                <ChevronDown size={16} color="#6B7280" />
              </div>
              <div className="search-field" style={{ position: 'relative' }}>
                <select
                  style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer' }}
                  value={filters?.styles?.[0] || ''}
                  onChange={(e) => setFilters({ ...filters, styles: e.target.value ? [e.target.value] : [] })}
                >
                  <option value="">Tất cả phong cách</option>
                  <option value="hien-dai">Hiện đại</option>
                  <option value="toi-gian">Tối giản</option>
                  <option value="japandi">Japandi</option>
                  <option value="luxury">Luxury</option>
                  <option value="indochine">Indochine</option>
                  <option value="tan-co-dien">Tân cổ điển</option>
                </select>
                <span style={{ color: filters?.styles?.length ? '#111827' : undefined }}>{filters?.styles?.length ? getStyleLabel(filters.styles[0]) : 'Phong cách'}</span>
                <ChevronDown size={16} color="#6B7280" />
              </div>
              <div className="search-field" style={{ position: 'relative' }}>
                <select
                  style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer' }}
                  value={filters?.priceRange || ''}
                  onChange={(e) => setFilters({ ...filters, priceRange: e.target.value })}
                >
                  <option value="">Tất cả mức giá</option>
                  <option value="Dưới 500.000đ">Dưới 500.000đ</option>
                  <option value="500.000đ - 1.000.000đ">500.000đ - 1.000.000đ</option>
                  <option value="1.000.000đ - 2.000.000đ">1.000.000đ - 2.000.000đ</option>
                  <option value="Trên 2.000.000đ">Trên 2.000.000đ</option>
                </select>
                <span style={{ color: filters?.priceRange ? '#111827' : undefined }}>{filters?.priceRange || 'Kích thước đất'}</span>
                <ChevronDown size={16} color="#6B7280" />
              </div>
              <button className="btn-search" onClick={handleSearch}>
                <Search size={16} /> Tìm kiếm
              </button>
              <button className="btn-advanced-filter" onClick={handleAdvancedFilter}>
                Bộ lọc nâng cao <SlidersHorizontal size={16} />
              </button>
            </div>

            <div className="design-suggestions">
              <span style={{color: '#111827', fontWeight: '500', marginRight: '8px'}}>Gợi ý cho bạn:</span>
              <span className="suggestion-tag" onClick={() => handleSuggestion('5x20m')} style={{ cursor: 'pointer' }}>5x20m</span>
              <span className="suggestion-tag" onClick={() => handleSuggestion('3 phòng ngủ')} style={{ cursor: 'pointer' }}>3 phòng ngủ</span>
              <span className="suggestion-tag" onClick={() => handleSuggestion('Nhà phố hiện đại')} style={{ cursor: 'pointer' }}>Nhà phố hiện đại</span>
              <span className="suggestion-tag" onClick={() => handleSuggestion('Có gara')} style={{ cursor: 'pointer' }}>Có gara</span>
              <span className="suggestion-tag" onClick={() => handleSuggestion('Sân thượng')} style={{ cursor: 'pointer' }}>Sân thượng</span>
              <span className="suggestion-tag" onClick={() => handleSuggestion('Không gian mở')} style={{ cursor: 'pointer' }}>Không gian mở</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DesignHeader;
