import React, { useState } from 'react';
import { ChevronDown, Home, Layers, Building, Building2, LayoutGrid, Filter } from 'lucide-react';
import { useMapContext } from '../../context/MapContext';
import './MapSidebar.css';

const MapSidebar = () => {
  const { filters, updateFilter, filteredProperties } = useMapContext();
  
  // Local state for sliders so it doesn't re-render map continuously
  const [localPrice, setLocalPrice] = useState({ min: filters.minPrice || 0, max: filters.maxPrice || 50000000000 });
  const [localArea, setLocalArea] = useState({ min: filters.minArea || 0, max: filters.maxArea || 1000 });

  React.useEffect(() => {
    setLocalPrice({ min: filters.minPrice || 0, max: filters.maxPrice || 50000000000 });
    setLocalArea({ min: filters.minArea || 0, max: filters.maxArea || 1000 });
  }, [filters.minPrice, filters.maxPrice, filters.minArea, filters.maxArea]);

  const handleApply = (e) => {
    e.preventDefault();
    const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150);
    
    updateFilter('minPrice', localPrice.min || null);
    updateFilter('maxPrice', localPrice.max < 50000000000 ? localPrice.max : null);
    updateFilter('minArea', localArea.min || null);
    updateFilter('maxArea', localArea.max < 1000 ? localArea.max : null);
  };

  const handleClear = () => {
    updateFilter('type', 'all');
    updateFilter('minPrice', null);
    updateFilter('maxPrice', null);
    updateFilter('minArea', null);
    updateFilter('maxArea', null);
    setLocalPrice({ min: 0, max: 50000000000 });
    setLocalArea({ min: 0, max: 1000 });
  };

  const formatPrice = (val) => {
    if (val >= 1000000000) return `${val / 1000000000} tỷ`;
    if (val >= 1000000) return `${val / 1000000} tr`;
    return `${val}`;
  };

  return (
    <div className="pm-sidebar">
      {/* Header */}
      <div className="pm-sb-header">
        <h3 className="pm-sb-title">Bộ lọc tìm kiếm</h3>
        <span className="pm-sb-clear" onClick={handleClear} style={{cursor:'pointer'}}>Xóa bộ lọc</span>
      </div>

      {/* Scrollable Content */}
      <div className="pm-sb-body">

        {/* Loại bất động sản */}
        <div className="pm-sb-group">
          <label className="pm-sb-label">Loại bất động sản</label>
          <div className="pm-sb-types">
            <div className={`pm-sb-type ${filters.type === 'all' ? 'active' : ''}`} onClick={() => updateFilter('type', 'all')}>
              <LayoutGrid size={16} />
              <span>Tất cả</span>
            </div>
            <div className={`pm-sb-type ${filters.type === 'house' ? 'active' : ''}`} onClick={() => updateFilter('type', 'house')}>
              <Home size={16} />
              <span>Nhà</span>
            </div>
            <div className={`pm-sb-type ${filters.type === 'land' ? 'active' : ''}`} onClick={() => updateFilter('type', 'land')}>
              <Layers size={16} />
              <span>Đất</span>
            </div>
          </div>
        </div>

        {/* Khu vực */}
        <div className="pm-sb-group">
          <label className="pm-sb-label">Khu vực</label>
          <div className="pm-sb-select">
            <span>TP. Hồ Chí Minh</span>
            <ChevronDown size={16} />
          </div>
        </div>

        {/* Khoảng giá */}
        <div className="pm-sb-group">
          <label className="pm-sb-label">Khoảng giá</label>
          <div className="pm-sb-slider-wrap">
            <input 
              type="range" 
              min="0" 
              max="50000000000" 
              step="500000000" 
              value={localPrice.max} 
              onChange={(e) => setLocalPrice({ ...localPrice, max: parseInt(e.target.value) })}
              style={{
                width: '100%', 
                background: `linear-gradient(to right, #F97316 ${(localPrice.max / 50000000000) * 100}%, #E2E8F0 ${(localPrice.max / 50000000000) * 100}%)`,
                borderRadius: '4px'
              }}
            />
          </div>
          <div className="pm-sb-range-row">
            <div className="pm-sb-range-input">
              <span>{formatPrice(localPrice.min)}</span>
            </div>
            <span className="pm-sb-range-sep">đến</span>
            <div className="pm-sb-range-input">
              <span>{localPrice.max >= 50000000000 ? '20+ tỷ' : formatPrice(localPrice.max)}</span>
            </div>
          </div>
        </div>

        {/* Diện tích */}
        <div className="pm-sb-group">
          <label className="pm-sb-label">Diện tích</label>
          <div className="pm-sb-slider-wrap">
             <input 
              type="range" 
              min="0" 
              max="1000" 
              step="10" 
              value={localArea.max} 
              onChange={(e) => setLocalArea({ ...localArea, max: parseInt(e.target.value) })}
              style={{
                width: '100%',
                background: `linear-gradient(to right, #F97316 ${(localArea.max / 1000) * 100}%, #E2E8F0 ${(localArea.max / 1000) * 100}%)`,
                borderRadius: '4px'
              }}
            />
          </div>
          <div className="pm-sb-range-row">
            <div className="pm-sb-range-input">
              <span>{localArea.min}</span>
            </div>
            <span className="pm-sb-range-sep">m²</span>
            <div className="pm-sb-range-input">
              <span>{localArea.max >= 1000 ? '500+ m²' : `${localArea.max} m²`}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="pm-sb-footer">
        <button className="pm-sb-apply" onClick={handleApply}>
          <Filter size={16} />
          Áp dụng bộ lọc
        </button>
        <div className="pm-sb-count">{filteredProperties.length} bất động sản phù hợp</div>
      </div>
    </div>
  );
};

export default MapSidebar;
