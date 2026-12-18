import React from 'react';
import { Info, ChevronDown } from 'lucide-react';
import { usePrediction } from '../../../context/PredictionContext';

const MarketIndexWidget = () => {
  const { currentData } = usePrediction();
  
  const score = currentData?.stats?.interestScore || 72;
  const maxScore = 100;
  
  const marketIndex = currentData?.marketIndex || {
    liquidity: 68,
    risk: 35,
    profitability: 75
  };

  return (
    <div className="prediction-widget market-index-widget" style={{ background: '#fff', borderRadius: '16px', border: '1px solid #E5E7EB', padding: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.03)' }}>
      {/* Header */}
      <div className="widget-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
        <h3 className="widget-title" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '18px', fontWeight: 700, color: '#111827', margin: 0 }}>
          Chỉ số thị trường
          <Info size={16} color="#9CA3AF" />
        </h3>
        <div style={{ position: 'relative' }}>
          <select style={{ appearance: 'none', border: '1px solid #E5E7EB', borderRadius: '8px', padding: '6px 28px 6px 12px', fontSize: '13px', color: '#374151', background: '#fff', outline: 'none', fontWeight: 500, cursor: 'pointer' }}>
            <option>Tháng 5/2025</option>
            <option>Tháng 4/2025</option>
          </select>
          <ChevronDown size={14} color="#6B7280" style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
        </div>
      </div>

      {/* Gauge Chart */}
      <div className="gauge-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="gauge-svg-wrapper" style={{ width: '100%', maxWidth: '240px', height: '120px' }}>
          <svg viewBox="0 0 200 120" width="100%" height="100%">
            {/* Background Arch */}
            <path
              d="M 20 100 A 80 80 0 0 1 180 100"
              fill="none"
              stroke="#F3F4F6"
              strokeWidth="14"
              strokeLinecap="round"
            />

            {/* Value Arch */}
            <path
              d="M 20 100 A 80 80 0 0 1 180 100"
              fill="none"
              stroke="#EAB308"
              strokeWidth="14"
              strokeLinecap="round"
              strokeDasharray="251.2"
              strokeDashoffset={251.2 - (251.2 * (score / maxScore))}
              style={{ transition: 'stroke-dashoffset 1s ease-out' }}
            />

            {/* Center Text */}
            <text x="100" y="85" textAnchor="middle">
              <tspan fontSize="46" fontWeight="800" fill="#111827">{score}</tspan>
              <tspan fontSize="16" fontWeight="600" fill="#6B7280" dy="-10"> /100</tspan>
            </text>

            <text x="100" y="112" textAnchor="middle" fontSize="13" fontWeight="500" fill="#4B5563">
              Thị trường ổn định
            </text>
          </svg>
        </div>
      </div>

      {/* Bottom Grid */}
      <div className="index-bottom-stats" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', borderTop: '1px solid #F3F4F6', paddingTop: '12px', marginTop: '0' }}>
        <div className="ib-stat" style={{ textAlign: 'center', borderRight: '1px solid #F3F4F6', padding: '0 8px' }}>
          <p style={{ fontSize: '11px', color: '#6B7280', margin: '0 0 6px 0', fontWeight: 500, whiteSpace: 'nowrap' }}>Thanh khoản</p>
          <h4 style={{ fontSize: '20px', fontWeight: 700, color: '#1F2937', margin: '0 0 4px 0' }}>{marketIndex.liquidity}</h4>
          <span style={{ fontSize: '11px', color: '#6B7280', fontWeight: 500 }}>{marketIndex.liquidity >= 70 ? 'Tốt' : 'Trung bình'}</span>
        </div>
        <div className="ib-stat" style={{ textAlign: 'center', borderRight: '1px solid #F3F4F6', padding: '0 8px' }}>
          <p style={{ fontSize: '11px', color: '#6B7280', margin: '0 0 6px 0', fontWeight: 500, whiteSpace: 'nowrap' }}>Khả năng sinh lời</p>
          <h4 className="text-green" style={{ fontSize: '20px', fontWeight: 700, color: '#10B981', margin: '0 0 4px 0' }}>{marketIndex.profitability}</h4>
          <span className="text-green" style={{ fontSize: '11px', color: '#10B981', fontWeight: 500 }}>Tốt</span>
        </div>
        <div className="ib-stat" style={{ textAlign: 'center', padding: '0 8px' }}>
          <p style={{ fontSize: '11px', color: '#6B7280', margin: '0 0 6px 0', fontWeight: 500, whiteSpace: 'nowrap' }}>Mức độ rủi ro</p>
          <h4 className="text-green" style={{ fontSize: '20px', fontWeight: 700, color: '#10B981', margin: '0 0 4px 0' }}>{marketIndex.risk}</h4>
          <span className="text-green" style={{ fontSize: '11px', color: '#6B7280', fontWeight: 500 }}>{marketIndex.risk <= 45 ? 'Thấp' : 'Trung bình'}</span>
        </div>
      </div>
    </div>
  );
};

export default MarketIndexWidget;
