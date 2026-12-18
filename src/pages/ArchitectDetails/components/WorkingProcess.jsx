import React from 'react';
import './WorkingProcess.css';

const WorkingProcess = () => {
  const steps = [
    {
      id: '01',
      title: 'Tiếp nhận yêu cầu',
      desc: 'Lắng nghe nhu cầu và tư vấn sơ bộ cho khách hàng.',
      icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
    },
    {
      id: '02',
      title: 'Khảo sát & phân tích',
      desc: 'Khảo sát hiện trạng và phân tích nhu cầu chi tiết.',
      icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
    },
    {
      id: '03',
      title: 'Ý tưởng thiết kế',
      desc: 'Đề xuất concept và phương án mặt bằng sơ bộ.',
      icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
    },
    {
      id: '04',
      title: 'Thiết kế chi tiết',
      desc: 'Triển khai hồ sơ thiết kế kiến trúc & kỹ thuật.',
      icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
    },
    {
      id: '05',
      title: 'Bàn giao & hỗ trợ',
      desc: 'Bàn giao hồ sơ và hỗ trợ trong quá trình thi công.',
      icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
    }
  ];

  return (
    <div className="architect-section working-process-section">
      <h2 className="architect-section-title">Quy trình làm việc</h2>
      
      <div className="process-steps-container">
        {steps.map((step, index) => (
          <div key={step.id} className="process-step">
            <div className="step-icon-wrapper">
              <div className="step-icon">
                {step.icon}
              </div>
              {index < steps.length - 1 && <div className="step-connector"></div>}
            </div>
            
            <div className="step-content">
              <span className="step-number">{step.id}</span>
              <h4 className="step-title">{step.title}</h4>
              <p className="step-desc">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WorkingProcess;
