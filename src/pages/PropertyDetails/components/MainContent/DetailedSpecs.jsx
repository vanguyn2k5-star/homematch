import React from 'react';
import { Home, Maximize, Ruler, Square, Layers, BedDouble, Bath, Compass, FileText, Activity, Clock, ShieldCheck } from 'lucide-react';
import './DetailedSpecs.css';

const categoryMap = {
  'nha-pho': 'Nhà phố',
  'biet-thu': 'Biệt thự',
  'chung-cu': 'Chung cư',
  'shophouse': 'Shophouse',
  'dat-nen': 'Đất nền',
  'can-ho': 'Căn hộ',
};

const DetailedSpecs = ({ property }) => {
  const specs = [
    { icon: <Home size={20} />, label: 'Loại hình', value: categoryMap[property?.category] || property?.propertyType || 'Nhà phố', show: true, color: 'blue' },
    { icon: <Maximize size={20} />, label: 'Diện tích đất', value: `${property?.area}m²`, show: !!property?.area, color: 'emerald' },
    { icon: <Square size={20} />, label: 'Diện tích sử dụng', value: `${property?.usableArea || property?.area}m²`, show: !!property?.usableArea || !!property?.area, color: 'teal' },
    { icon: <Ruler size={20} />, label: 'Kích thước', value: `${property?.frontage || 5}m x ${property?.depth || 20}m`, show: !!property?.frontage, color: 'indigo' },
    { icon: <Layers size={20} />, label: 'Số tầng', value: `${property?.floors || 3} tầng`, show: !!property?.floors, color: 'purple' },
    { icon: <BedDouble size={20} />, label: 'Phòng ngủ', value: `${property?.beds} phòng`, show: !!property?.beds, color: 'amber' },
    { icon: <Bath size={20} />, label: 'Phòng tắm', value: `${property?.baths} phòng`, show: !!property?.baths, color: 'cyan' },
    { icon: <Compass size={20} />, label: 'Hướng nhà', value: property?.direction || 'Tây Bắc', show: !!property?.direction, color: 'orange' },
    { icon: <FileText size={20} />, label: 'Pháp lý', value: property?.legalStatus || 'Sổ hồng riêng', show: !!property?.legalStatus, color: 'green' },
    { icon: <Activity size={20} />, label: 'Tình trạng', value: property?.status || 'Đang mở bán', show: true, color: 'rose' },
    { icon: <Clock size={20} />, label: 'Thời gian đăng', value: property?.time || 'Gần đây', show: !!property?.time, color: 'slate' },
  ].filter(s => s.show);

  return (
    <div className="pd-block pd-specs-block">
      <h3 className="pd-block-title">
        Thông tin chi tiết
        <span className="pd-link-action">Xem tất cả thông số</span>
      </h3>
      
      <div className="pd-specs-grid">
        {specs.map((spec, index) => (
          <div key={index} className={`pd-spec-item pd-spec-${spec.color}`}>
            <div className={`pd-spec-icon pd-spec-icon-${spec.color}`}>{spec.icon}</div>
            <div className="pd-spec-content">
              <span className="pd-spec-label">{spec.label}</span>
              <span className="pd-spec-value">{spec.value}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DetailedSpecs;
