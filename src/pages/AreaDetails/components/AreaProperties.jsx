import React, { useState } from 'react';
import { ChevronRight, Heart, MapPin, BedDouble, Bath, Maximize } from 'lucide-react';
import './AreaProperties.css';

const AreaProperties = () => {
  const [activeTab, setActiveTab] = useState('nha-phu-hop');

  const properties = [
    {
      id: 1,
      image: '/images/mua-nha/nha-pho-1.jpg',
      title: 'Nhà phố hiện đại',
      location: 'Linh Trung, Thủ Đức',
      beds: 4,
      baths: 3,
      size: 120,
      price: '5.2 tỷ',
      pricePerM2: '43.3 triệu/m²'
    },
    {
      id: 2,
      image: '/images/trang-chu/modern-house.png',
      title: 'Biệt thự cao cấp',
      location: 'Thảo Điền, Thủ Đức',
      beds: 5,
      baths: 4,
      size: 250,
      price: '12.8 tỷ',
      pricePerM2: '51.2 triệu/m²'
    },
    {
      id: 3,
      image: '/images/mua-nha/nha-pho-2.jpg',
      title: 'Căn hộ cao cấp',
      location: 'Hiệp Bình Chánh, Thủ Đức',
      beds: 3,
      baths: 2,
      size: 95,
      price: '3.6 tỷ',
      pricePerM2: '37.9 triệu/m²'
    },
    {
      id: 4,
      image: '/images/mua-dat/dat-nen-1.jpg',
      title: 'Đất nền dự án',
      location: 'Long Phước, Thủ Đức',
      beds: 0,
      baths: 0,
      size: 100,
      sizeText: '100 m² (5x20)',
      price: '2.2 tỷ',
      pricePerM2: '22 triệu/m²'
    }
  ];

  return (
    <div className="area-properties">
      <div className="properties-header">
        <h3 className="card-title">Bất động sản nổi bật</h3>
        <a href="#" onClick={(e) => e.preventDefault()} className="view-all-link">Xem tất cả <ChevronRight size={14} /></a>
      </div>

      <div className="properties-tabs">
        <button 
          className={`prop-tab-btn ${activeTab === 'nha-phu-hop' ? 'active' : ''}`}
          onClick={() => setActiveTab('nha-phu-hop')}
        >
          Nhà phù hợp
        </button>
        <button 
          className={`prop-tab-btn ${activeTab === 'dat-phu-hop' ? 'active' : ''}`}
          onClick={() => setActiveTab('dat-phu-hop')}
        >
          Đất phù hợp
        </button>
        <button 
          className={`prop-tab-btn ${activeTab === 'du-an-noi-bat' ? 'active' : ''}`}
          onClick={() => setActiveTab('du-an-noi-bat')}
        >
          Dự án nổi bật
        </button>
      </div>

      <div className="properties-grid">
        {properties.map(prop => (
          <div key={prop.id} className="prop-card">
            <div className="prop-img-wrap">
              <img src={prop.image} alt={prop.title} className="prop-img" />
              <button className="prop-heart-btn" onClick={(e) => { e.preventDefault(); e.currentTarget.classList.toggle('active'); e.currentTarget.style.color = e.currentTarget.classList.contains('active') ? '#ef4444' : ''; }}><Heart size={16} /></button>
            </div>
            
            <div className="prop-content">
              <h4 className="prop-title">{prop.title}</h4>
              <div className="prop-location">
                <MapPin size={12} />
                <span>{prop.location}</span>
              </div>
              
              <div className="prop-features">
                {prop.beds > 0 && (
                  <div className="prop-feature">
                    <BedDouble size={14} /> <span>{prop.beds} PN</span>
                  </div>
                )}
                {prop.baths > 0 && (
                  <div className="prop-feature">
                    <Bath size={14} /> <span>{prop.baths} WC</span>
                  </div>
                )}
                <div className="prop-feature">
                  <Maximize size={14} /> <span>{prop.sizeText || `${prop.size} m²`}</span>
                </div>
              </div>
              
              <div className="prop-price-row">
                <span className="prop-price-main">{prop.price}</span>
                <span className="prop-price-sub">({prop.pricePerM2})</span>
              </div>
              
              <button className="prop-detail-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>Xem chi tiết <ChevronRight size={14} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AreaProperties;
