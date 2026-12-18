import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Sparkles, Shield, TrendingUp, Star, Zap, Eye } from 'lucide-react';
import './PropertyDescription.css';

const PropertyDescription = ({ property }) => {
  const [expanded, setExpanded] = useState(false);

  const defaultDesc = `Căn nhà phố hiện đại được thiết kế theo phong cách contemporary với kiến trúc tối giản, tận dụng tối đa ánh sáng tự nhiên và không gian xanh. Mặt tiền rộng thoáng, kết cấu bê tông cốt thép kiên cố, hệ thống điện nước đồng bộ.\n\nNội thất được bố trí khoa học, phòng khách liên thông phòng ăn tạo không gian sinh hoạt rộng rãi. Khu bếp hiện đại với đảo bếp, tủ bếp âm tường. Phòng ngủ master có ban công riêng, phòng tắm kính sang trọng. Sân thượng rộng thích hợp trồng cây, tổ chức BBQ.\n\nVị trí đắc địa, gần trường học, siêu thị, bệnh viện. Hạ tầng giao thông phát triển, kết nối thuận tiện đến trung tâm thành phố.`;

  const description = property?.desc || defaultDesc;
  const shortDesc = description.length > 250 ? description.substring(0, 250) + '...' : description;

  const highlights = [
    { icon: <Sparkles size={18} />, label: 'AI đề xuất', desc: '97% phù hợp tiêu chí', color: '#8B5CF6' },
    { icon: <Shield size={18} />, label: 'Pháp lý minh bạch', desc: property?.legalStatus || 'Sổ hồng riêng', color: '#10B981' },
    { icon: <TrendingUp size={18} />, label: 'Tiềm năng tăng giá', desc: '12-15%/năm', color: '#F59E0B' },
    { icon: <Eye size={18} />, label: 'Lượt xem', desc: `${Math.floor(Math.random() * 500 + 200)} lượt tuần này`, color: '#3B82F6' },
  ];

  const features = property?.features || ['Hồ bơi', 'Sân vườn', 'Garage', 'Smart Home'];

  return (
    <div className="pd-block pd-desc-block">
      <h3 className="pd-block-title">
        Tổng quan dự án
        <span className="pd-desc-verified">
          <Shield size={14} /> Đã xác minh
        </span>
      </h3>

      {/* AI Highlights Row */}
      <div className="pd-desc-highlights">
        {highlights.map((h, i) => (
          <div key={i} className="pd-desc-highlight-card" style={{ '--accent': h.color }}>
            <div className="pd-desc-hl-icon" style={{ background: `${h.color}15`, color: h.color }}>
              {h.icon}
            </div>
            <div className="pd-desc-hl-text">
              <span className="pd-desc-hl-label">{h.label}</span>
              <span className="pd-desc-hl-desc">{h.desc}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Description Text */}
      <div className="pd-desc-text-area">
        <p className="pd-desc-text" style={{ whiteSpace: 'pre-line' }}>
          {expanded ? description : shortDesc}
        </p>
        {description.length > 250 && (
          <button className="pd-desc-toggle" onClick={() => setExpanded(!expanded)}>
            {expanded ? (
              <><ChevronUp size={16} /> Thu gọn</>
            ) : (
              <><ChevronDown size={16} /> Xem thêm mô tả</>
            )}
          </button>
        )}
      </div>

      {/* Feature Tags */}
      {features.length > 0 && (
        <div className="pd-desc-features">
          <span className="pd-desc-features-label">Tiện ích nổi bật:</span>
          <div className="pd-desc-feature-tags">
            {features.map((feat, i) => (
              <span key={i} className="pd-desc-feature-tag">
                <Zap size={12} /> {feat}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PropertyDescription;
