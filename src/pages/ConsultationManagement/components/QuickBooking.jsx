import React from 'react';
import { PlusCircle, Home, Layout, Compass, PenTool, Calculator, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './QuickBooking.css';

const quickOptions = [
  { icon: Home, label: 'Tư vấn thiết kế nhà ở', type: 'residential_design' },
  { icon: Layout, label: 'Tư vấn thiết kế nội thất', type: 'interior_design' },
  { icon: Compass, label: 'Tư vấn phong thủy', type: 'feng_shui' },
  { icon: PenTool, label: 'Tư vấn phong cách thiết kế', type: 'design_style' },
  { icon: Calculator, label: 'Tư vấn chi phí & dự toán', type: 'cost_estimate' }
];

const QuickBooking = () => {
  const navigate = useNavigate();
  return (
    <div className="cm-qb">
      <button className="cm-qb-main-btn" onClick={() => navigate('/yeu-cau-tu-van')}>
        <PlusCircle size={18} /> Đặt lịch tư vấn mới
      </button>

      <div className="cm-card cm-qb-card">
        <h3 className="cm-card-title">Lịch hẹn nhanh</h3>
        
        <div className="cm-qb-list">
          {quickOptions.map((opt, idx) => (
            <div key={idx} className="cm-qb-item" onClick={() => navigate(`/yeu-cau-tu-van?type=${opt.type}`)} style={{ cursor: 'pointer' }}>
              <div className="cm-qb-icon-wrap">
                <opt.icon size={14} className="text-blue" />
              </div>
              <span className="cm-qb-label">{opt.label}</span>
            </div>
          ))}
        </div>
        
        <button onClick={() => navigate('/yeu-cau-tu-van')} className="cm-qb-view-all" style={{ border: 'none', background: 'transparent', width: '100%' }}>
          Xem tất cả <ArrowRight size={12} />
        </button>
      </div>
    </div>
  );
};

export default QuickBooking;
