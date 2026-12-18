import React from 'react';
import { SlidersHorizontal, LayoutPanelTop, Palette, Box, FileSpreadsheet, Check } from 'lucide-react';
import './ProcessSteps.css';

const ProcessSteps = ({ currentStep = 1 }) => {
  const steps = [
    { id: 1, title: 'Chọn thông số', desc: 'Tùy chỉnh cơ bản', icon: SlidersHorizontal },
    { id: 2, title: 'Tùy chỉnh mặt bằng', desc: 'Điều chỉnh bố trí', icon: LayoutPanelTop },
    { id: 3, title: 'Chọn vật liệu & nội thất', desc: 'Hoàn thiện không gian', icon: Palette },
    { id: 4, title: 'Xem phối cảnh 3D', desc: 'Kiểm tra & chỉnh sửa', icon: Box },
    { id: 5, title: 'Báo giá dự toán', desc: 'Chi phí chi tiết', icon: FileSpreadsheet },
  ];

  return (
    <div className="dc-process-stepper">
      {steps.map((step, index) => {
        const Icon = step.icon;
        const isCompleted = step.id < currentStep;
        const isActive = step.id === currentStep;
        const state = isCompleted ? 'completed' : (isActive ? 'active' : 'pending');

        return (
          <React.Fragment key={step.id}>
            <div className={`dc-ps-step ${state}`}>
              <div className="dc-ps-icon-wrap">
                <div className={`dc-ps-ring ${state}`}>
                  {isCompleted && (
                    <div className="dc-ps-check">
                      <Check size={10} strokeWidth={3} />
                    </div>
                  )}
                  <Icon size={18} />
                </div>
              </div>
              <div className="dc-ps-text">
                <h4>{step.id}. {step.title}</h4>
                <p>{step.desc}</p>
              </div>
            </div>
            {index < steps.length - 1 && (
              <div className={`dc-ps-connector ${isCompleted ? 'done' : (isActive ? 'half' : '')}`}>
                <div className="dc-ps-conn-line"></div>
                <svg width="7" height="10" viewBox="0 0 7 10" fill="none" className="dc-ps-conn-arrow">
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

export default ProcessSteps;
