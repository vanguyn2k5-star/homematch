import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const MarketOverviewWidget = () => {
  const stats = [
    {
      label: 'Giá trung bình',
      value: '56.2',
      unit: 'triệu/m²',
      trend: 8.7,
      trendType: 'up',
      subtitle: 'So với quý trước'
    },
    {
      label: 'Lượng giao dịch',
      value: '24,675',
      unit: '',
      trend: 12.4,
      trendType: 'up',
      subtitle: 'So với quý trước'
    },
    {
      label: 'Nguồn cung mới',
      value: '15,230',
      unit: '',
      trend: -5.3,
      trendType: 'down',
      subtitle: 'So với quý trước'
    },
    {
      label: 'Tỷ lệ hấp thụ',
      value: '68',
      unit: '%',
      trend: 6.2,
      trendType: 'up',
      subtitle: 'So với quý trước'
    }
  ];

  return (
    <div className="market-overview-widget">
      <h2 style={{ fontSize: '18px', fontWeight: 700, color: '#111827', margin: '0 0 16px 0' }}>
        Tổng quan thị trường
      </h2>
      
      <div className="market-overview-stats">
        {stats.map((stat, index) => (
          <div key={index} className="overview-stat-card" style={{ border: '1px solid #E5E7EB', borderRadius: '12px', padding: '20px', background: '#fff', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
            <p style={{ fontSize: '14px', color: '#4B5563', margin: '0 0 12px 0', fontWeight: 500 }}>
              {stat.label}
            </p>
            
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px', flexWrap: 'wrap', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
                <span style={{ fontSize: '28px', fontWeight: 700, color: stat.trendType === 'up' ? '#059669' : '#111827', lineHeight: 1 }}>{stat.value}</span>
                {stat.unit && <span style={{ fontSize: '14px', color: '#111827', fontWeight: 700 }}>{stat.unit}</span>}
              </div>
              
              <div style={{ 
                display: 'flex', alignItems: 'center', gap: '4px', 
                background: stat.trendType === 'up' ? '#ECFDF5' : '#FEF2F2',
                color: stat.trendType === 'up' ? '#059669' : '#DC2626',
                padding: '4px 8px', borderRadius: '6px', fontSize: '12px', fontWeight: 600
              }}>
                {stat.trendType === 'up' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                {stat.trendType === 'up' ? '+' : ''}{stat.trend}%
              </div>
            </div>
            
            <div>
              <span style={{ fontSize: '13px', color: '#6B7280' }}>{stat.subtitle}</span>
              
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MarketOverviewWidget;
