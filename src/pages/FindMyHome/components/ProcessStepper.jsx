import React from 'react';
import { ClipboardCheck, BrainCircuit, Sparkles, GitCompareArrows, Headphones, Check } from 'lucide-react';
import { useFindMyHome } from '../../../context/FindMyHomeContext';
import './ProcessStepper.css';

const ProcessStepper = () => {
  const { isMatching, results } = useFindMyHome();
  const hasResults = results.properties.length > 0 || results.lands.length > 0 || results.architects.length > 0;

  const steps = [
    { id: 1, title: 'Nhu cầu của bạn', desc: 'Trả lời một vài câu hỏi', icon: ClipboardCheck, active: !isMatching && !hasResults },
    { id: 2, title: 'AI phân tích', desc: 'Đang phân tích dữ liệu', icon: BrainCircuit, active: isMatching },
    { id: 3, title: 'Kết quả phù hợp', desc: 'Xem các đề xuất tốt nhất', icon: Sparkles, active: !isMatching && hasResults },
    { id: 4, title: 'So sánh & Lưu', desc: 'Lưu và so sánh lựa chọn', icon: GitCompareArrows, active: false },
    { id: 5, title: 'Liên hệ tư vấn', desc: 'Kết nối chuyên gia', icon: Headphones, active: false },
  ];

  const activeIndex = steps.findIndex(s => s.active);

  return (
    <div className="fmh-stepper">
      {steps.map((step, index) => {
        const Icon = step.icon;
        const isCompleted = activeIndex > index;
        const isActive = step.active;
        const isPending = !isCompleted && !isActive;
        const state = isCompleted ? 'completed' : (isActive ? 'active' : 'pending');

        return (
          <React.Fragment key={step.id}>
            <div className={`fmh-step ${state}`}>
              <div className="fmh-step-icon-wrap">
                <div className={`fmh-step-ring ${state}`}>
                  {isCompleted && (
                    <div className="fmh-check-badge">
                      <Check size={10} strokeWidth={3} />
                    </div>
                  )}
                  <Icon size={18} />
                </div>
              </div>
              <div className="fmh-step-text">
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
              </div>
            </div>
            {index < steps.length - 1 && (
              <div className={`fmh-connector ${isCompleted ? 'done' : (isActive ? 'half' : '')}`}>
                <div className="fmh-conn-line"></div>
                <svg width="7" height="10" viewBox="0 0 7 10" fill="none" className="fmh-conn-arrow">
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

export default ProcessStepper;
