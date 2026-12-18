import React, { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer  } from 'recharts';
import { Info } from 'lucide-react';
import { usePrediction } from '../../../context/PredictionContext';

const PriceChartWidget = () => {
  const { currentData, timeRange, setTimeRange } = usePrediction();

  const chartData = useMemo(() => {
    if (!currentData) return [];
    
    // Merge history and forecast based on year
    const merged = {};
    currentData.history.forEach(h => {
      merged[h.year] = { year: h.year, history: h.history || h.price, prediction: null };
    });
    
    currentData.forecast.forEach(f => {
      if (merged[f.year]) {
        merged[f.year].prediction = f.prediction || f.price;
      } else {
        merged[f.year] = { year: f.year, history: null, prediction: f.prediction || f.price };
      }
    });

    const result = Object.values(merged).sort((a, b) => parseInt(a.year) - parseInt(b.year));
    
    // Filter based on timeRange (mock implementation)
    if (timeRange === '1y') {
      return result.filter(item => parseInt(item.year) <= 2026 && parseInt(item.year) >= 2024);
    } else if (timeRange === '3y') {
      return result.filter(item => parseInt(item.year) <= 2028 && parseInt(item.year) >= 2023);
    }
    
    return result; // 5y or all
  }, [currentData, timeRange]);

  const currentPrice = currentData?.stats?.averagePrice || 0;
  const maxPredictionObj = currentData?.forecast?.[currentData.forecast.length - 1];
  const maxPrediction = maxPredictionObj ? (maxPredictionObj.prediction || maxPredictionObj.price || 0) : 0;
  const growth = currentPrice ? ((maxPrediction - currentPrice) / currentPrice * 100).toFixed(1) : 0;
  
  const currentYear = new Date().getFullYear().toString();
  const maxYear = currentData?.forecast?.[currentData.forecast.length - 1]?.year || '';

  return (
    <div className="prediction-widget">
      <div className="widget-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
        <h3 className="widget-title" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '18px', fontWeight: 700, color: '#111827', margin: 0 }}>
          Dự đoán giá bất động sản ({currentData?.name})
          <Info size={16} color="#9CA3AF" />
        </h3>
        <select 
          className="widget-select" 
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid #E5E7EB', backgroundColor: '#fff', color: '#374151', fontSize: '13px', fontWeight: 500, outline: 'none', cursor: 'pointer' }}
        >
          <option value="5y">5 năm tới</option>
          <option value="3y">3 năm tới</option>
          <option value="1y">1 năm tới</option>
        </select>
      </div>

      <div className="chart-legend" style={{ display: 'flex', gap: '32px', margin: '0 0 32px 32px', alignItems: 'center' }}>
        <div className="legend-item" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#4B5563', fontWeight: 500 }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ width: '24px', height: '2px', background: '#2563EB', position: 'relative' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#2563EB', position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}></div>
            </div>
          </div>
          Giá trung bình (triệu/m²)
        </div>
        <div className="legend-item" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#4B5563', fontWeight: 500 }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ width: '24px', height: '2px', borderBottom: '2px dashed #D97706', position: 'relative' }}>
            </div>
          </div>
          Dự đoán
        </div>
      </div>

      <div className="chart-container" style={{ height: 280, marginTop: 20 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 20, right: 30, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
            <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} domain={[0, 'auto']} />
            <Tooltip
              contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
              itemStyle={{ color: '#111827', fontWeight: 600 }}
              formatter={(value, name) => [`${value} triệu/m²`, name === 'history' ? 'Thực tế' : 'Dự đoán']}
              labelFormatter={(label) => `Năm ${label}`}
            />

            {/* Historical Line */}
            <Line
              type="monotone"
              dataKey="history"
              name="history"
              stroke="#2563EB"
              strokeWidth={2}
              dot={{ r: 4.5, fill: '#2563EB', strokeWidth: 0 }}
              activeDot={{ r: 6 }}
              isAnimationActive={false}
              connectNulls
              label={{ position: 'top', fill: '#374151', fontSize: 13, dy: -12, fontWeight: 600 }}
            />

            {/* Prediction Line */}
            <Line
              type="monotone"
              dataKey="prediction"
              name="prediction"
              stroke="#D97706"
              strokeWidth={1.5}
              strokeDasharray="5 5"
              dot={{ r: 4.5, fill: '#fff', stroke: '#D97706', strokeWidth: 2 }}
              activeDot={{ r: 6 }}
              isAnimationActive={false}
              connectNulls
              label={{ position: 'top', fill: '#374151', fontSize: 13, dy: -12, fontWeight: 600 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-bottom-stats" style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #F3F4F6', paddingTop: '24px', marginTop: '32px' }}>
        <div className="cb-stat" style={{ flex: 1, paddingRight: '24px', borderRight: '1px solid #F3F4F6' }}>
          <p style={{ fontSize: '13px', color: '#6B7280', margin: '0 0 8px 0' }}>Giá hiện tại ({currentYear})</p>
          <h4 style={{ fontSize: '28px', fontWeight: 700, color: '#111827', margin: 0 }}>{currentPrice} <span style={{ fontSize: '14px', fontWeight: 500, color: '#6B7280' }}>triệu/m²</span></h4>
        </div>
        <div className="cb-stat" style={{ flex: 1, padding: '0 24px', borderRight: '1px solid #F3F4F6' }}>
          <p style={{ fontSize: '13px', color: '#6B7280', margin: '0 0 8px 0' }}>Dự đoán ({maxYear})</p>
          <h4 style={{ fontSize: '28px', fontWeight: 700, color: '#111827', margin: 0 }}>{maxPrediction} <span style={{ fontSize: '14px', fontWeight: 500, color: '#6B7280' }}>triệu/m²</span></h4>
        </div>
        <div className="cb-stat highlight" style={{ flex: 1, paddingLeft: '24px' }}>
          <p style={{ fontSize: '13px', color: '#6B7280', margin: '0 0 8px 0' }}>Tăng trưởng dự kiến</p>
          <h4 className={growth >= 0 ? "text-green" : "text-red"} style={{ fontSize: '28px', fontWeight: 700, color: growth >= 0 ? '#10B981' : '#EF4444', margin: 0 }}>{growth > 0 ? '+' : ''}{growth}% <span style={{ fontSize: '13px', fontWeight: 500, color: '#6B7280' }}>so với hiện tại</span></h4>
        </div>
      </div>
    </div>
  );
};

export default PriceChartWidget;
