import React from 'react';
import { MapPin, Edit3, Image as ImageIcon } from 'lucide-react';
import './ProjectOverview.css';

const ProjectOverview = ({ params, result, onEdit }) => {
  const formatProjectType = (type) => {
    const map = { townhouse: 'Nhà phố', villa: 'Biệt thự', level4: 'Nhà cấp 4' };
    return map[type] || 'Nhà phố';
  };

  const formatStyle = (style) => {
    const map = { modern: 'Hiện đại', neoclassic: 'Tân cổ điển', classic: 'Cổ điển', minimalist: 'Tối giản' };
    return map[style] || 'Hiện đại';
  };

  return (
    <div className="ce-overview">
      <div className="ceo-left">
        <div className="ceo-img">
          <img src="/images/thiet-ke/preview/modern-024-1.jpg" alt={formatProjectType(params?.projectType)} />
          <div className="ceo-img-badge">
            <ImageIcon size={12} />
          </div>
        </div>
        
        <div className="ceo-info">
          <h3>{formatProjectType(params?.projectType)} {formatStyle(params?.style)}</h3>
          <div className="ceo-loc">
            <MapPin size={14} /> TP. Thủ Đức, TP. Hồ Chí Minh
          </div>
        </div>
      </div>
      
      <div className="ceo-stats">
        <div className="ceo-stat-item">
          <span className="ceo-stat-label">Diện tích đất</span>
          <span className="ceo-stat-val">{params?.width} x {params?.depth}m ({result?.buildArea}m²)</span>
        </div>
        <div className="ceo-stat-item">
          <span className="ceo-stat-label">Diện tích xây dựng</span>
          <span className="ceo-stat-val">{result?.totalFloorArea}m²</span>
        </div>
        <div className="ceo-stat-item">
          <span className="ceo-stat-label">Số tầng</span>
          <span className="ceo-stat-val">{params?.floors} tầng</span>
        </div>
        <div className="ceo-stat-item">
          <span className="ceo-stat-label">Phong cách</span>
          <span className="ceo-stat-val">{formatStyle(params?.style)}</span>
        </div>
      </div>
      
      <div className="ceo-action">
        <button className="ceo-btn-edit" onClick={onEdit}>
          <Edit3 size={16} /> Chỉnh sửa thông tin
        </button>
      </div>
    </div>
  );
};

export default ProjectOverview;
