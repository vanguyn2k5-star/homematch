import React from 'react';
import { useMapContext } from '../../context/MapContext';
import './PopularAreas.css';

const PopularAreas = () => {
  const { updateFilter } = useMapContext();
  
  const areas = [
    { img: '/images/ban-do/an_phu.png', name: 'P. An Phú', count: '1.245 tin đăng' },
    { img: '/images/ban-do/thao_dien.png', name: 'P. Thảo Điền', count: '1.102 tin đăng' },
    { img: '/images/ban-do/hiep_binh_chanh.png', name: 'P. Hiệp Bình Chánh', count: '1.897 tin đăng' },
    { img: '/images/ban-do/phu_huu.png', name: 'P. Phú Hữu', count: '754 tin đăng' },
    { img: '/images/ban-do/linh_chieu.png', name: 'P. Linh Chiểu', count: '1.230 tin đăng' }
  ];

  const handleAreaClick = (areaName) => {
    updateFilter('query', areaName);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="pm-areas">
      <div className="pm-areas-head">
        <h3>Khu vực nổi bật</h3>
        <span className="pm-areas-link" onClick={() => handleAreaClick('')}>Xem tất cả</span>
      </div>

      <div className="pm-areas-list">
        {areas.map((a, i) => (
          <div key={i} className="pm-areas-item" onClick={() => handleAreaClick(a.name)}>
            <img src={a.img} alt={a.name} />
            <div className="pm-areas-info">
              <span className="pm-areas-name">{a.name}</span>
              <span className="pm-areas-count">{a.count}</span>
            </div>
          </div>
        ))}
      </div>

      <button className="pm-areas-btn" onClick={(e) => { e.preventDefault(); handleAreaClick(''); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>Xem tất cả khu vực</button>
    </div>
  );
};

export default PopularAreas;
