import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useAIAdvisor } from '../context/AIAdvisorContext';

const CostEstimateWidget = () => {
  const navigate = useNavigate();
  const { profile, activeProposal } = useAIAdvisor();

  // Dùng chi phí chi tiết từ activeProposal nếu có
  const propCost = activeProposal?.costEstimate;
  const area = propCost?.buildArea || profile.area || 100;
  const floors = profile.floors || 2;
  const totalArea = propCost?.totalConstructionArea || (area * floors);
  const roughCostPerM2 = propCost?.unitPrice?.avg || 6800000;
  const shellCostPerM2 = 4200000;
  const totalCost = propCost?.estimated?.avg || (totalArea * roughCostPerM2);

  const formatMoney = (val) => {
    if (val >= 1e9) return `${(val / 1e9).toFixed(1)} tỷ`;
    return `${(val / 1e6).toFixed(0)} triệu`;
  };

  return (
    <div className="cost-estimate-widget">
      <div className="cost-widget-header">
        <h4 className="cost-widget-title">Dự toán chi phí xây dựng</h4>
        <a
          href="/du-toan-xay-nha"
          className="sidebar-view-all"
          style={{ display: 'flex', alignItems: 'center', gap: 4, textDecoration: 'none' }}
          onClick={(e) => { e.preventDefault(); navigate('/du-toan-xay-nha'); }}
        >
          Xem chi tiết <ArrowRight size={12} />
        </a>
      </div>

      <div className="cost-row">
        <span className="cost-label">Tổng diện tích xây dựng (ước tính)</span>
        <span className="cost-value">{totalArea} m²</span>
      </div>
      <div className="cost-row">
        <span className="cost-label">Chi phí xây dựng phần thô</span>
        <span className="cost-value">{(shellCostPerM2 / 1e6).toFixed(1)} triệu/m²</span>
      </div>
      <div className="cost-row" style={{ borderBottom: 'none' }}>
        <span className="cost-label">Chi phí xây dựng trọn gói</span>
        <span className="cost-value">{(roughCostPerM2 / 1e6).toFixed(1)} triệu/m²</span>
      </div>

      <div className="cost-total">
        <div className="cost-total-label">Tổng chi phí ước tính</div>
        <div className="cost-total-value">{formatMoney(totalCost)}</div>
        <div className="cost-total-note">(Ước tính sơ bộ)</div>
      </div>
    </div>
  );
};

export default CostEstimateWidget;
