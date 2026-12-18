import React from 'react';
import { MousePointerClick, ShieldCheck, FileDown, Headset } from 'lucide-react';

const DesignProcess = () => {
  const steps = [
    {
      id: 1,
      icon: MousePointerClick,
      title: 'Chọn mẫu thiết kế',
      desc: 'Chọn mẫu nhà phù hợp với nhu cầu và diện tích đất của bạn.',
      gradient: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)',
      shadow: 'rgba(59, 130, 246, 0.25)',
      accent: '#3B82F6'
    },
    {
      id: 2,
      icon: ShieldCheck,
      title: 'Thanh toán an toàn',
      desc: 'Thanh toán online bảo mật, nhiều phương thức linh hoạt, xử lý nhanh chóng.',
      gradient: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
      shadow: 'rgba(16, 185, 129, 0.25)',
      accent: '#10B981'
    },
    {
      id: 3,
      icon: FileDown,
      title: 'Nhận bản vẽ đầy đủ',
      desc: 'Nhận bộ hồ sơ thiết kế đầy đủ qua email trong 24-48h.',
      gradient: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
      shadow: 'rgba(245, 158, 11, 0.25)',
      accent: '#F59E0B'
    },
    {
      id: 4,
      icon: Headset,
      title: 'Hỗ trợ tận tình',
      desc: 'Đội ngũ kiến trúc sư hỗ trợ 24/7 trong suốt quá trình sử dụng.',
      gradient: 'linear-gradient(135deg, #8B5CF6 0%, #7C3AED 100%)',
      shadow: 'rgba(139, 92, 246, 0.25)',
      accent: '#8B5CF6'
    },
  ];

  return (
    <div className="process-section">
      <div className="process-header">
        <h3>Quy trình nhận thiết kế</h3>
        <p className="process-subtitle">Chỉ 4 bước đơn giản để sở hữu bản vẽ thiết kế chuyên nghiệp</p>
      </div>
      <div className="process-steps">
        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <div className="step-item" key={step.id}>
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="step-connector">
                  <div className="step-connector-line"></div>
                  <svg className="step-connector-arrow" width="8" height="12" viewBox="0 0 8 12" fill="none">
                    <path d="M1.5 1L6.5 6L1.5 11" stroke="#CBD5E1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              )}
              {/* Icon */}
              <div
                className="step-icon-ring"
                style={{
                  background: step.gradient,
                  boxShadow: `0 6px 16px ${step.shadow}`
                }}
              >
                <Icon size={20} color="#fff" strokeWidth={2} />
              </div>
              {/* Number badge */}
              <div className="step-num-badge" style={{ background: step.accent }}>
                {step.id}
              </div>
              {/* Text */}
              <h4>{step.title}</h4>
              <p>{step.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DesignProcess;
