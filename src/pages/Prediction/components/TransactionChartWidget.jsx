import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { usePrediction } from '../../../context/PredictionContext';

const TransactionChartWidget = () => {
  const { currentData } = usePrediction();
  
  const data = currentData?.transactions || [];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div style={{ background: '#fff', padding: '12px', border: '1px solid #E5E7EB', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
          <p style={{ margin: '0 0 8px 0', fontWeight: 600, color: '#111827' }}>{label}</p>
          <p style={{ margin: 0, color: '#0A192F', fontSize: '14px' }}>
            Lượng giao dịch: <span style={{ fontWeight: 600 }}>{payload[0].value}</span>
          </p>
          <p style={{ margin: '4px 0 0 0', color: '#D97706', fontSize: '14px' }}>
            Giá trị (Tỷ VNĐ): <span style={{ fontWeight: 600 }}>{payload[1].value}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="prediction-widget">
      <div className="widget-header">
        <h3 className="widget-title">Lượng giao dịch qua các quý</h3>
      </div>
      
      <div className="chart-container" style={{ height: '350px', marginTop: '20px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
            <XAxis dataKey="quarter" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} dy={10} />
            <YAxis yAxisId="left" orientation="left" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
            <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: '#F3F4F6' }} />
            <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: '13px', paddingBottom: '10px' }} />
            <Bar yAxisId="left" dataKey="volume" name="Lượng giao dịch (căn/nền)" fill="#0A192F" radius={[4, 4, 0, 0]} barSize={32} />
            <Bar yAxisId="right" dataKey="value" name="Giá trị (Tỷ VNĐ)" fill="#D97706" radius={[4, 4, 0, 0]} barSize={32} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default TransactionChartWidget;
