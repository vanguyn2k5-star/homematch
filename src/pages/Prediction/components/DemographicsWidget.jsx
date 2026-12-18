import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { usePrediction } from '../../../context/PredictionContext';

const DemographicsWidget = () => {
  const { currentData } = usePrediction();
  
  const data = currentData?.demographics || [];

  const COLORS = ['#0A192F', '#D97706', '#10B981', '#9CA3AF'];

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div style={{ background: '#fff', padding: '12px', border: '1px solid #E5E7EB', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
          <p style={{ margin: '0 0 4px 0', fontWeight: 600, color: '#111827' }}>{payload[0].name}</p>
          <p style={{ margin: 0, color: payload[0].payload.fill, fontWeight: 700 }}>
            {payload[0].value}%
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="prediction-widget">
      <div className="widget-header">
        <h3 className="widget-title">Nhân khẩu học người tìm kiếm</h3>
      </div>
      
      <div className="chart-container" style={{ height: '300px', marginTop: '20px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="45%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={2}
              dataKey="percentage"
              nameKey="group"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '13px' }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default DemographicsWidget;
