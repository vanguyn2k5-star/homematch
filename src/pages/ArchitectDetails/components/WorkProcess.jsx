import React from 'react';
import { MessageSquare, Search, PenTool, Layout, Box } from 'lucide-react';
import './WorkProcess.css';

const WorkProcess = () => {
  const steps = [
    { id: '01', title: 'Tiếp nhận yêu cầu', desc: 'Lắng nghe nhu cầu và tư vấn sơ bộ cho khách hàng.', icon: MessageSquare },
    { id: '02', title: 'Khảo sát & phân tích', desc: 'Khảo sát hiện trạng và phân tích nhu cầu chi tiết.', icon: Search },
    { id: '03', title: 'Ý tưởng thiết kế', desc: 'Đề xuất concept và phương án mặt bằng sơ bộ.', icon: PenTool },
    { id: '04', title: 'Thiết kế chi tiết', desc: 'Triển khai hồ sơ thiết kế kiến trúc & kỹ thuật.', icon: Layout },
    { id: '05', title: 'Bàn giao & hỗ trợ', desc: 'Bàn giao hồ sơ và hỗ trợ trong quá trình thi công.', icon: Box },
  ];

  return (
    <div className="ad-card" style={{ padding: '32px' }}>
      <h3 className="ad-card-title" style={{ marginBottom: '24px' }}>Quy trình làm việc</h3>
      <div className="wp-container">
        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <React.Fragment key={step.id}>
              <div className="wp-step">
                <div className="wp-icon-wrapper">
                  <Icon size={20} color="#64748B" />
                </div>
                <div className="wp-id">{step.id}</div>
                <h4 className="wp-title">{step.title}</h4>
                <p className="wp-desc">{step.desc}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="wp-connector">
                  <div className="wp-line"></div>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default WorkProcess;
