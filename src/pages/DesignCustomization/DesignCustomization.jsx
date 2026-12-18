import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Edit, ZoomIn } from 'lucide-react';
import CustomizationHeader from './components/CustomizationHeader';
import ProcessSteps from './components/ProcessSteps';
import CustomizationLeftPanel from './components/CustomizationLeftPanel';
import CustomizationViewer from './components/CustomizationViewer';
import CustomizationBottomRow from './components/CustomizationBottomRow';
import CustomizationFooterBar from './components/CustomizationFooterBar';
import { CustomizationProvider, useCustomization } from './context/CustomizationContext';
import './DesignCustomization.css';

const DesignCustomizationContent = () => {
  const { design, config, priceBreakdown, formatPrice } = useCustomization();

  return (
    <div className="design-customization-page">
      <div className="container">
        {/* Breadcrumb */}
        <div className="dc-breadcrumb">
          <Link to="/">Trang chủ</Link>
          <ChevronRight size={14} color="#999" />
          <Link to="/thiet-ke">Thiết kế</Link>
          <ChevronRight size={14} color="#999" />
          <span className="dc-bc-current">Customize thiết kế</span>
        </div>

        <CustomizationHeader />
        <ProcessSteps />

        {/* === MAIN 2-COLUMN LAYOUT === */}
        <div className="dc-main-grid">
          {/* Left Column: Form */}
          <div className="dc-col-left">
            <CustomizationLeftPanel />
          </div>

          {/* Right Column: Viewer + Info Grid */}
          <div className="dc-col-right">
            <CustomizationViewer />

            {/* Sub-grid: Mặt bằng + Thông tin tổng quan */}
            <div className="dc-info-row">
              {/* Mặt bằng công năng */}
              <div className="dc-card dc-floorplan-card">
                <div className="dc-card-header">
                  <h4 className="dc-card-title">Mặt bằng công năng</h4>
                </div>
                <div className="dc-floorplan-grid">
                  {[...Array(config.floors)].map((_, idx) => {
                    // Try to get actual floorplan from design if available, else mock
                    const planImg = design?.floorPlans?.[idx]?.img || `/images/thiet-ke/floorplan/modern-024-${idx < 2 ? idx + 1 : 3}.jpg`;
                    return (
                      <div key={idx} className="dc-fp-item">
                        <img src={planImg} alt={`Tầng ${idx + 1}`} />
                        <span className="dc-fp-label">
                          Tầng {idx + 1} <span className="dc-fp-icon"><ZoomIn size={12} /></span>
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Thông tin tổng quan */}
              <div className="dc-card dc-specs-card">
                <h4 className="dc-card-title dc-specs-title">Thông tin tổng quan</h4>
                <table className="dc-specs-table">
                  <tbody>
                    <tr><td>Phong cách</td><td style={{textTransform: 'capitalize'}}>{config.style.replace('-', ' ')}</td></tr>
                    <tr><td className="dc-empty-td">Quy mô</td><td>{config.floors} tầng, {config.bedrooms} PN, {config.bathrooms} WC</td></tr>
                    <tr><td>Diện tích đất</td><td>{config.frontage}×{config.depth}m ({config.frontage * config.depth}m²)</td></tr>
                    <tr><td>Tổng diện tích sàn</td><td>{config.totalArea} m²</td></tr>
                    <tr><td>Hướng đất</td><td style={{textTransform: 'capitalize'}}>{config.direction.replace('-', ' ')}</td></tr>
                    <tr><td>Ngân sách dự kiến</td><td>{config.budget.replace('-', ' - ')} tỷ</td></tr>
                    <tr className="dc-price-row">
                      <td colSpan={2}>
                        <div className="dc-price-breakdown">
                          <div className="dc-pb-item">
                            <span>Phần thô & Hoàn thiện:</span>
                            <strong>{formatPrice(priceBreakdown.construction)}</strong>
                          </div>
                          <div className="dc-pb-item">
                            <span>Nội thất (ước tính):</span>
                            <strong>{formatPrice(priceBreakdown.interior)}</strong>
                          </div>
                          <div className="dc-pb-item dc-pb-total">
                            <span>Tổng chi phí ước tính:</span>
                            <strong>{formatPrice(priceBreakdown.total)}</strong>
                          </div>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* === BOTTOM 3-COLUMN ROW === */}
        <CustomizationBottomRow />
      </div>

      <CustomizationFooterBar />
    </div>
  );
};

const DesignCustomization = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <CustomizationProvider>
      <DesignCustomizationContent />
    </CustomizationProvider>
  );
};

export default DesignCustomization;
