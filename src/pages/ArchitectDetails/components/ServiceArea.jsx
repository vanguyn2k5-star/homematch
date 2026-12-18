import React from 'react';
import './ServiceArea.css';

const ServiceArea = () => {
  const areas = [
    'TP. Hồ Chí Minh',
    'Đồng Nai',
    'Bình Dương',
    'Long An',
    'Các tỉnh phía Nam'
  ];

  return (
    <div className="architect-section service-area-section">
      <h2 className="architect-section-title">Khu vực hoạt động</h2>
      
      <div className="service-area-content">
        <ul className="area-list">
          {areas.map((area, index) => (
            <li key={index} className="area-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              {area}
            </li>
          ))}
        </ul>
        
        <div className="area-map">
          {/* Using an inline SVG silhouette for Vietnam map to match the minimalist look */}
          <svg viewBox="0 0 400 800" className="vietnam-map" xmlns="http://www.w3.org/2000/svg">
            <path d="M120 100 C150 80, 200 100, 180 150 C170 180, 220 200, 250 220 C260 250, 240 280, 220 300 C200 350, 180 400, 190 450 C200 500, 220 550, 230 600 C240 650, 210 700, 180 720 C160 730, 120 700, 140 650 C150 600, 140 550, 130 500 C120 450, 100 400, 120 350 C130 300, 140 250, 120 200 C100 150, 90 120, 120 100 Z" fill="#e0e5ec" stroke="#b0b5bc" strokeWidth="2" strokeLinejoin="round"/>
            {/* Dots for the southern regions */}
            <circle cx="180" cy="650" r="5" fill="#ff6600" />
            <circle cx="210" cy="620" r="4" fill="#ff6600" />
            <circle cx="190" cy="600" r="4" fill="#ff6600" />
            <circle cx="150" cy="670" r="4" fill="#ff6600" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default ServiceArea;
