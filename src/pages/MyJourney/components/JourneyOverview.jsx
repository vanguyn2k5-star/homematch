import React from 'react';
import { CheckCircle2, PlayCircle, Circle } from 'lucide-react';
import './JourneyOverview.css';

const steps = [
  { label: 'Khám phá nhu cầu', status: 'completed' },
  { label: 'Chọn khu vực', status: 'completed' },
  { label: 'Chọn nhà / đất', status: 'active' },
  { label: 'Chọn thiết kế', status: 'pending' },
  { label: 'Kiến trúc sư', status: 'pending' },
  { label: 'Dự toán & tài chính', status: 'pending' },
  { label: 'Tư vấn & quyết định', status: 'pending' },
  { label: 'Quản lý dự án', status: 'pending' },
  { label: 'Hoàn thành ngôi nhà', status: 'pending' }
];

const JourneyOverview = ({ summary = {}, loading }) => {
  const completedSteps = Math.min(9, summary.completedSteps || 0);
  const activeStep = completedSteps < 9 ? completedSteps : 8;
  const percent = Math.round((completedSteps / 9) * 100);
  const resolvedSteps = steps.map((step, index) => ({
    ...step,
    status: index < completedSteps ? 'completed' : index === activeStep ? 'active' : 'pending'
  }));
  return (
    <div className="mj-card mj-overview-card">
      <h3 className="mj-card-title">Tổng quan hành trình</h3>
      
      <div className="mj-jo-progress-area">
        <div className="mj-jo-circle">
          <div className="mj-jo-circle-inner">
            <span className="percent">{loading ? '--' : `${percent}%`}</span>
          </div>
        </div>
        <div className="mj-jo-progress-text">
          <p className="mj-jo-pt-title">Đã hoàn thành</p>
          <p className="mj-jo-pt-value"><span>{loading ? '--' : `${completedSteps}/9`}</span> bước</p>
        </div>
      </div>
      
      <div className="mj-jo-steps-list">
        {resolvedSteps.map((step, idx) => (
          <div key={idx} className={`mj-jo-step-item ${step.status}`}>
            {step.status === 'completed' && <CheckCircle2 size={14} className="icon completed" />}
            {step.status === 'active' && <PlayCircle size={14} className="icon active" />}
            {step.status === 'pending' && <Circle size={14} className="icon pending" />}
            <span className="label">{step.label}</span>
            <span className="status-text">
              {step.status === 'completed' ? 'Hoàn thành' : step.status === 'active' ? 'Đang thực hiện' : 'Chưa bắt đầu'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default JourneyOverview;
