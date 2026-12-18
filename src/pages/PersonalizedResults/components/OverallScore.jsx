import React from 'react';
import './OverallScore.css';

const OverallScore = () => {
  const details = [
    { label: 'Ngân sách', score: 90 },
    { label: 'Vị trí', score: 92 },
    { label: 'Gia đình', score: 88 },
    { label: 'Phong cách sống', score: 95 },
    { label: 'Tiềm năng đầu tư', score: 87 },
  ];

  return (
    <div className="overall-score-card">
      <h3 className="os-title">Đánh giá tổng thể</h3>
      
      <div className="os-main-score">
        <div className="os-circle-wrap">
          <svg className="os-circle" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" className="os-circle-bg" />
            <circle cx="50" cy="50" r="40" className="os-circle-progress" strokeDasharray="251" strokeDashoffset="20" />
            <text x="50" y="55" className="os-circle-text" textAnchor="middle">92%</text>
          </svg>
        </div>
        
        <div className="os-score-text">
          <div className="os-score-badge">Phù hợp với bạn</div>
          <div className="os-score-desc">Rất tốt!</div>
        </div>
      </div>
      
      <p className="os-summary">Các lựa chọn được đề xuất phù hợp với 92% nhu cầu và tiêu chí của bạn.</p>
      
      <div className="os-divider"></div>
      
      <h4 className="os-subtitle">Chi tiết đánh giá</h4>
      
      <div className="os-bars-list">
        {details.map((item, idx) => (
          <div className="os-bar-item" key={idx}>
            <span className="os-bar-label">{item.label}</span>
            <div className="os-bar-track">
              <div className="os-bar-fill" style={{ width: `${item.score}%` }}></div>
            </div>
            <span className="os-bar-val">{item.score}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OverallScore;
