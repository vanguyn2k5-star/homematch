import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import './Design.css';
import DesignHeader from './components/DesignHeader';
import DesignFilterSidebar from './components/DesignFilterSidebar';
import DesignList from './components/DesignList';
import DesignRightSidebar from './components/DesignRightSidebar';
import DesignProcess from './components/DesignProcess';

const DesignBenefits = () => {
  return (
    <div className="design-benefits">
      <div className="container">
        <div className="benefits-list">
          <div className="benefit-item">
            <div className="b-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#C39268" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
            </div>
            <div className="b-content">
              <h5>10.000+ mẫu thiết kế</h5>
              <p>Đa dạng phong cách</p>
            </div>
          </div>
          <div className="benefit-item">
            <div className="b-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#C39268" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
            </div>
            <div className="b-content">
              <h5>Bản vẽ chất lượng cao</h5>
              <p>Chuẩn kỹ thuật, dễ thi công</p>
            </div>
          </div>
          <div className="benefit-item">
            <div className="b-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#C39268" strokeWidth="2"><path d="M5 18H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3.09a2 2 0 0 1 1.51.72l2.67 3.06a2 2 0 0 0 1.51.72h7.22a2 2 0 0 1 2 2v2"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>
            </div>
            <div className="b-content">
              <h5>Giao hàng nhanh chóng</h5>
              <p>Nhận hồ sơ trong 24-48h</p>
            </div>
          </div>
          <div className="benefit-item">
            <div className="b-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#C39268" strokeWidth="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
            </div>
            <div className="b-content">
              <h5>Hỗ trợ 24/7</h5>
              <p>Kiến trúc sư đồng hành</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Design = () => {
  const location = useLocation();
  const [filters, setFilters] = useState({
    searchQuery: '',
    categories: [],
    priceRange: '',
    styles: [],
    floors: 0,
    areaRange: '',
    architectId: ''
  });

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const styleParam = params.get('style');
    const architectParam = params.get('architect');
    
    setFilters(prev => ({
      ...prev,
      styles: styleParam ? [styleParam.toLowerCase()] : prev.styles,
      architectId: architectParam ? architectParam : prev.architectId
    }));
  }, [location.search]);
  const [sortOption, setSortOption] = useState('relevance');

  return (
    <div className="design-page">
      <DesignHeader filters={filters} setFilters={setFilters} />
      
      <div className="container">
        <div className="design-layout">
          <DesignFilterSidebar filters={filters} setFilters={setFilters} />
          <DesignList filters={filters} sortOption={sortOption} setSortOption={setSortOption} />
          <DesignRightSidebar filters={filters} setFilters={setFilters} />
          <DesignProcess />
        </div>
      </div>
      
      <DesignBenefits />
    </div>
  );
};

export default Design;
