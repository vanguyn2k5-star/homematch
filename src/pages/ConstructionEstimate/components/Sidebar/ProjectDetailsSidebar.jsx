import React from 'react';
import './ProjectDetailsSidebar.css';

const ProjectDetailsSidebar = ({ params, result, onEdit }) => {
  const formatProjectType = (type) => {
    const map = { townhouse: 'Nhà phố', villa: 'Biệt thự', level4: 'Nhà cấp 4' };
    return map[type] || 'Nhà phố';
  };

  const formatStyle = (style) => {
    const map = { modern: 'Hiện đại', neoclassic: 'Tân cổ điển', classic: 'Cổ điển', minimalist: 'Tối giản' };
    return map[style] || 'Hiện đại';
  };

  const details = [
    { label: 'Loại công trình', val: formatProjectType(params?.projectType) },
    { label: 'Diện tích đất', val: `${params?.width} x ${params?.depth}m (${result?.buildArea}m²)` },
    { label: 'Diện tích xây dựng', val: `${result?.totalFloorArea}m²` },
    { label: 'Số tầng', val: `${params?.floors} tầng` },
    { label: 'Số phòng ngủ', val: 'Tùy chọn' },
    { label: 'Phong cách', val: formatStyle(params?.style) },
    { label: 'Địa điểm xây dựng', val: 'TP. Thủ Đức, TP. HCM' },
    { label: 'Thời gian dự kiến', val: 'Quý 4/2025' }
  ];

  return (
    <div className="dc-sidebar-block" style={{ padding: '24px' }}>
      <div className="ce-pds-header">
        <h3 className="ce-block-title" style={{ margin: 0, paddingBottom: 0, borderBottom: 'none' }}>Thông tin dự án</h3>
        <button className="ce-pds-change" onClick={onEdit}>Chỉnh sửa</button>
      </div>

      <div className="ce-pds-list">
        {details.map((item, idx) => (
          <div key={idx} className="ce-pds-item">
            <span className="ce-pds-label">{item.label}</span>
            <span className="ce-pds-val">{item.val}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectDetailsSidebar;
