import React from 'react';
import { Info, TrendingUp, Building2, Home, LandPlot, Castle, Store } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, YAxis } from 'recharts';

const segments = [
  { name: 'Căn hộ chung cư', price: '52.3', trend: 9.1, icon: Building2, color: '#3B82F6', data: [30, 40, 35, 50, 49, 60, 70] },
  { name: 'Nhà riêng', price: '68.7', trend: 8.3, icon: Home, color: '#8B5CF6', data: [40, 45, 42, 55, 60, 65, 75] },
  { name: 'Đất nền', price: '32.1', trend: 11.2, icon: LandPlot, color: '#10B981', data: [20, 25, 22, 30, 35, 40, 50] },
  { name: 'Biệt thự', price: '120.5', trend: 6.7, icon: Castle, color: '#F59E0B', data: [80, 85, 90, 88, 95, 100, 110] },
  { name: 'Shophouse', price: '85.2', trend: 7.9, icon: Store, color: '#F43F5E', data: [60, 65, 62, 70, 75, 80, 90] },
];

const SegmentAnalysisWidget = () => {
  return (
    <div className="segment-analysis-widget" style={{ marginBottom: '32px' }}>
      <div style={{ marginBottom: '20px' }}>
        <h2 style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '18px',
          fontWeight: 700,
          color: '#111827',
          margin: 0
        }}>
          Phân tích theo phân khúc
          <Info size={16} color="#9CA3AF" style={{ cursor: 'pointer' }} />
        </h2>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
        gap: '16px'
      }}>
        {segments.map((segment, index) => {
          const Icon = segment.icon;
          const gradientId = `segGrad${index}`;
          return (
            <div
              key={index}
              style={{
                position: 'relative',
                border: '1px solid #E5E7EB',
                borderRadius: '16px',
                padding: '20px 18px 0',
                background: '#fff',
                overflow: 'hidden',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 1px 3px rgba(0,0,0,0.04)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.08)';
                e.currentTarget.style.borderColor = segment.color + '40';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.04)';
                e.currentTarget.style.borderColor = '#E5E7EB';
              }}
            >
              {/* Top color accent */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '3px',
                background: `linear-gradient(90deg, ${segment.color}, ${segment.color}80)`
              }} />

              {/* Header: icon + name */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '14px'
              }}>
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  background: segment.color + '12',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <Icon size={16} color={segment.color} />
                </div>
                <span style={{
                  fontSize: '13px',
                  color: '#64748B',
                  fontWeight: 600
                }}>
                  {segment.name}
                </span>
              </div>

              {/* Price + Trend */}
              <div style={{
                display: 'flex',
                alignItems: 'baseline',
                justifyContent: 'space-between',
                marginBottom: '14px'
              }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
                  <span style={{
                    fontSize: '22px',
                    fontWeight: 800,
                    color: '#0F172A',
                    letterSpacing: '-0.02em',
                    lineHeight: 1
                  }}>
                    {segment.price}
                  </span>
                  <span style={{
                    fontSize: '11px',
                    color: '#94A3B8',
                    fontWeight: 500
                  }}>
                    tr/m²
                  </span>
                </div>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '3px',
                  background: '#ECFDF5',
                  color: '#059669',
                  padding: '3px 8px',
                  borderRadius: '20px',
                  fontSize: '11px',
                  fontWeight: 700
                }}>
                  <TrendingUp size={11} />
                  {segment.trend}%
                </div>
              </div>

              {/* Sparkline chart */}
              <div style={{ height: '48px', margin: '0 -18px', overflow: 'hidden' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={segment.data.map(val => ({ value: val }))} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={segment.color} stopOpacity={0.2} />
                        <stop offset="100%" stopColor={segment.color} stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <YAxis domain={['dataMin - 10', 'dataMax + 10']} hide />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke={segment.color}
                      strokeWidth={2}
                      fill={`url(#${gradientId})`}
                      dot={false}
                      isAnimationActive={false}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SegmentAnalysisWidget;
