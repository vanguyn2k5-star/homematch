import React from 'react';
import { Check } from 'lucide-react';
import './StepProgress.css';

const steps = [
  { num: '01', title: 'Thông tin dự án', desc: 'Thông tin cơ bản' },
  { num: '02', title: 'Nhu cầu & Công năng', desc: 'Nhu cầu sử dụng' },
  { num: '03', title: 'Phong cách yêu thích', desc: 'Phong cách thiết kế' },
  { num: '04', title: 'Ngân sách dự kiến', desc: 'Chi phí dự kiến' },
  { num: '05', title: 'Xác nhận', desc: 'Gửi yêu cầu tư vấn' },
];

const StepProgress = ({ currentStep = 1 }) => {
  return (
    <div className="dc-steps">
      {steps.map((s, i) => {
        const stepNum = i + 1;
        const isCompleted = stepNum < currentStep;
        const isActive = stepNum === currentStep;
        const state = isCompleted ? 'completed' : (isActive ? 'active' : 'pending');

        return (
          <React.Fragment key={i}>
            <div className={`dc-step ${state}`}>
              <div className="dc-step-icon-wrap">
                <div className={`dc-step-num ${state}`}>
                  {isCompleted && (
                    <div className="dc-step-check">
                      <Check size={10} strokeWidth={3} />
                    </div>
                  )}
                  {s.num}
                </div>
              </div>
              <div className="dc-step-info">
                <span className="dc-step-title">{s.title}</span>
                <span className="dc-step-desc">{s.desc}</span>
              </div>
            </div>
            {i < steps.length - 1 && (
              <div className={`dc-step-connector ${isCompleted ? 'done' : (isActive ? 'half' : '')}`}>
                <div className="dc-step-conn-line"></div>
                <svg width="7" height="10" viewBox="0 0 7 10" fill="none" className="dc-step-conn-arrow">
                  <path d="M1 1L5 5L1 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export default StepProgress;
