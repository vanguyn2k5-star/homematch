import React, { useState } from 'react';
import { Search, X } from 'lucide-react';
import './PropertyFloorPlans.css';

const PropertyFloorPlans = ({ property }) => {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const plans = property?.floorPlans || [];

  if (!plans.length) return null;

  return (
    <div className="pd-block">
      <h3 className="pd-block-title">
        Mặt bằng công năng
        <span className="pd-link-action">Xem chi tiết</span>
      </h3>

      <div className="pd-floorplans-grid">
        {plans.map((plan, index) => (
          <div key={index} className="pd-fp-card">
            <div className="pd-fp-img-wrapper">
              <img src={plan.img} alt={plan.title} className="pd-fp-img" />
              <button className="pd-fp-zoom-btn" onClick={() => setSelectedPlan(plan)}>
                <Search size={16} />
              </button>
            </div>
            <div className="pd-fp-info">
              <h4 className="pd-fp-title">{plan.title}</h4>
              <p className="pd-fp-desc">{plan.desc || plan.area || 'Đang cập nhật'}</p>
            </div>
          </div>
        ))}
      </div>

      {selectedPlan && (
        <div 
          style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.85)', zIndex: 100000, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}
          onClick={() => setSelectedPlan(null)}
        >
          <button 
            style={{ position: 'absolute', top: '20px', right: '30px', background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}
            onClick={() => setSelectedPlan(null)}
          >
            <X size={32} />
          </button>
          <img src={selectedPlan.img} alt={selectedPlan.title} style={{ maxWidth: '90%', maxHeight: '80vh', objectFit: 'contain' }} />
          <div style={{ color: 'white', marginTop: '20px', textAlign: 'center' }}>
            <h3 style={{ fontSize: '20px', margin: '0 0 8px 0' }}>{selectedPlan.title}</h3>
            <p style={{ fontSize: '14px', opacity: 0.8, margin: 0 }}>{selectedPlan.desc || selectedPlan.area || 'Đang cập nhật'}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default PropertyFloorPlans;
