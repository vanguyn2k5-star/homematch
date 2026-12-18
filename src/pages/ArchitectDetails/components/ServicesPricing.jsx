import React from 'react';
import './ServicesPricing.css';

const ServicesPricing = () => {
  const services = [
    {
      id: 1,
      title: 'Thiết kế kiến trúc nhà phố',
      desc: 'Hồ sơ thiết kế kiến trúc đầy đủ',
      price: 'Từ 120.000đ/m²',
      icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
    },
    {
      id: 2,
      title: 'Thiết kế biệt thự',
      desc: 'Hồ sơ thiết kế kiến trúc đầy đủ',
      price: 'Từ 150.000đ/m²',
      icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21v-8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v8"></path><path d="M12 3v8"></path><path d="M8 7l4-4 4 4"></path></svg>
    },
    {
      id: 3,
      title: 'Thiết kế nội thất',
      desc: 'Hồ sơ thiết kế nội thất chi tiết',
      price: 'Từ 180.000đ/m²',
      icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line><line x1="20" y1="9" x2="23" y2="9"></line><line x1="20" y1="14" x2="23" y2="14"></line><line x1="1" y1="9" x2="4" y2="9"></line><line x1="1" y1="14" x2="4" y2="14"></line></svg>
    },
    {
      id: 4,
      title: 'Thiết kế trọn gói',
      desc: 'Kiến trúc + Nội thất + Giám sát',
      price: 'Liên hệ',
      isHighlight: true,
      icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
    },
    {
      id: 5,
      title: 'Tư vấn phong thủy',
      desc: 'Tư vấn bố trí mặt bằng, hướng nhà',
      price: 'Từ 5.000.000đ',
      icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
    }
  ];

  return (
    <div className="architect-section services-pricing-section">
      <div className="architect-section-title">
        Dịch vụ & Bảng giá
        <span className="view-all">Xem tất cả <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg></span>
      </div>
      
      <div className="services-list">
        {services.map((service) => (
          <div key={service.id} className="service-item">
            <div className="service-icon-wrapper">
              {service.icon}
            </div>
            <div className="service-info">
              <h4 className="service-title">{service.title}</h4>
              <p className="service-desc">{service.desc}</p>
            </div>
            <div className={`service-price ${service.isHighlight ? 'highlight' : ''}`}>
              {service.price}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServicesPricing;
