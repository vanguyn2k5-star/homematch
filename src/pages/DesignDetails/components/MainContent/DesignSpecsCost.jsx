import React from 'react';
import { Info, Plus, FileText, Layout, Zap, Image as ImageIcon, Box, FileCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import './DesignSpecsCost.css';

const DesignSpecsCost = ({ design }) => {
  // Lấy specifications từ data hoặc tạo fallback từ fields
  const formattedDesignPrice = design?.price || (design?.priceVal ? new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(design.priceVal) : '12.000.000 ₫');
  
  const baseSpecs = design?.specifications && design.specifications.length > 0 
    ? design.specifications 
    : [
        ...(design?.frontage && design?.depth ? [{ label: 'Kích thước đất', value: `${design.frontage}x${design.depth}m` }] : []),
        ...(design?.area ? [{ label: 'Diện tích xây dựng', value: `${design.area}m²` }] : []),
        ...(design?.floors ? [{ label: 'Số tầng', value: `${design.floors} tầng` }] : []),
        ...(design?.bedrooms ? [{ label: 'Số phòng ngủ', value: `${design.bedrooms} phòng` }] : []),
        ...(design?.bathrooms ? [{ label: 'Số phòng tắm', value: `${design.bathrooms} phòng` }] : []),
        ...(design?.style ? [{ label: 'Phong cách', value: design.style }] : []),
      ];

  const specifications = [
    { label: 'Giá hồ sơ thiết kế', value: formattedDesignPrice },
    ...baseSpecs.filter(s => s.label !== 'Giá hồ sơ thiết kế')
  ];

  // Chi phí xây dựng từ data
  const rawCostMin = typeof design?.estimatedCost === 'object' ? design?.estimatedCost?.min : null;
  const rawCostMax = typeof design?.estimatedCost === 'object' ? design?.estimatedCost?.max : null;
  const areaCalc = (design?.area || 100) * (design?.floors || 3);
  const costMin = rawCostMin || Math.round(areaCalc * 6200000);
  const costMax = rawCostMax || Math.round(areaCalc * 7800000);

  const formatCost = (val) => {
    if (!val) return '—';
    if (val >= 1e9) return `${(val / 1e9).toFixed(1)} tỷ`;
    return `${(val / 1e6).toFixed(0)} triệu`;
  };

  return (
    <div className="dd-v2-specs-cost-grid">
      {/* 1. Thông số */}
      <div className="dd-v2-block">
        <h3 className="dd-v2-block-title">Thông số & Chi phí dự kiến</h3>
        <div className="dd-v2-specs-list">
          {specifications.map((spec, i) => (
            <div key={i} className="spec-row">
              <span className="spec-name">{spec.label}</span>
              <span className="spec-val">{spec.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Chi phí xây dựng */}
      <div className="dd-v2-block">
        <div className="dd-v2-block-header">
          <h3 className="dd-v2-block-title">Chi phí xây dựng dự kiến <Info size={14} color="#94A3B8" /></h3>
          <button className="btn-icon-only" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}><Plus size={16} /></button>
        </div>
        <div className="dd-v2-cost-value">
          {costMin && costMax ? `${formatCost(costMin)} - ${formatCost(costMax)}` : 'Liên hệ báo giá'}
        </div>
        <p className="dd-v2-cost-note">(Chi phí mang tính tham khảo)</p>

        <div className="dd-v2-cost-chart-area">
          <div className="dd-v2-pie-chart">
            <svg viewBox="0 0 36 36" className="circular-chart">
              <path className="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              <path className="circle" strokeDasharray="45, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" style={{stroke: '#3B82F6'}} />
              <path className="circle" strokeDasharray="40, 100" strokeDashoffset="-45" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" style={{stroke: '#D97706'}} />
              <path className="circle" strokeDasharray="10, 100" strokeDashoffset="-85" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" style={{stroke: '#10B981'}} />
              <path className="circle" strokeDasharray="3, 100" strokeDashoffset="-95" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" style={{stroke: '#F59E0B'}} />
              <path className="circle" strokeDasharray="2, 100" strokeDashoffset="-98" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" style={{stroke: '#CBD5E1'}} />
            </svg>
          </div>
          <div className="dd-v2-chart-legend">
            <div className="legend-item"><span className="dot" style={{backgroundColor: '#3B82F6'}}></span><span className="legend-name">Phần thô</span><span className="legend-val">760 - 950 triệu</span><span className="legend-pct">45%</span></div>
            <div className="legend-item"><span className="dot" style={{backgroundColor: '#D97706'}}></span><span className="legend-name">Hoàn thiện</span><span className="legend-val">850 - 1.050 tỷ</span><span className="legend-pct">40%</span></div>
            <div className="legend-item"><span className="dot" style={{backgroundColor: '#10B981'}}></span><span className="legend-name">Nội thất</span><span className="legend-val">130 - 180 triệu</span><span className="legend-pct">10%</span></div>
            <div className="legend-item"><span className="dot" style={{backgroundColor: '#F59E0B'}}></span><span className="legend-name">Sân vườn</span><span className="legend-val">40 - 70 triệu</span><span className="legend-pct">3%</span></div>
            <div className="legend-item"><span className="dot" style={{backgroundColor: '#CBD5E1'}}></span><span className="legend-name">Khác</span><span className="legend-val">20 - 30 triệu</span><span className="legend-pct">2%</span></div>
          </div>
        </div>

        <Link to="/du-doan/xay-nha" style={{ textDecoration: 'none' }}>
          <button className="btn-calc-detail" style={{ width: '100%' }}>Tính toán chi phí chi tiết <Plus size={14} /></button>
        </Link>
      </div>

      {/* 3. Hồ sơ thiết kế */}
      <div className="dd-v2-block">
        <h3 className="dd-v2-block-title">Hồ sơ thiết kế bao gồm</h3>
        <div className="dd-v2-docs-list">
          <div className="doc-item">
            <div className="doc-icon"><FileText size={18} color="#475569" /></div>
            <span className="doc-name">Bản vẽ kiến trúc</span>
            <span className="doc-count">24 bản vẽ</span>
          </div>
          <div className="doc-item">
            <div className="doc-icon"><Layout size={18} color="#475569" /></div>
            <span className="doc-name">Bản vẽ kết cấu</span>
            <span className="doc-count">18 bản vẽ</span>
          </div>
          <div className="doc-item">
            <div className="doc-icon"><Zap size={18} color="#475569" /></div>
            <span className="doc-name">Bản vẽ điện nước</span>
            <span className="doc-count">16 bản vẽ</span>
          </div>
          <div className="doc-item">
            <div className="doc-icon"><Box size={18} color="#475569" /></div>
            <span className="doc-name">Phối cảnh 3D ngoại thất</span>
            <span className="doc-count">12 ảnh</span>
          </div>
          <div className="doc-item">
            <div className="doc-icon"><ImageIcon size={18} color="#475569" /></div>
            <span className="doc-name">Phối cảnh 3D nội thất</span>
            <span className="doc-count">24 ảnh</span>
          </div>
          <div className="doc-item">
            <div className="doc-icon"><FileCheck size={18} color="#475569" /></div>
            <span className="doc-name">Dự toán chi tiết</span>
            <span className="doc-count">01 file</span>
          </div>
          <div className="doc-item">
            <div className="doc-icon"><FileText size={18} color="#475569" /></div>
            <span className="doc-name">Hướng dẫn thi công</span>
            <span className="doc-count">01 file</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DesignSpecsCost;
