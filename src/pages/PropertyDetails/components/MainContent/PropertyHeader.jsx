import React from 'react';
import { MapPin, Maximize, Layers, BedDouble, Bath, Car, BadgeCheck, Clock, Eye, Share2, TrendingUp } from 'lucide-react';
import './PropertyHeader.css';

const categoryMap = {
  'nha-pho': 'Nhà phố',
  'biet-thu': 'Biệt thự',
  'chung-cu': 'Chung cư',
  'shophouse': 'Shophouse',
  'dat-nen': 'Đất nền',
  'can-ho': 'Căn hộ',
};

const PropertyHeader = ({ property }) => {
  const categoryLabel = categoryMap[property?.category] || property?.propertyType || 'Nhà bán';
  const pricePerSqm = property?.priceVal && property?.area 
    ? Math.round(property.priceVal / property.area / 1000000) 
    : null;

  return (
    <div className="pd-header">
      {/* Status Tags Row */}
      <div className="pd-header-tags-row">
        <span className="pd-header-type-badge">{categoryLabel}</span>
        <span className="pd-header-status-badge">
          <span className="pd-status-dot"></span>
          Đang mở bán
        </span>
        {property?.direction && (
          <span className="pd-header-direction-badge">🧭 Hướng {property.direction}</span>
        )}
      </div>

      {/* Title Row */}
      <div className="pd-header-title-row">
        <h1 className="pd-title">{property.title}</h1>
        <BadgeCheck className="pd-verified-icon" size={24} color="#3B82F6" />
      </div>

      {/* Location */}
      <div className="pd-location">
        <MapPin size={16} />
        <span>{property?.location || property?.address?.fullAddress || 'Đang cập nhật'}</span>
      </div>

      {/* Quick Specs */}
      <div className="pd-quick-specs">
        {property?.area && (
          <div className="pd-quick-spec-item">
            <div className="pd-spec-icon-circle blue"><Maximize size={14} /></div>
            <span>{property.area} m²</span>
          </div>
        )}
        {property?.floors && (
          <div className="pd-quick-spec-item">
            <div className="pd-spec-icon-circle purple"><Layers size={14} /></div>
            <span>{property.floors} tầng</span>
          </div>
        )}
        {property?.beds && (
          <div className="pd-quick-spec-item">
            <div className="pd-spec-icon-circle green"><BedDouble size={14} /></div>
            <span>{property.beds} PN</span>
          </div>
        )}
        {property?.baths && (
          <div className="pd-quick-spec-item">
            <div className="pd-spec-icon-circle teal"><Bath size={14} /></div>
            <span>{property.baths} WC</span>
          </div>
        )}
        {property?.garages && (
          <div className="pd-quick-spec-item">
            <div className="pd-spec-icon-circle amber"><Car size={14} /></div>
            <span>{property.garages} gara</span>
          </div>
        )}
      </div>

      {/* Price & Stats Bar */}
      <div className="pd-header-price-bar">
        <div className="pd-header-price-main">
          <span className="pd-header-price-label">Giá bán:</span>
          <span className="pd-header-price-value">{property?.price || 'Liên hệ'}</span>
          {pricePerSqm && (
            <span className="pd-header-price-sqm">
              <TrendingUp size={12} /> ~ {pricePerSqm} triệu/m²
            </span>
          )}
        </div>
        <div className="pd-header-social-stats">
          <span className="pd-header-stat">
            <Eye size={14} /> {Math.floor(Math.random() * 300 + 150)} lượt xem
          </span>
          <span className="pd-header-stat">
            <Clock size={14} /> Đăng {property?.time || '2 ngày trước'}
          </span>
        </div>
      </div>

      {property?.tags && property.tags.length > 0 && (
        <div className="pd-tags">
          {property.tags.map((tag, idx) => (
            <span key={idx} className="pd-tag">{tag}</span>
          ))}
        </div>
      )}
    </div>
  );
};

export default PropertyHeader;
