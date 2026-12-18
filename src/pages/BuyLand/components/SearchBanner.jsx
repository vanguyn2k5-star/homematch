import React from 'react';
import { MapPin, ChevronDown, Search, Globe, ThumbsUp, ShieldCheck, SlidersHorizontal } from 'lucide-react';

import { useNavigate } from 'react-router-dom';

const SearchBanner = ({ filters, setFilters }) => {
  const [localSearch, setLocalSearch] = React.useState(filters?.searchQuery || '');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    setFilters({ ...filters, searchQuery: localSearch });
  };

  const handleChipClick = (chip) => {
    setLocalSearch(chip);
    setFilters({ ...filters, searchQuery: chip });
  };

  return (
    <div className="search-banner">
      <div className="search-banner-content">
        <h1 className="search-banner-title">Mua đất phù hợp</h1>
        <p className="search-banner-desc">Tìm mảnh đất lý tưởng để đầu tư hoặc xây dựng<br/>ngôi nhà trong mơ của bạn.</p>
        
        <div className="search-banner-stats" style={{ display: 'flex', gap: '24px', marginBottom: '32px', justifyContent: 'flex-start' }}>
          <div className="search-banner-stat-item" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', border: '2px solid #94BCA7', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
              <div style={{ position: 'absolute', top: '-4px', width: '20px', height: '6px', background: '#fff' }}></div>
              <svg style={{ position: 'absolute', top: '-5px' }} width="20" height="10" viewBox="0 0 24 12" fill="none">
                <path d="M12 0L20 12H4L12 0Z" stroke="#94BCA7" strokeWidth="2" strokeLinejoin="round"/>
              </svg>
              <Globe size={16} color="#115E3B" strokeWidth={1.5} style={{ zIndex: 1 }} />
            </div>
            <div>
              <div style={{ fontWeight: '800', color: '#111827', fontSize: '18px', letterSpacing: '-0.5px' }}>12,458+</div>
              <div style={{ fontSize: '13px', color: '#4B5563', fontWeight: '500' }}>Lô đất đang bán</div>
            </div>
          </div>
          <div className="search-banner-stat-item" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', border: '2px solid #94BCA7', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
              <div style={{ position: 'absolute', top: '-4px', width: '20px', height: '6px', background: '#fff' }}></div>
              <svg style={{ position: 'absolute', top: '-5px' }} width="20" height="10" viewBox="0 0 24 12" fill="none">
                <path d="M12 0L20 12H4L12 0Z" stroke="#94BCA7" strokeWidth="2" strokeLinejoin="round"/>
              </svg>
              <ThumbsUp size={16} color="#115E3B" strokeWidth={1.5} style={{ zIndex: 1 }} />
            </div>
            <div>
              <div style={{ fontWeight: '800', color: '#111827', fontSize: '18px', letterSpacing: '-0.5px' }}>3,245+</div>
              <div style={{ fontSize: '13px', color: '#4B5563', fontWeight: '500' }}>Khách hàng tin tưởng</div>
            </div>
          </div>
          <div className="search-banner-stat-item" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', border: '2px solid #94BCA7', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
              <div style={{ position: 'absolute', top: '-4px', width: '20px', height: '6px', background: '#fff' }}></div>
              <svg style={{ position: 'absolute', top: '-5px' }} width="20" height="10" viewBox="0 0 24 12" fill="none">
                <path d="M12 0L20 12H4L12 0Z" stroke="#94BCA7" strokeWidth="2" strokeLinejoin="round"/>
              </svg>
              <ShieldCheck size={16} color="#115E3B" strokeWidth={1.5} style={{ zIndex: 1 }} />
            </div>
            <div>
              <div style={{ fontWeight: '800', color: '#111827', fontSize: '18px', letterSpacing: '-0.5px' }}>98%</div>
              <div style={{ fontSize: '13px', color: '#4B5563', fontWeight: '500' }}>Hài lòng với dịch vụ</div>
            </div>
          </div>
        </div>

        <div className="search-bar-wrapper">
          <form className="search-bar-top" onSubmit={handleSearch}>
            <div className="search-inputs">
              <div className="search-input-group has-icon">
                <MapPin size={18} color="#6B7280" />
                <input 
                  type="text" 
                  value={localSearch}
                  onChange={(e) => setLocalSearch(e.target.value)}
                  placeholder="TP. Hồ Chí Minh, Thủ Đức..."
                  style={{ border: 'none', outline: 'none', background: 'transparent', flex: 1, fontSize: '14px', fontWeight: '500', color: '#111827' }}
                />
              </div>
              <div className="search-input-group" style={{ position: 'relative' }}>
                <select 
                  value={filters?.categories?.[0] || ''}
                  onChange={(e) => setFilters({...filters, categories: e.target.value ? [e.target.value] : []})}
                  style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer' }}
                >
                  <option value="">Tất cả loại đất</option>
                  <option value="dat-tho-cu">Đất thổ cư</option>
                  <option value="dat-du-an">Đất dự án</option>
                  <option value="dat-nen">Đất nền phân lô</option>
                  <option value="dat-vuon">Đất vườn</option>
                  <option value="dat-nong-nghiep">Đất nông nghiệp</option>
                </select>
                <span className={filters?.categories?.length ? '' : 'placeholder'}>
                  {filters?.categories?.length ? (filters.categories[0] === 'dat-tho-cu' ? 'Đất thổ cư' : filters.categories[0] === 'dat-du-an' ? 'Đất dự án' : filters.categories[0] === 'dat-nen' ? 'Đất nền' : filters.categories[0] === 'dat-vuon' ? 'Đất vườn' : 'Đất NL') : 'Loại đất'}
                </span>
                <ChevronDown size={16} color="#9CA3AF" style={{marginLeft: 'auto'}} />
              </div>
              <div className="search-input-group" style={{ position: 'relative' }}>
                <select 
                  value={filters?.priceRange || ''}
                  onChange={(e) => setFilters({...filters, priceRange: e.target.value})}
                  style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer' }}
                >
                  <option value="">Mọi mức giá</option>
                  <option value="Dưới 1 tỷ">Dưới 1 tỷ</option>
                  <option value="1 - 2 tỷ">1 - 2 tỷ</option>
                  <option value="2 - 5 tỷ">2 - 5 tỷ</option>
                  <option value="5 - 10 tỷ">5 - 10 tỷ</option>
                  <option value="10 - 20 tỷ">10 - 20 tỷ</option>
                  <option value="Trên 20 tỷ">Trên 20 tỷ</option>
                </select>
                <span className={filters?.priceRange ? '' : 'placeholder'}>{filters?.priceRange || 'Khoảng giá'}</span>
                <ChevronDown size={16} color="#9CA3AF" style={{marginLeft: 'auto'}} />
              </div>
              <div className="search-input-group" style={{ position: 'relative' }}>
                <select 
                  value={filters?.areaRange || ''}
                  onChange={(e) => setFilters({...filters, areaRange: e.target.value})}
                  style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer' }}
                >
                  <option value="">Mọi diện tích</option>
                  <option value="Dưới 50 m²">Dưới 50 m²</option>
                  <option value="50 - 100 m²">50 - 100 m²</option>
                  <option value="100 - 200 m²">100 - 200 m²</option>
                  <option value="200 - 500 m²">200 - 500 m²</option>
                  <option value="500 - 1000 m²">500 - 1000 m²</option>
                  <option value="Trên 1000 m²">Trên 1000 m²</option>
                </select>
                <span className={filters?.areaRange ? '' : 'placeholder'}>{filters?.areaRange || 'Diện tích'}</span>
                <ChevronDown size={16} color="#9CA3AF" style={{marginLeft: 'auto'}} />
              </div>
              <div className="search-input-group" onClick={() => document.querySelector('.buy-land-layout')?.scrollIntoView({ behavior: 'smooth' })}>
                <span className="placeholder">Thêm bộ lọc</span>
                {((filters?.categories?.length > 0 ? 1 : 0) + (filters?.priceRange ? 1 : 0) + (filters?.areaRange ? 1 : 0) + (filters?.amenities?.length > 0 ? 1 : 0)) > 0 && (
                  <span className="filter-badge">
                    {(filters?.categories?.length > 0 ? 1 : 0) + (filters?.priceRange ? 1 : 0) + (filters?.areaRange ? 1 : 0) + (filters?.amenities?.length > 0 ? 1 : 0)}
                  </span>
                )}
                <SlidersHorizontal size={16} color="#9CA3AF" style={{marginLeft: 'auto'}} />
              </div>
            </div>
            <button type="submit" className="btn-search-primary" onClick={(e) => { const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>
              <Search size={18} /> Tìm kiếm
            </button>
          </form>

          <div className="search-suggestions">
            <div className="suggestions-left">
              <span className="suggestion-label">Gợi ý:</span>
              <div className="suggestion-chips">
                <span className="chip" onClick={() => handleChipClick('Đất thổ cư')}>Đất thổ cư</span>
                <span className="chip" onClick={() => handleChipClick('Đất dự án')}>Đất dự án</span>
                <span className="chip" onClick={() => handleChipClick('Đất nền phân lô')}>Đất nền phân lô</span>
                <span className="chip" onClick={() => handleChipClick('Dưới 2 tỷ')}>Dưới 2 tỷ</span>
                <span className="chip" onClick={() => handleChipClick('2 - 5 tỷ')}>2 - 5 tỷ</span>
                <span className="chip" onClick={() => handleChipClick('5 - 10 tỷ')}>5 - 10 tỷ</span>
                <span className="chip" onClick={() => handleChipClick('Mặt tiền')}>Mặt tiền</span>
                <span className="chip" onClick={() => handleChipClick('Gần trung tâm')}>Gần trung tâm</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchBanner;
