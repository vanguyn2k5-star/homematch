import React from 'react';
import { Tag, Home, Maximize, Target, Ruler, Navigation, Compass, FileText, CheckSquare,  Clock, ShieldCheck } from 'lucide-react';
import './LandSpecs.css';

const LandSpecs = ({ land }) => {
  const specs = [
    { icon: <Tag size={20} />, label: 'Mã tin', value: `DAT-${String(land?.id || '001').toUpperCase()}` },
    { icon: <Home size={20} />, label: 'Loại đất', value: land?.category === 'residential' ? 'Đất ở đô thị' : (land?.category || 'Đất nền') },
    { icon: <Maximize size={20} />, label: 'Diện tích', value: `${land?.dimensions || ''} (${land?.area}m²)` },
    { icon: <Target size={20} />, label: 'Diện tích công nhận', value: `${land?.area}m²` },
    { icon: <Ruler size={20} />, label: 'Mặt tiền', value: land?.dimensions ? land.dimensions.split('x')[0].trim() + 'm' : 'N/A' },
    { icon: <Ruler size={20} style={{ transform: 'rotate(90deg)' }} />, label: 'Chiều dài', value: land?.dimensions ? land.dimensions.split('x')[1].trim() + 'm' : 'N/A' },
    { icon: <Navigation size={20} />, label: 'Đường trước đất', value: `${land?.roadWidth || 12}m` },
    { icon: <Compass size={20} />, label: 'Hướng đất', value: land?.direction || 'N/A' },
    { icon: <FileText size={20} />, label: 'Pháp lý', value: land?.legalStatus || 'Đang cập nhật' },
    { icon: <CheckSquare size={20} />, label: 'Quy hoạch', value: land?.planning?.status || 'Đang cập nhật' },
    { icon: <ShieldCheck size={20} />, label: 'Mục đích sử dụng', value: land?.planning?.landUse || 'Đang cập nhật' },
    { icon: <Clock size={20} />, label: 'Thời hạn sử dụng', value: 'Lâu dài' },
  ];

  return (
    <div className="ld-block">
      <h3 className="ld-block-title">
        Thông tin chi tiết
        <span className="ld-link-action">Xem chi tiết quy hoạch</span>
      </h3>
      
      <div className="ld-specs-grid">
        {specs.map((spec, index) => (
          <div key={index} className="ld-spec-item">
            <div className="ld-spec-icon">{spec.icon}</div>
            <div className="ld-spec-content">
              <span className="ld-spec-label">{spec.label}</span>
              <span className="ld-spec-value">{spec.value}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LandSpecs;
