import React from 'react';
import { MapPin, ArrowRight, Check } from 'lucide-react';
import './MatchedAreas.css';

const MatchedAreas = () => {
  const areas = [
    {
      id: 1,
      name: 'Thủ Đức',
      match: 97,
      image: '/images/mua-nha/nha-pho-1.jpg',
      housePrice: '4.2 tỷ',
      landPrice: '52 tr/m²',
      highlights: [
        'Gần trung tâm',
        'Nhiều tiện ích',
        'Tiềm năng tăng giá cao'
      ]
    },
    {
      id: 2,
      name: 'Quận 7',
      match: 89,
      image: '/images/city-skyline.png',
      housePrice: '5.1 tỷ',
      landPrice: '68 tr/m²',
      highlights: [
        'Môi trường sống tốt',
        'Gần sông, không khí trong lành',
        'Hạ tầng hoàn thiện'
      ]
    },
    {
      id: 3,
      name: 'Bình Tân',
      match: 82,
      image: '/images/mua-nha/dat-nen-2.jpg',
      housePrice: '3.6 tỷ',
      landPrice: '45 tr/m²',
      highlights: [
        'Giá còn hợp lý',
        'Giao thông thuận tiện',
        'Nhiều dự án mới'
      ]
    }
  ];

  return (
    <div className="matched-areas-section">
      <div className="section-header">
        <div className="sh-title-group">
          <MapPin size={20} className="text-blue" />
          <h2 className="sh-title">Khu vực phù hợp nhất</h2>
        </div>
        <a href="#" onClick={(e) => e.preventDefault()} className="sh-view-all">Xem bản đồ <ArrowRight size={14} /></a>
      </div>
      <p className="sh-desc">Dựa trên phân tích về ngân sách, nhu cầu sống và tiềm năng phát triển.</p>

      <div className="ma-cards-grid">
        {areas.map((area) => (
          <div className="ma-card" key={area.id}>
            <div className="ma-card-image">
              <img src={area.image} alt={area.name} />
              <div className="ma-card-overlay">
                <span className="ma-name-tag">{area.name}</span>
                <span className="ma-match-tag">{area.match}% phù hợp</span>
              </div>
            </div>
            
            <div className="ma-card-content">
              <div className="ma-title-row">
                <div className="ma-icon"><MapPin size={16} /></div>
                <h3 className="ma-title">{area.name}</h3>
              </div>
              
              <div className="ma-price-info">
                <span className="ma-price-lbl">Giá</span>
                <span className="ma-price-item">nhà TB <strong>{area.housePrice}</strong></span>
                <span className="ma-price-dot">•</span>
                <span className="ma-price-item">Giá đất TB <strong>{area.landPrice}</strong></span>
              </div>
              
              <div className="ma-divider"></div>
              
              <ul className="ma-highlights">
                {area.highlights.map((hlt, idx) => (
                  <li key={idx}>
                    <Check size={14} className="text-green" />
                    <span>{hlt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MatchedAreas;
