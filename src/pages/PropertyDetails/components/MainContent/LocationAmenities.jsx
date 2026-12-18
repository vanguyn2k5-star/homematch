import React, { useState } from 'react';
import { MapPin, GraduationCap, ShoppingCart, Cross, TreePine, ShoppingBag, Bus, Plane, Dumbbell, Coffee } from 'lucide-react';
import './LocationAmenities.css';

const LocationAmenities = ({ property }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const amenities = [
    { icon: <GraduationCap size={20} />, title: 'Trường học', time: '2 - 5 phút' },
    { icon: <ShoppingCart size={20} />, title: 'Siêu thị', time: '3 - 7 phút' },
    { icon: <Cross size={20} />, title: 'Bệnh viện', time: '5 - 10 phút' },
    { icon: <TreePine size={20} />, title: 'Công viên', time: '3 - 5 phút' },
    { icon: <ShoppingBag size={20} />, title: 'Trung tâm TM', time: '7 - 10 phút' },
    { icon: <Bus size={20} />, title: 'Bến xe', time: '10 - 15 phút' },
    // Extra amenities when expanded
    { icon: <Plane size={20} />, title: 'Sân bay', time: '20 - 30 phút' },
    { icon: <Dumbbell size={20} />, title: 'Phòng Gym', time: '5 - 8 phút' },
    { icon: <Coffee size={20} />, title: 'Nhà hàng & Cafe', time: '2 - 5 phút' }
  ];

  const displayedAmenities = isExpanded ? amenities : amenities.slice(0, 6);

  const mapAddress = property?.location || property?.address?.fullAddress || 'Đường số 12, P. Hiệp Bình Chánh, TP. Thủ Đức, TP. Hồ Chí Minh';
  const encodedAddress = encodeURIComponent(mapAddress);

  return (
    <div className="pd-location-wrapper">
      <div className="pd-block pd-location-block">
        <h3 className="pd-block-title">Vị trí & bản đồ</h3>
        <p className="pd-location-address">
          {mapAddress}
        </p>
        <div className="pd-map-img-wrapper" style={{ overflow: 'hidden', borderRadius: '12px' }}>
          <iframe 
            width="100%" 
            height="100%" 
            style={{ border: 0, minHeight: '300px' }} 
            loading="lazy" 
            allowFullScreen 
            referrerPolicy="no-referrer-when-downgrade" 
            src={`https://maps.google.com/maps?q=${encodedAddress}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
          ></iframe>
        </div>
      </div>

      <div className="pd-block pd-amenities-block">
        <h3 className="pd-block-title">
          Tiện ích xung quanh
          <span className="pd-link-action" onClick={() => setIsExpanded(!isExpanded)} style={{ cursor: 'pointer' }}>
            {isExpanded ? 'Thu gọn' : 'Xem thêm'}
          </span>
        </h3>
        <div className="pd-amenities-grid">
          {displayedAmenities.map((item, index) => (
            <div key={index} className="pd-amenity-item">
              <div className="pd-amenity-icon">{item.icon}</div>
              <div className="pd-amenity-info">
                <span className="pd-amenity-title">{item.title}</span>
                <span className="pd-amenity-time">{item.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LocationAmenities;
