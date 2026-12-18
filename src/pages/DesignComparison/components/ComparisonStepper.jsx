import React from 'react';
import { ClipboardCheck, Sparkles, GitCompareArrows, Send, Check } from 'lucide-react';
import './ComparisonStepper.css';

const ComparisonStepper = () => {
  const steps = [
    { 
      id: 1, 
      title: 'Nhu cầu của bạn', 
      status: 'Hoàn thành', 
      icon: ClipboardCheck, 
      state: 'completed'
    },
    { 
      id: 2, 
      title: 'AI đề xuất thiết kế', 
      status: 'Hoàn thành', 
      icon: Sparkles, 
      state: 'completed'
    },
    { 
      id: 3, 
      title: 'So sánh & lựa chọn', 
      status: 'Đang thực hiện', 
      icon: GitCompareArrows, 
      state: 'active'
    },
    { 
      id: 4, 
      title: 'Gửi yêu cầu tư vấn', 
      status: 'Chưa bắt đầu', 
      icon: Send, 
      state: 'pending'
    },
  ];

  return (
    <div className="dc-stepper dc-card">
      {steps.map((step, index) => {
        const Icon = step.icon;
        const isCompleted = step.state === 'completed';
        const isActive = step.state === 'active';
        
        return (
          <React.Fragment key={step.id}>
            <div className={`stepper-item ${step.state}`}>
              <div className="stepper-icon-wrap">
                {/* Outer ring */}
                <div className={`stepper-ring ${step.state}`}>
                  {isCompleted && (
                    <div className="stepper-check-overlay">
                      <Check size={10} strokeWidth={3} />
                    </div>
                  )}
                  <div className="stepper-icon-inner">
                    <Icon size={18} />
                  </div>
                </div>
                {/* Step number */}
                <span className="stepper-num">{step.id}</span>
              </div>
              <div className="stepper-text">
                <h4 className="stepper-title">{step.title}</h4>
                <span className={`stepper-status ${step.state}`}>{step.status}</span>
              </div>
            </div>
            {index < steps.length - 1 && (
              <div className={`stepper-connector ${index < 2 ? 'done' : (index === 2 ? 'half' : '')}`}>
                <div className="connector-line"></div>
                <svg className="connector-arrow" width="8" height="12" viewBox="0 0 8 12" fill="none">
                  <path d="M1.5 1L6.5 6L1.5 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export default ComparisonStepper;
