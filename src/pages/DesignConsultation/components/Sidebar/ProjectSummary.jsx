import React from 'react';
import { Edit3, Home, Maximize, Layers, Bed, Bath, Compass, PiggyBank, AlarmClock, MapPin } from 'lucide-react';
import './ProjectSummary.css';

const ProjectSummary = ({ contextData }) => {
  if (!contextData) return null;
  const { property, land, design, configuration, type } = contextData;

  // Nếu không có context nào (vd đi từ menu chính không qua sản phẩm cụ thể), có thể không hiển thị block này
  if (!property && !land && !design) return null;

  let title = '';
  let image = '';
  let items = [];

  const formatPrice = (price) => {
    if (!price) return 'Đang cập nhật';
    if (price >= 1000000000) return `${(price / 1000000000).toFixed(1)} tỷ`;
    return `${(price / 1000000).toFixed(0)} triệu`;
  };

  if (type === 'property' && property) {
    title = property.title;
    image = property.image || property.images?.[0];
    items = [
      { icon: <Home size={16} />, label: 'Loại hình', value: property.category === 'nha-pho' ? 'Nhà phố' : 'Biệt thự / Khác' },
      { icon: <Maximize size={16} />, label: 'Diện tích', value: `${property.area} m²` },
      { icon: <Bed size={16} />, label: 'Phòng ngủ', value: `${property.bedrooms} phòng` },
      { icon: <Bath size={16} />, label: 'Phòng tắm', value: `${property.bathrooms} phòng` },
      { icon: <Compass size={16} />, label: 'Hướng', value: property.direction || 'Đang cập nhật' },
      { icon: <MapPin size={16} />, label: 'Vị trí', value: property.location },
      { icon: <PiggyBank size={16} />, label: 'Giá dự kiến', value: formatPrice(property.price) },
    ];
  } else if (type === 'buy-land' && land) {
    title = land.title;
    image = land.images?.[0];
    items = [
      { icon: <Maximize size={16} />, label: 'Diện tích', value: `${land.area} m²` },
      { icon: <MapPin size={16} />, label: 'Vị trí', value: land.location },
      { icon: <PiggyBank size={16} />, label: 'Giá dự kiến', value: formatPrice(land.price) },
    ];
  } else if ((type === 'design' || type === 'customize-design') && design) {
    title = design.title;
    image = design.images?.[0];
    items = [
      { icon: <Home size={16} />, label: 'Loại công trình', value: design.type === 'nha-pho' ? 'Nhà phố' : 'Khác' },
      { icon: <Maximize size={16} />, label: 'Diện tích đất', value: `${design.area} m²` },
      { icon: <Layers size={16} />, label: 'Số tầng', value: `${design.floors} tầng` },
      { icon: <Bed size={16} />, label: 'Số phòng ngủ', value: `${design.bedrooms} phòng` },
      { icon: <Compass size={16} />, label: 'Phong cách', value: design.style },
      { icon: <PiggyBank size={16} />, label: 'Chi phí xây dựng', value: design.estimatedCost ? (typeof design.estimatedCost === 'object' ? `${formatPrice(design.estimatedCost.min)} - ${formatPrice(design.estimatedCost.max)}` : formatPrice(design.estimatedCost)) : 'Đang cập nhật' },
    ];

    if (type === 'customize-design' && configuration) {
      items.push({ icon: <Edit3 size={16} />, label: 'Tùy chỉnh', value: 'Đã có cấu hình tùy chỉnh' });
    }
  }

  return (
    <div className="dc-sidebar-block">
      <div className="dc-sidebar-header">
        <h3>Tóm tắt yêu cầu</h3>
        <button className="dc-btn-edit" onClick={(e) => { e.preventDefault(); window.history.back(); }}>
          <Edit3 size={14} /> Thay đổi
        </button>
      </div>

      {image && (
        <div className="dc-summary-img">
          <img src={image} alt={title} />
        </div>
      )}

      <h4 className="dc-summary-title">{title}</h4>

      <div className="dc-summary-list">
        {items.map((item, index) => (
          <div key={index} className="dc-summary-item">
            <div className="dc-si-label">{item.icon} {item.label}</div>
            <div className="dc-si-val">{item.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectSummary;
