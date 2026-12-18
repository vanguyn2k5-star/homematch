import React, { useState } from 'react';
import { ComposedChart, Area, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Info } from 'lucide-react';

const data = [
  { date: '05/2023', avg: 39.5, min: 30.2, max: 46.8 },
  { date: '06/2023', avg: 42.1, min: 29.8, max: 51.2 },
  { date: '07/2023', avg: 44.5, min: 30.0, max: 54.6 },
  { date: '08/2023', avg: 45.2, min: 30.5, max: 52.8 },
  { date: '09/2023', avg: 46.8, min: 30.1, max: 55.4 },
  { date: '10/2023', avg: 48.5, min: 30.8, max: 57.2 },
  { date: '11/2023', avg: 50.1, min: 31.5, max: 59.8 },
  { date: '12/2023', avg: 48.9, min: 31.9, max: 57.5 },
  { date: '01/2024', avg: 50.5, min: 32.1, max: 56.8 },
  { date: '02/2024', avg: 51.8, min: 32.5, max: 59.4 },
  { date: '03/2024', avg: 52.6, min: 32.8, max: 61.2 },
  { date: '04/2024', avg: 53.2, min: 32.5, max: 60.5 },
  { date: '05/2024', avg: 53.0, min: 32.4, max: 60.8 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: 'rgba(15, 23, 42, 0.95)',
        backdropFilter: 'blur(8px)',
        borderRadius: '12px',
        padding: '14px 18px',
        border: '1px solid rgba(255,255,255,0.1)',
        boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
        minWidth: '160px'
      }}>
        <p style={{ fontSize: '12px', color: '#94A3B8', margin: '0 0 10px 0', fontWeight: 600 }}>
          {label}
        </p>
        {payload.map((entry, index) => {
          const labels = { avg: 'Trung bình', min: 'Thấp nhất', max: 'Cao nhất' };
          return (
            <div key={index} style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '16px',
              marginBottom: index < payload.length - 1 ? '6px' : 0
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: entry.color
                }} />
                <span style={{ fontSize: '12px', color: '#CBD5E1' }}>
                  {labels[entry.dataKey] || entry.dataKey}
                </span>
              </div>
              <span style={{ fontSize: '13px', color: '#fff', fontWeight: 700 }}>
                {entry.value} tr/m²
              </span>
            </div>
          );
        })}
      </div>
    );
  }
  return null;
};

const PriceTrendChartWidget = () => {
  const [activeTab, setActiveTab] = useState('Biểu đồ giá');
  const [activeTime, setActiveTime] = useState('1 năm');

  const tabs = ['Biểu đồ giá', 'Chỉ số giá', 'Tỷ lệ hấp thụ'];
  const times = ['6 tháng', '1 năm', '2 năm', '5 năm'];

  return (
    <div className="price-trend-widget">
      {/* Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px'
      }}>
        <h2 style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '18px',
          fontWeight: 700,
          color: '#111827',
          margin: 0
        }}>
          Xu hướng giá bất động sản
          <Info size={16} color="#9CA3AF" style={{ cursor: 'pointer' }} />
        </h2>
      </div>

      {/* Controls */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '28px'
      }}>
        {/* Tab switcher */}
        <div style={{
          display: 'flex',
          gap: '2px',
          background: '#F1F5F9',
          borderRadius: '10px',
          padding: '3px'
        }}>
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: '8px 18px',
                borderRadius: '8px',
                border: 'none',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer',
                background: activeTab === tab ? '#0F172A' : 'transparent',
                color: activeTab === tab ? '#fff' : '#64748B',
                transition: 'all 0.25s ease',
                boxShadow: activeTab === tab ? '0 2px 8px rgba(15,23,42,0.2)' : 'none'
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Time switcher */}
        <div style={{
          display: 'flex',
          gap: '2px',
          background: '#F1F5F9',
          borderRadius: '10px',
          padding: '3px'
        }}>
          {times.map(time => (
            <button
              key={time}
              onClick={() => setActiveTime(time)}
              style={{
                padding: '8px 16px',
                borderRadius: '8px',
                border: 'none',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer',
                background: activeTime === time ? '#0F172A' : 'transparent',
                color: activeTime === time ? '#fff' : '#64748B',
                transition: 'all 0.25s ease',
                boxShadow: activeTime === time ? '0 2px 8px rgba(15,23,42,0.2)' : 'none'
              }}
            >
              {time}
            </button>
          ))}
        </div>
      </div>

      {/* Y-axis label */}
      <div style={{
        fontSize: '11px',
        color: '#94A3B8',
        marginBottom: '4px',
        fontWeight: 500,
        letterSpacing: '0.02em'
      }}>
        Triệu/m²
      </div>

      {/* Chart */}
      <div style={{ height: '340px', width: '100%' }}>
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ top: 10, right: 16, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="avgGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.12} />
                <stop offset="100%" stopColor="#3B82F6" stopOpacity={0.01} />
              </linearGradient>
              <linearGradient id="rangeGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#94A3B8" stopOpacity={0.06} />
                <stop offset="100%" stopColor="#94A3B8" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="none"
              vertical={false}
              stroke="#F1F5F9"
              strokeWidth={1}
            />
            <XAxis
              dataKey="date"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#94A3B8', fontSize: 11, fontWeight: 500 }}
              dy={12}
              interval={1}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#94A3B8', fontSize: 11, fontWeight: 500 }}
              domain={[0, 70]}
              ticks={[0, 10, 20, 30, 40, 50, 60, 70]}
            />
            <Tooltip
              content={<CustomTooltip />}
              cursor={{
                stroke: '#CBD5E1',
                strokeWidth: 1,
                strokeDasharray: '4 4'
              }}
            />

            {/* Fill between avg line and bottom */}
            <Area
              type="monotone"
              dataKey="avg"
              stroke="none"
              fillOpacity={1}
              fill="url(#avgGradient)"
              isAnimationActive={false}
            />

            {/* Max line - dashed red */}
            <Line
              type="monotone"
              dataKey="max"
              stroke="#F43F5E"
              strokeWidth={2}
              strokeDasharray="6 4"
              dot={false}
              activeDot={{
                r: 5,
                fill: '#F43F5E',
                stroke: '#fff',
                strokeWidth: 2,
                style: { filter: 'drop-shadow(0 2px 4px rgba(244,63,94,0.3))' }
              }}
              isAnimationActive={false}
            />

            {/* Avg line - solid blue */}
            <Line
              type="monotone"
              dataKey="avg"
              stroke="#3B82F6"
              strokeWidth={2.5}
              dot={false}
              activeDot={{
                r: 6,
                fill: '#3B82F6',
                stroke: '#fff',
                strokeWidth: 3,
                style: { filter: 'drop-shadow(0 2px 6px rgba(59,130,246,0.4))' }
              }}
              isAnimationActive={false}
            />

            {/* Min line - dashed green */}
            <Line
              type="monotone"
              dataKey="min"
              stroke="#10B981"
              strokeWidth={2}
              strokeDasharray="6 4"
              dot={false}
              activeDot={{
                r: 5,
                fill: '#10B981',
                stroke: '#fff',
                strokeWidth: 2,
                style: { filter: 'drop-shadow(0 2px 4px rgba(16,185,129,0.3))' }
              }}
              isAnimationActive={false}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '32px',
        marginTop: '20px',
        paddingTop: '16px',
        borderTop: '1px solid #F1F5F9'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            width: '24px',
            height: '3px',
            background: '#3B82F6',
            borderRadius: '2px'
          }} />
          <span style={{ fontSize: '12px', color: '#475569', fontWeight: 600 }}>Giá trung bình</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            width: '24px',
            height: '0',
            borderBottom: '2.5px dashed #10B981'
          }} />
          <span style={{ fontSize: '12px', color: '#475569', fontWeight: 600 }}>Giá thấp nhất</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            width: '24px',
            height: '0',
            borderBottom: '2.5px dashed #F43F5E'
          }} />
          <span style={{ fontSize: '12px', color: '#475569', fontWeight: 600 }}>Giá cao nhất</span>
        </div>
      </div>
    </div>
  );
};

export default PriceTrendChartWidget;
