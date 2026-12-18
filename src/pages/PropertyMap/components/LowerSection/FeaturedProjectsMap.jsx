import React from 'react';
import { useMapContext } from '../../context/MapContext';
import './FeaturedProjectsMap.css';

const FeaturedProjectsMap = () => {
  const { updateFilter } = useMapContext();
  
  const projects = [
    { img: '/images/ban-do/vinhomes_grand_park.png', title: 'Vinhomes Grand Park', loc: 'P. Long Thạnh Mỹ', price: 'Từ 1.2 tỷ/căn' },
    { img: '/images/ban-do/masteri_centre_point.png', title: 'Masteri Centre Point', loc: 'P. Long Bình', price: 'Từ 2.8 tỷ/căn' },
    { img: '/images/ban-do/the_9_stellars.png', title: 'The 9 Stellars', loc: 'P. Long Bình', price: 'Từ 2.1 tỷ/căn' },
    { img: '/images/ban-do/verosa_park.png', title: 'Verosa Park', loc: 'P. Phú Hữu', price: 'Từ 3.5 tỷ/nền' },
    { img: '/images/ban-do/global_city.png', title: 'Global City', loc: 'P. An Phú', price: 'Từ 5.2 tỷ/căn' }
  ];

  const handleProjectClick = (projectName) => {
    updateFilter('query', projectName);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="pm-feat-section">
      <div className="pm-feat-header">
        <h2 className="pm-feat-title">Dự án nổi bật tại TP. Thủ Đức</h2>
        <span className="pm-feat-link" onClick={() => handleProjectClick('')}>Xem tất cả</span>
      </div>

      <div className="pm-feat-grid">
        {projects.map((item, i) => (
          <div key={i} className="pm-feat-card" onClick={() => handleProjectClick(item.title)}>
            <div className="pm-feat-img">
              <img src={item.img} alt={item.title} />
            </div>
            <div className="pm-feat-info">
              <h4>{item.title}</h4>
              <span className="pm-feat-loc">{item.loc}</span>
              <span className="pm-feat-price">{item.price}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedProjectsMap;
