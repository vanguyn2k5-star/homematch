import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import './JourneyStepper.css';

const steps = [
  { id: 1, label: 'Khám phá nhu cầu', status: 'completed' },
  { id: 2, label: 'Chọn khu vực', status: 'active' },
  { id: 3, label: 'Chọn nhà/đất', status: 'pending' },
  { id: 4, label: 'Chọn thiết kế', status: 'pending' },
  { id: 5, label: 'Kiến trúc sư', status: 'pending' },
  { id: 6, label: 'Dự toán & tài chính', status: 'pending' },
  { id: 7, label: 'Tư vấn & quyết định', status: 'pending' },
  { id: 8, label: 'Quản lý dự án', status: 'pending' },
  { id: 9, label: 'Hoàn thành ngôi nhà', status: 'pending' }
];

const JourneyStepper = ({ summary = {}, loading }) => {
  const completedSteps = Math.min(9, summary.completedSteps || 0);
  const resolvedSteps = steps.map((step, index) => ({
    ...step,
    status: index < completedSteps ? 'completed' : index === completedSteps ? 'active' : 'pending'
  }));
  return (
    <div className="mj-stepper-card">
      <div className="mj-st-track">
        {resolvedSteps.map((step, idx) => (
          <React.Fragment key={step.id}>
            <div className={`mj-st-step ${step.status}`}>
              <div className="mj-st-icon-wrap">
                {step.status === 'completed' ? (
                  <CheckCircle2 size={24} className="icon-completed" />
                ) : step.status === 'active' ? (
                  <div className="icon-active">{loading ? '...' : step.id}</div>
                ) : (
                  <div className="icon-pending">{step.id}</div>
                )}
              </div>
              <span className="mj-st-label">
                {step.label.split(' ').map((word, i) => <React.Fragment key={i}>{word} </React.Fragment>)}
              </span>
            </div>
            
            {idx < steps.length - 1 && (
              <div className={`mj-st-line ${step.status === 'completed' ? 'active' : ''}`}></div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default JourneyStepper;
