import React, { useState } from 'react';
import { useAreaPrediction } from '../../AreaPredictionDetails';
import './PriceTrendWidget.css';

const PriceTrendWidget = () => {
  const prediction = useAreaPrediction();
  const [tab, setTab] = useState('3y'); // '1y', '3y', '5y'
  const [tooltip, setTooltip] = useState({ visible: false, x: 0, y: 0, val: 0, year: '' });
  
  if (!prediction) return null;

  const fullHistory = prediction.history || [];
  
  // Filter data based on tab
  let displayHistory = fullHistory;
  if (tab === '1y') displayHistory = fullHistory.slice(-2);
  else if (tab === '3y') displayHistory = fullHistory.slice(-4);
  else if (tab === '5y') displayHistory = fullHistory;

  if (displayHistory.length < 2) displayHistory = fullHistory; // fallback

  const startVal = displayHistory[0]?.history || 0;
  const endVal = displayHistory[displayHistory.length - 1]?.history || 0;
  const pct = startVal ? (((endVal - startVal) / startVal) * 100).toFixed(1) : 0;

  // Chart Dimensions
  const width = 300;
  const height = 150;
  const yAxisMax = Math.ceil(endVal * 1.5 / 50) * 50 || 200; 

  const points = displayHistory.map((item, index) => {
    const x = (index / Math.max(1, displayHistory.length - 1)) * width;
    const y = height - (item.history / yAxisMax) * height;
    return `${x},${y}`;
  }).join(' ');

  const handlePointHover = (item, x, y) => {
    setTooltip({ visible: true, x, y, val: item.history, year: item.year });
  };

  return (
    <div className="apd-block">
      <div className="apd-block-header">
        <h3>Thay đổi giá bất động sản</h3>
      </div>
      
      <div className="ptw-tabs-modern">
        <button className={`ptw-tab-modern ${tab === '1y' ? 'active' : ''}`} onClick={() => setTab('1y')}>1 năm</button>
        <button className={`ptw-tab-modern ${tab === '3y' ? 'active' : ''}`} onClick={() => setTab('3y')}>3 năm</button>
        <button className={`ptw-tab-modern ${tab === '5y' ? 'active' : ''}`} onClick={() => setTab('5y')}>5 năm</button>
      </div>
      
      <div className="ptw-highlight-modern">
        <span className="ptw-pct-modern">{pct >= 0 ? '+' : ''}{pct}%</span>
        <span className="ptw-cmp-modern">So với {displayHistory.length - 1} năm trước</span>
      </div>
      
      <div className="ptw-chart-wrap-modern">
        <div className="ptw-y-axis-label-modern">Triệu/m²</div>
        <div className="ptw-chart-inner-modern" style={{ marginLeft: '30px' }}>
          
          <div className={`ptw-tooltip ${tooltip.visible ? 'visible' : ''}`} style={{ left: tooltip.x + 30, top: tooltip.y }}>
            {tooltip.val} tr/m² ({tooltip.year})
          </div>

          <svg viewBox={`0 0 ${width} ${height}`} className="ptw-svg-modern" onMouseLeave={() => setTooltip({...tooltip, visible: false})}>
            <defs>
              <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#2DD4BF" />
                <stop offset="100%" stopColor="#A855F7" />
              </linearGradient>
            </defs>
            {/* Grid lines */}
            <line x1="0" y1="10" x2={width} y2="10" stroke="#F1F5F9" strokeWidth="1" />
            <line x1="0" y1="45" x2={width} y2="45" stroke="#F1F5F9" strokeWidth="1" />
            <line x1="0" y1="80" x2={width} y2="80" stroke="#F1F5F9" strokeWidth="1" />
            <line x1="0" y1="115" x2={width} y2="115" stroke="#F1F5F9" strokeWidth="1" />
            <line x1="0" y1={height} x2={width} y2={height} stroke="#F1F5F9" strokeWidth="1" />
            
            {/* Chart Line */}
            <polyline points={points} fill="none" stroke="url(#lineGrad)" strokeWidth="3" />
            
            {/* Data points */}
            {displayHistory.map((item, index) => {
              const x = (index / Math.max(1, displayHistory.length - 1)) * width;
              const y = height - (item.history / yAxisMax) * height;
              return (
                <g key={index} onMouseEnter={() => handlePointHover(item, x, y)}>
                  <circle cx={x} cy={y} r="8" fill="transparent" style={{cursor: 'pointer'}} />
                  <circle cx={x} cy={y} r="4" fill="#FFFFFF" stroke={index > displayHistory.length/2 ? "#A855F7" : "#2DD4BF"} strokeWidth="2.5" style={{ pointerEvents: 'none' }} />
                </g>
              );
            })}
          </svg>
          
          <div className="ptw-y-axis-modern">
            <span>{yAxisMax}</span>
            <span>{yAxisMax * 0.75}</span>
            <span>{yAxisMax * 0.5}</span>
            <span>{yAxisMax * 0.25}</span>
            <span>0</span>
          </div>
        </div>
        
        <div className="ptw-x-axis-modern" style={{ marginLeft: '30px' }}>
          {displayHistory.map((item, idx) => <span key={idx}>{item.year}</span>)}
        </div>
      </div>
    </div>
  );
};

export default PriceTrendWidget;
