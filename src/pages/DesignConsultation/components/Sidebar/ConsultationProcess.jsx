import React from 'react';
import './ConsultationProcess.css';

const processSteps = [
  { num: '01', title: 'Tiếp nhận yêu cầu', desc: 'Chúng tôi nhận thông tin và phân tích nhu cầu của bạn.' },
  { num: '02', title: 'Kiến trúc sư đề xuất', desc: 'KTS phù hợp sẽ liên hệ và tư vấn trong vòng 24h.' },
  { num: '03', title: 'Tư vấn & Phương án', desc: 'Trao đổi chi tiết để đưa ra phương án tối ưu.' },
  { num: '04', title: 'Báo giá & Hợp đồng', desc: 'Thống nhất phương án và triển khai thiết kế.' },
  { num: '05', title: 'Triển khai thiết kế', desc: 'Bàn giao hồ sơ thiết kế theo tiến độ.' }
];

const ConsultationProcess = () => {
  return (
    <div className="dc-sidebar-block">
      <h3 className="dc-sb-title dc-process-main-title">Quy trình tư vấn tại HomeMatch</h3>

      <div className="dc-process-list">
        {processSteps.map((s, i) => (
          <div key={i} className="dc-process-item">
            <div className="dc-process-icon-wrap">
              <div className="dc-process-icon"></div>
              {i < processSteps.length - 1 && <div className="dc-process-line"></div>}
            </div>
            
            <div className="dc-process-info">
              <div className="dc-process-head">
                <span className="dc-process-num">{s.num}</span>
                <span className="dc-process-title">{s.title}</span>
              </div>
              <p className="dc-process-desc">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ConsultationProcess;
