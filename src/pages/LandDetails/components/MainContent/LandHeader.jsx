import React from 'react';
import { MapPin, Maximize, Navigation, Compass, FileCheck, BadgeCheck } from 'lucide-react';
import './LandHeader.css';

const LandHeader = ({ land }) => {
  return (
    <div className="ld-header">
      <div className="ld-header-title-row">
        <h1 className="ld-title">{land.title}</h1>
        <BadgeCheck className="ld-verified-icon" size={24} color="#3B82F6" />
      </div>

      <div className="ld-location">
        <MapPin size={16} />
        <span>{land.address?.fullAddress || land.location || 'Đường số 12, Phường Bình Thọ, TP. Thủ Đức, TP. Hồ Chí Minh'}</span>
      </div>

      <div className="ld-quick-specs">
        <div className="ld-quick-spec-item">
          <Maximize size={16} />
          <span>{land.dimensions || '5x20m'} ({land.area || '100'}m²)</span>
        </div>
        <div className="ld-quick-spec-item">
          <Navigation size={16} />
          <span>Đường {land.roadWidth || '12'}m</span>
        </div>
        <div className="ld-quick-spec-item">
          <Compass size={16} />
          <span>Hướng {land.direction || 'Tây Bắc'}</span>
        </div>
        <div className="ld-quick-spec-item">
          <FileCheck size={16} />
          <span>{land.legalStatus || 'Thổ cư 100%'}</span>
        </div>
      </div>

      <div className="ld-tags">
        {land.tags?.map((tag, index) => (
          <span key={index} className="ld-tag">{tag}</span>
        )) || (
          <>
            <span className="ld-tag">Khu dân cư hiện hữu</span>
            <span className="ld-tag">Gần chợ, trường học</span>
            <span className="ld-tag">Sổ hồng riêng</span>
            <span className="ld-tag">Xây dựng tự do</span>
          </>
        )}
      </div>
    </div>
  );
};

export default LandHeader;
