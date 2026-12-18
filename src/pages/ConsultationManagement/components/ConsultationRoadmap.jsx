import React from 'react';
import { CheckCircle2, Circle, Clock, XCircle } from 'lucide-react';
import { useConsultations } from '../../../context/ConsultationsContext';
import './ConsultationRoadmap.css';

const ConsultationRoadmap = () => {
  const { consultations, selectedConsultationId } = useConsultations();
  const cons = consultations.find(c => c.id === selectedConsultationId);
  const getSteps = () => {
    if (!cons) return [];
    if (cons.status === 'cancelled') {
      return [
        { label: 'Đặt lịch', status: 'completed' },
        { label: 'Đã hủy', status: 'error' }
      ];
    }
    
    // Base steps
    const base = [
      { label: 'Đặt lịch', status: 'pending' },
      { label: 'Xác nhận', status: 'pending' },
      { label: 'Tư vấn', status: 'pending' },
      { label: 'Nhận đề xuất', status: 'pending' },
      { label: 'Quyết định', status: 'pending' }
    ];

    if (cons.status === 'pending') {
      base[0].status = 'completed';
      base[1].status = 'current';
    } else if (cons.status === 'confirmed') {
      base[0].status = 'completed';
      base[1].status = 'completed';
      base[2].status = 'current';
    } else if (cons.status === 'completed') {
      base[0].status = 'completed';
      base[1].status = 'completed';
      base[2].status = 'completed';
      base[3].status = 'current';
    }
    return base;
  };

  const steps = getSteps();

  if (!cons) {
    return (
      <div className="cm-card cm-roadmap-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p style={{ color: '#64748B' }}>Chọn một cuộc hẹn để xem lộ trình.</p>
      </div>
    );
  }

  return (
    <div className="cm-card cm-roadmap-card">
      <h3 className="cm-card-title">Lộ trình tư vấn {cons.status === 'cancelled' && <span style={{color: '#EF4444', fontSize: '12px'}}>(Đã hủy)</span>}</h3>
      
      <div className="cm-cr-stepper">
        {steps.map((step, idx) => (
          <React.Fragment key={idx}>
            <div className={`cm-cr-step ${step.status}`}>
              <div className="cm-cr-icon-wrap">
                {step.status === 'completed' ? (
                  <CheckCircle2 size={24} className="text-blue" />
                ) : step.status === 'current' ? (
                  <div className="cm-cr-current-dot"></div>
                ) : step.status === 'error' ? (
                  <XCircle size={24} color="#EF4444" />
                ) : (
                  <Circle size={24} className="text-muted" />
                )}
              </div>
              <span className="cm-cr-label" style={{ color: step.status === 'error' ? '#EF4444' : undefined }}>{step.label}</span>
            </div>
            {idx < steps.length - 1 && (
              <div className={`cm-cr-line ${step.status === 'completed' ? 'active' : step.status === 'error' ? 'error' : ''}`}></div>
            )}
          </React.Fragment>
        ))}
      </div>
      
      {cons.status !== 'cancelled' && (
        <div className="cm-cr-promo premium">
          <div className="cm-cr-promo-text">
            <h4 className="cm-cr-promo-title">
              {cons.status === 'completed' ? 'Tuyệt vời, bạn đã nhận được đề xuất!' : 'Chỉ còn vài bước để sở hữu không gian mơ ước!'}
            </h4>
            <p className="cm-cr-promo-desc">
              {cons.status === 'completed' 
                ? 'Hãy xem xét kỹ bản vẽ và phản hồi cho chuyên gia nếu cần chỉnh sửa.' 
                : 'Chuyên gia sẽ chuẩn bị các phương án thiết kế tốt nhất dựa trên yêu cầu của bạn.'}
            </p>
          </div>
          <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=200&q=80" alt="House" className="cm-cr-promo-img" />
        </div>
      )}
    </div>
  );
};

export default ConsultationRoadmap;
