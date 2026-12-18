import React from 'react';
import { Info, ArrowUp, ArrowDown, ChevronDown } from 'lucide-react';
import { usePrediction } from '../../../context/PredictionContext';

const SearchTrendWidget = () => {
  const { currentData, timeRange, setTimeRange } = usePrediction();
  
  // Use mock search trends from data or fallback to defaults
  const trendsData = currentData?.searchTrends || [
    { name: 'Nhà phố', value: 38 },
    { name: 'Chung cư', value: 32 },
    { name: 'Biệt thự', value: 18 },
    { name: 'Đất nền', value: 9 },
    { name: 'Shophouse', value: 3 },
  ];
  
  // Calculate total to get percentages, then map with mock trends
  const total = trendsData.reduce((acc, curr) => acc + curr.value, 0);
  const trends = trendsData.map((item, index) => {
    const isUp = index % 2 === 0; // Just mock alternating trends
    return {
      name: item.name,
      pct: Math.round((item.value / total) * 100),
      trend: `${Math.floor(Math.random() * 15) + 1}%`,
      isUp
    };
  }).sort((a, b) => b.pct - a.pct);

  return (
    <div className="prediction-widget" style={{ background: '#fff', borderRadius: '16px', border: '1px solid #E5E7EB', padding: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.03)', height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div className="widget-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <h3 className="widget-title" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '18px', fontWeight: 700, color: '#111827', margin: 0 }}>
          Xu hướng tìm kiếm
          <Info size={16} color="#9CA3AF" />
        </h3>
        <div style={{ position: 'relative' }}>
          <select 
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            style={{ appearance: 'none', border: '1px solid #E5E7EB', borderRadius: '8px', padding: '6px 28px 6px 12px', fontSize: '13px', color: '#374151', background: '#fff', outline: 'none', fontWeight: 500, cursor: 'pointer' }}
          >
            <option value="1y">12 tháng qua</option>
            <option value="6m">6 tháng qua</option>
          </select>
          <ChevronDown size={14} color="#6B7280" style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
        </div>
      </div>

      {/* List */}
      <div className="search-trend-list" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1 }}>
        {trends.map((item, index) => (
          <div key={index} className="trend-item" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div className="trend-name" style={{ width: '85px', fontSize: '14px', color: '#374151', fontWeight: 500, flexShrink: 0 }}>{item.name}</div>
            
            <div className="trend-bar-wrapper" style={{ flex: 1, height: '6px', background: '#F3F4F6', borderRadius: '6px', overflow: 'hidden' }}>
              <div 
                className="trend-bar-fill" 
                style={{ width: `${item.pct}%`, height: '100%', background: 'linear-gradient(90deg, #1E40AF 0%, #60A5FA 100%)', borderRadius: '6px' }}
              ></div>
            </div>
            
            <div className="trend-pct" style={{ width: '36px', textAlign: 'right', fontSize: '14px', fontWeight: 700, color: '#111827' }}>{item.pct}%</div>
            
            <div className={`trend-val ${item.isUp ? 'text-green' : 'text-red'}`} style={{ display: 'flex', alignItems: 'center', gap: '2px', width: '48px', justifyContent: 'flex-end', fontSize: '13px', fontWeight: 600, color: item.isUp ? '#10B981' : '#EF4444' }}>
              {item.isUp ? <ArrowUp size={14} strokeWidth={3} /> : <ArrowDown size={14} strokeWidth={3} />}
              {item.trend}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchTrendWidget;
