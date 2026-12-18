import React, { useState } from 'react';
import { Box, Home, Layers, Clock, BadgeDollarSign, ChevronDown, ArrowRight, Ruler, Compass } from 'lucide-react';
import './ServicesSection.css';

const serviceIcons = {
  'Thiết kế kiến trúc': <Home size={20} className="text-blue" />,
  'Thiết kế nội thất': <Ruler size={20} className="text-blue" />,
  'Thiết kế trọn gói': <Layers size={20} className="text-blue" />,
  'Tư vấn phong thủy': <Compass size={20} className="text-blue" />,
};

const ServicesSection = ({ architect }) => {
  const [selectedService, setSelectedService] = useState(null);

  if (!architect || !architect.services || architect.services.length === 0) return null;

  const handleSelect = (serviceId) => {
    setSelectedService(prev => prev === serviceId ? null : serviceId);
  };

  const handleBookService = (svc) => {
    // Save selected service to localStorage
    const bookingData = {
      architectId: architect.id,
      architectName: architect.name,
      serviceId: svc.serviceId,
      serviceName: svc.name,
      servicePrice: svc.price,
      serviceDuration: svc.duration
    };
    localStorage.setItem('pending_service_booking', JSON.stringify(bookingData));

    // Scroll to the schedule section
    const scheduleEl = document.getElementById('schedule-section');
    if (scheduleEl) {
      scheduleEl.scrollIntoView({ behavior: 'smooth' });
      // Flash highlight effect
      scheduleEl.style.boxShadow = '0 0 0 3px rgba(59,130,246,0.4)';
      scheduleEl.style.transition = 'box-shadow 0.3s';
      const cleanup = () => {
        scheduleEl.style.boxShadow = '';
        scheduleEl.removeEventListener('transitionend', cleanup);
      };
      // Remove highlight after a short moment
      const timer = requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          scheduleEl.addEventListener('transitionend', cleanup);
          scheduleEl.style.boxShadow = '';
        });
      });
    }
  };

  const formatPrice = (price) => {
    if (!price) return 'Liên hệ';
    return price.toLocaleString('vi-VN') + 'đ/m²';
  };

  return (
    <div className="ad-card">
      <div className="ad-card-header">
        <h3 className="ad-card-title">Dịch vụ của tôi</h3>
      </div>
      
      <div className="services-grid">
        {architect.services.map((svc, idx) => {
          const isSelected = selectedService === svc.serviceId;
          const icon = serviceIcons[svc.name] || <Box size={20} className="text-blue" />;

          return (
            <div 
              key={svc.serviceId || idx} 
              className={`service-card ${isSelected ? 'selected' : ''}`}
              onClick={() => handleSelect(svc.serviceId)}
            >
              <div className="service-icon-wrap">
                {icon}
              </div>
              <h4 className="service-title">{svc.name}</h4>
              <p className="service-desc">{svc.description}</p>
              
              <div className={`service-details ${isSelected ? 'expanded' : ''}`}>
                <div className="service-detail-row">
                  <BadgeDollarSign size={14} />
                  <span>Giá: <strong>{formatPrice(svc.price)}</strong></span>
                </div>
                <div className="service-detail-row">
                  <Clock size={14} />
                  <span>Thời gian: <strong>{svc.duration || 'Liên hệ'}</strong></span>
                </div>
                
                <button 
                  className="service-book-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleBookService(svc);
                  }}
                >
                  Đặt lịch dịch vụ này <ArrowRight size={12} />
                </button>
              </div>

              <div className={`service-expand-indicator ${isSelected ? 'rotated' : ''}`}>
                <ChevronDown size={14} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ServicesSection;
