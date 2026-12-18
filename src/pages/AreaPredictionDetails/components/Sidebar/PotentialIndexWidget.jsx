import React, { useState } from 'react';
import { Info, Sparkles } from 'lucide-react';
import { useAreaPrediction } from '../../AreaPredictionDetails';
import './PotentialIndexWidget.css';

const PotentialIndexWidget = () => {
  const prediction = useAreaPrediction();
  const [showTooltip, setShowTooltip] = useState(false);
  
  if (!prediction) return null;

  const conf = prediction.confidence || {
    score: 8.0,
    level: 'medium',
    explanation: 'Chưa có phân tích chi tiết cho khu vực này.',
    stats: { potential: 8.0, infrastructure: 8.0, amenities: 8.0, environment: 8.0, liquidity: 8.0 }
  };

  const getLabel = (score) => {
    if (score >= 9) return { text: 'Tuyệt vời', color: '#10B981' };
    if (score >= 8) return { text: 'Rất tốt', color: '#3B82F6' };
    if (score >= 7) return { text: 'Tốt', color: '#8B5CF6' };
    if (score >= 5) return { text: 'Trung bình', color: '#F59E0B' };
    return { text: 'Thấp', color: '#EF4444' };
  };
  
  const labelObj = getLabel(conf.score);

  return (
    <div className="apd-block">
      <div className="apd-block-header" style={{ position: 'relative' }}>
        <h3 className="piw-title-modern">
          Chỉ số tiềm năng khu vực 
          <span 
            className="piw-info-icon" 
            onMouseEnter={() => setShowTooltip(true)} 
            onMouseLeave={() => setShowTooltip(false)}
            onClick={() => setShowTooltip(!showTooltip)}
          >
            <Info size={16} />
          </span>
        </h3>
        
        {/* Tooltip functionality */}
        {showTooltip && (
          <div className="piw-tooltip">
            Chỉ số này được AI tổng hợp dựa trên 50+ yếu tố vĩ mô và vi mô, bao gồm thanh khoản, hạ tầng, tiện ích và lịch sử giao dịch.
          </div>
        )}
      </div>
      
      <div className="piw-content-modern">
        <div className="piw-chart-area-modern">
          <svg viewBox="0 0 36 36" className="piw-circular-chart">
            <defs>
              <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#8B5CF6" />
              </linearGradient>
              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="2" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>
            <path className="piw-circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
            <path className="piw-circle" strokeDasharray={`${conf.score * 10}, 100`} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" stroke="url(#scoreGrad)" filter="url(#glow)" />
          </svg>
          <div className="piw-chart-text-modern">
            <div className="score-val">{conf.score}</div>
            <div className="score-max">/10</div>
            <div className="score-lbl" style={{ color: labelObj.color }}>{labelObj.text}</div>
          </div>
        </div>
        
        <div className="piw-stats-modern">
          {Object.entries(conf.stats).map(([key, val], idx) => {
            const labels = {
              potential: 'Tiềm năng tăng giá',
              infrastructure: 'Hạ tầng & kết nối',
              amenities: 'Tiện ích xung quanh',
              environment: 'Môi trường sống',
              liquidity: 'Thanh khoản'
            };
            return (
              <div className="piw-stat-row-modern" key={idx}>
                <div className="piw-stat-header">
                  <span className="piw-stat-name">{labels[key]}</span>
                  <span className="piw-stat-val">{val}</span>
                </div>
                <div className="piw-progress-bg">
                  <div className="piw-progress-fill" style={{ width: `${val * 10}%`, background: val >= 8 ? 'linear-gradient(90deg, #10B981, #34D399)' : val >= 6 ? 'linear-gradient(90deg, #F59E0B, #FBBF24)' : '#EF4444' }}></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      
      <div className="piw-footer-modern">
        <div className="piw-ai-icon"><Sparkles size={16} color="#8B5CF6"/></div>
        <div className="piw-ai-text">{conf.explanation}</div>
      </div>
    </div>
  );
};

export default PotentialIndexWidget;
