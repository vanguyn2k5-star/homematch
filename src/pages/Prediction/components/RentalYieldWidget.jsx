import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { usePrediction } from '../../../context/PredictionContext';

const RentalYieldWidget = () => {
  const { currentData } = usePrediction();
  
  const data = currentData?.rentalData?.yieldHistory || [];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div style={{ background: '#fff', padding: '12px', border: '1px solid #E5E7EB', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
          <p style={{ margin: '0 0 8px 0', fontWeight: 600, color: '#111827' }}>Năm {label}</p>
          <p style={{ margin: 0, color: '#10B981', fontSize: '14px' }}>
            Tỷ suất lợi nhuận: <span style={{ fontWeight: 600 }}>{payload[0].value}%</span>
          </p>
          <p style={{ margin: '4px 0 0 0', color: '#6B7280', fontSize: '14px' }}>
            Lãi suất ngân hàng: <span style={{ fontWeight: 600 }}>{payload[1].value}%</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="prediction-widget">
      <div className="widget-header">
        <h3 className="widget-title">Tỷ suất sinh lời cho thuê vs Lãi suất NH</h3>
      </div>
      
      <div className="chart-container" style={{ height: '300px', marginTop: '20px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
            <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} tickFormatter={(val) => `${val}%`} />
            <Tooltip content={<CustomTooltip />} />
            <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: '13px' }} />
            <Line type="monotone" dataKey="yield" name="Lợi nhuận cho thuê" stroke="#10B981" strokeWidth={3} dot={{ r: 4, fill: '#10B981', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
            <Line type="monotone" dataKey="bankRate" name="Lãi suất tiền gửi" stroke="#9CA3AF" strokeWidth={2} strokeDasharray="5 5" dot={{ r: 3, fill: '#9CA3AF' }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default RentalYieldWidget;
