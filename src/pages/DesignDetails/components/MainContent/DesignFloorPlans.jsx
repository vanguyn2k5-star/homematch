import React, { useState } from 'react';
import { Layers, ZoomIn, Maximize2 } from 'lucide-react';
import './DesignFloorPlans.css';

const DesignFloorPlans = ({ design }) => {
  const floorPlans = design?.floorPlans || [];
  const [zoomedPlan, setZoomedPlan] = useState(null);

  if (floorPlans.length === 0) {
    return (
      <div className="dd-v2-floor-plans">
        <div className="dd-v2-section-header">
          <h2 className="dd-v2-section-title">Mặt bằng công năng</h2>
        </div>
        <p style={{ color: '#64748B', textAlign: 'center', padding: '24px' }}>Chưa có dữ liệu mặt bằng cho thiết kế này.</p>
      </div>
    );
  }

  return (
    <>
      <div className="dd-v2-floor-plans">
        <div className="dd-v2-section-header">
          <h2 className="dd-v2-section-title">Mặt bằng công năng</h2>
        </div>

        <div className="dd-v2-plans-grid">
          {floorPlans.map((plan, index) => (
            <div key={plan.id || index} className="dd-v2-plan-card" onClick={() => setZoomedPlan(plan)} style={{ cursor: 'pointer' }}>
              <div className="dd-v2-plan-img-wrap">
                <img src={plan.img} alt={plan.title} />
                <div className="dd-v2-plan-zoom-icon">
                  <ZoomIn size={18} color="#fff" />
                </div>
              </div>
              <div className="dd-v2-plan-info">
                <h4>{plan.title}</h4>
                <p>Diện tích: {plan.area}</p>
              </div>
            </div>
          ))}

          <div className="dd-v2-plan-card dd-v2-plan-view-all">
            <div className="dd-v2-view-all-content">
              <div className="dd-v2-icon-box">
                <Layers size={24} color="#3B82F6" />
              </div>
              <h4>Xem tất cả mặt bằng</h4>
              <p>{floorPlans.length} bản vẽ</p>
            </div>
          </div>
        </div>
      </div>

      {/* Zoom Modal */}
      {zoomedPlan && (
        <div className="dd-lightbox-overlay" onClick={() => setZoomedPlan(null)}>
          <div className="dd-lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="dd-lightbox-close" onClick={() => setZoomedPlan(null)} style={{ position: 'absolute', top: -40, right: 0, background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}>
              <Maximize2 size={20} />
            </button>
            <img src={zoomedPlan.img} alt={zoomedPlan.title} className="dd-lightbox-img" />
            <div className="dd-lightbox-counter" style={{ color: '#CBD5E1', fontSize: 14, marginTop: 8, textAlign: 'center' }}>
              {zoomedPlan.title} — {zoomedPlan.area}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default DesignFloorPlans;
