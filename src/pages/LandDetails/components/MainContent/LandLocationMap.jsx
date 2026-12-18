import React from 'react';
import { MapPin, ShoppingCart, GraduationCap, Train, ShoppingBag, Cross, Plane, Coffee, Dumbbell } from 'lucide-react';
import './LandLocationMap.css';

const LandLocationMap = ({ land }) => {
  const getIcon = (type) => {
    switch (type?.toLowerCase()) {
      case 'trường học': return <GraduationCap size={20} />;
      case 'bệnh viện': return <Cross size={20} />;
      case 'trung tâm thương mại': return <ShoppingBag size={20} />;
      case 'chợ / siêu thị': return <ShoppingCart size={20} />;
      case 'nhà hàng & cafe': return <Coffee size={20} />;
      case 'phòng gym': return <Dumbbell size={20} />;
      case 'sân bay': return <Plane size={20} />;
      default: return <MapPin size={20} />;
    }
  };

  const amenities = land?.nearbyPlaces?.map(p => ({
    icon: getIcon(p.type),
    title: p.name,
    dist: p.distance ? `${p.distance} m` : 'Gần đó',
    time: p.distance ? `(${Math.ceil(p.distance / 100)} phút)` : ''
  })) || [
    { icon: <ShoppingCart size={20} />, title: 'Chợ Bình Thọ', dist: '450 m', time: '(2 phút)' },
    { icon: <GraduationCap size={20} />, title: 'Trường THCS Bình Thọ', dist: '600 m', time: '(3 phút)' },
    { icon: <Train size={20} />, title: 'Ga Metro Thủ Đức', dist: '1.2 km', time: '(4 phút)' },
    { icon: <ShoppingBag size={20} />, title: 'Vincom Thủ Đức', dist: '1.5 km', time: '(5 phút)' },
    { icon: <Cross size={20} />, title: 'Bệnh viện Thủ Đức', dist: '1.8 km', time: '(6 phút)' },
  ];

  const mapAddress = land?.address?.fullAddress || land?.location || 'Bình Thọ, Thủ Đức';
  const encodedAddress = encodeURIComponent(mapAddress);

  return (
    <div className="ld-location-wrapper">
      <div className="ld-block ld-location-block" id="ld-map-section">
        <h3 className="ld-block-title">Vị trí & bản đồ</h3>
        <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '12px' }}>{mapAddress}</p>
        <div className="ld-map-img-wrapper" style={{ overflow: 'hidden', borderRadius: '12px', padding: 0 }}>
          <iframe 
            width="100%" 
            height="100%" 
            style={{ border: 0, minHeight: '350px' }} 
            loading="lazy" 
            allowFullScreen 
            referrerPolicy="no-referrer-when-downgrade" 
            src={`https://maps.google.com/maps?q=${encodedAddress}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
          ></iframe>
        </div>
      </div>

      <div className="ld-block ld-amenities-block">
        <h3 className="ld-block-title">
          Kết nối xung quanh
        </h3>
        <div className="ld-amenities-list">
          {amenities.map((item, index) => (
            <div key={index} className="ld-amenity-row">
              <div className="ld-amenity-left">
                <div className="ld-amenity-icon">{item.icon}</div>
                <span className="ld-amenity-title">{item.title}</span>
              </div>
              <div className="ld-amenity-right">
                <span className="ld-amenity-dist">{item.dist}</span>
                <span className="ld-amenity-time">{item.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LandLocationMap;
