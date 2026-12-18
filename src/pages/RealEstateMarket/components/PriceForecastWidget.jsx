import React from 'react';
import { Info, ArrowRight, TrendingUp } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

const data = [
  { date: '05/2023', history: 30, forecastMin: null, forecastMax: null },
  { date: '09/2023', history: 45, forecastMin: null, forecastMax: null },
  { date: '01/2024', history: 50, forecastMin: null, forecastMax: null },
  { date: '05/2024', history: 58, forecastMin: 58, forecastMax: 58 },
  { date: '09/2024', history: null, forecastMin: 65, forecastMax: 70 },
  { date: '01/2025', history: null, forecastMin: 72, forecastMax: 80 },
  { date: '05/2025', history: null, forecastMin: 80, forecastMax: 95 },
];

const PriceForecastWidget = () => {
  return (
    <div style={{
      background: '#fff',
      borderRadius: '16px',
      border: '1px solid #E5E7EB',
      overflow: 'hidden',
      boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
      height: 'auto'
    }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '20px 24px 16px'
      }}>
        <h3 style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '16px',
          fontWeight: 700,
          color: '#111827',
          margin: 0
        }}>
          Dự báo xu hướng giá
          <Info size={14} color="#9CA3AF" style={{ cursor: 'pointer' }} />
        </h3>
        <a href="#" onClick={(e) => e.preventDefault()} style={{
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          fontSize: '12px',
          fontWeight: 500,
          color: '#6B7280',
          textDecoration: 'none',
          transition: 'color 0.2s'
        }}>
          Xem chi tiết dự báo <ArrowRight size={12} />
        </a>
      </div>

      {/* Forecast highlight banner */}
      <div style={{
        margin: '0 16px 16px',
        padding: '16px 20px',
        background: 'linear-gradient(135deg, #ECFDF5 0%, #F0FDF4 50%, #F0FDFA 100%)',
        borderRadius: '12px',
        border: '1px solid #D1FAE5',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Decorative accent */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '4px',
          height: '100%',
          background: 'linear-gradient(180deg, #10B981 0%, #059669 100%)',
          borderRadius: '4px 0 0 4px'
        }} />
        
        <p style={{
          fontSize: '12px',
          color: '#065F46',
          margin: '0 0 8px 0',
          fontWeight: 600,
          letterSpacing: '0.02em',
          textTransform: 'uppercase'
        }}>
          Dự báo 12 tháng tới
        </p>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          marginBottom: '4px'
        }}>
          <div style={{
            width: '32px',
            height: '32px',
            borderRadius: '8px',
            background: 'linear-gradient(135deg, #10B981, #059669)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0
          }}>
            <TrendingUp size={18} color="#fff" />
          </div>
          <span style={{
            fontSize: '26px',
            fontWeight: 800,
            color: '#059669',
            lineHeight: 1,
            letterSpacing: '-0.02em'
          }}>
            9.2% – 12.5%
          </span>
        </div>
        <p style={{
          fontSize: '12px',
          color: '#047857',
          margin: 0,
          fontWeight: 500,
          opacity: 0.8
        }}>
          Khoảng tăng trưởng dự kiến
        </p>
      </div>

      {/* Mini chart */}
      <div style={{ padding: '0 8px', height: 200 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 20, left: -15, bottom: 5 }}>
            <defs>
              <linearGradient id="forecastGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10B981" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#10B981" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="date"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#9CA3AF', fontSize: 10 }}
              dy={8}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#9CA3AF', fontSize: 10 }}
              domain={[0, 100]}
              ticks={[0, 25, 50, 75, 100]}
            />
            <Tooltip
              contentStyle={{
                borderRadius: 10,
                border: '1px solid #E5E7EB',
                boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                fontSize: 12,
                padding: '8px 12px'
              }}
            />
            <ReferenceLine x="05/2024" stroke="#D1D5DB" strokeDasharray="3 3" />
            <Area
              type="monotone"
              dataKey="history"
              stroke="#374151"
              strokeWidth={2}
              fillOpacity={0}
              dot={false}
              activeDot={{ r: 4, fill: '#374151', stroke: '#fff', strokeWidth: 2 }}
              isAnimationActive={false}
            />
            <Area
              type="monotone"
              dataKey="forecastMax"
              stroke="#10B981"
              strokeWidth={1.5}
              strokeDasharray="5 3"
              fill="url(#forecastGradient)"
              isAnimationActive={false}
            />
            <Area
              type="monotone"
              dataKey="forecastMin"
              stroke="#10B981"
              strokeWidth={1.5}
              strokeDasharray="5 3"
              fill="#fff"
              fillOpacity={1}
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '24px',
        padding: '12px 24px 16px',
        borderTop: '1px solid #F3F4F6'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          fontSize: '11px',
          color: '#6B7280',
          fontWeight: 500
        }}>
          <div style={{
            width: '16px',
            height: '2px',
            background: '#374151',
            borderRadius: '1px'
          }} />
          Lịch sử
        </div>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          fontSize: '11px',
          color: '#6B7280',
          fontWeight: 500
        }}>
          <div style={{
            width: '16px',
            height: '0',
            borderBottom: '2px dashed #10B981'
          }} />
          Dự báo
        </div>
      </div>
    </div>
  );
};

export default PriceForecastWidget;
