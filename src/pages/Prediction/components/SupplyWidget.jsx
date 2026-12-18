import React from 'react';
import { Info, ChevronDown } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { usePrediction } from '../../../context/PredictionContext';

const data = [
  { name: 'Căn hộ chung cư', value: 56, count: '25,612', color: '#1E40AF' },
  { name: 'Nhà phố / Biệt thự', value: 24, count: '10,958', color: '#92400E' },
  { name: 'Đất nền', value: 15, count: '6,845', color: '#D97706' },
  { name: 'Khác', value: 5, count: '2,263', color: '#CBD5E1' },
];

const SupplyWidget = () => {
  const { currentData, timeRange, setTimeRange } = usePrediction();
  
  // Calculate total supply from mock data
  const totalSupply = currentData?.supplyDemand?.reduce((acc, curr) => acc + curr.supply, 0) * 100 || 45678;

  return (
    <div className="prediction-widget" style={{ background: '#fff', borderRadius: '16px', border: '1px solid #E5E7EB', padding: '24px', boxShadow: '0 4px 20px rgba(0,0,0,0.03)' }}>
      {/* Header */}
      <div className="widget-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h3 className="widget-title" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '18px', fontWeight: 700, color: '#111827', margin: 0 }}>
          Nguồn cung ({currentData?.name})
          <Info size={16} color="#9CA3AF" />
        </h3>
        <div style={{ position: 'relative' }}>
          <select 
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            style={{ appearance: 'none', border: '1px solid #E5E7EB', borderRadius: '8px', padding: '6px 28px 6px 12px', fontSize: '13px', color: '#374151', background: '#fff', outline: 'none', fontWeight: 500, cursor: 'pointer' }}
          >
            <option value="5y">5 năm tới</option>
            <option value="3y">3 năm tới</option>
            <option value="1y">1 năm tới</option>
          </select>
          <ChevronDown size={14} color="#6B7280" style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
        </div>
      </div>

      {/* Total Supply */}
      <div className="supply-total" style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '32px', fontWeight: 800, color: '#111827', margin: 0, display: 'flex', alignItems: 'baseline' }}>
          {totalSupply.toLocaleString()} <span style={{ fontSize: '16px', fontWeight: 600, color: '#4B5563', marginLeft: '6px' }}>sản phẩm</span>
        </h2>
        <p style={{ fontSize: '13px', color: '#6B7280', margin: '4px 0 0 0' }}>Tổng nguồn cung dự kiến</p>
      </div>

      {/* Chart and Legend */}
      <div className="supply-chart-section" style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
        {/* Donut Chart */}
        <div className="supply-pie" style={{ width: '130px', height: '130px', flexShrink: 0 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                innerRadius={42}
                outerRadius={65}
                paddingAngle={4}
                cornerRadius={6}
                dataKey="value"
                stroke="none"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div className="supply-legend" style={{ display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 }}>
          {data.map((item, index) => (
            <div key={index} className="s-legend-item" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '13px' }}>
              <div className="sl-name" style={{ display: 'flex', alignItems: 'center', color: '#374151', fontWeight: 600 }}>
                <span className="sl-color" style={{ width: '10px', height: '10px', borderRadius: '50%', background: item.color, marginRight: '10px', flexShrink: 0 }}></span>
                {item.name}
              </div>
              <div className="sl-vals" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span className="sl-pct" style={{ fontWeight: 600, color: '#111827', width: '32px', textAlign: 'right' }}>{item.value}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Stats Grid */}
      <div className="chart-bottom-stats" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', borderTop: '1px solid #F3F4F6', marginTop: '24px', paddingTop: '24px' }}>
        <div className="cb-stat highlight">
          <p style={{ fontSize: '13px', color: '#6B7280', margin: '0 0 4px 0', fontWeight: 500 }}>So với hiện tại</p>
          <h4 className="text-green" style={{ fontSize: '20px', fontWeight: 700, color: '#10B981', margin: 0 }}>+22.4%</h4>
          <span className="cb-mini-sub" style={{ fontSize: '12px', color: '#6B7280', display: 'block', marginTop: '4px' }}>Tăng trưởng nguồn cung</span>
        </div>
        <div className="cb-stat">
          <p style={{ fontSize: '13px', color: '#6B7280', margin: '0 0 4px 0', fontWeight: 500 }}>Đỉnh cung</p>
          <h4 className="text-green" style={{ fontSize: '20px', fontWeight: 700, color: '#10B981', margin: 0 }}>2027</h4>
          <span className="cb-mini-sub" style={{ fontSize: '12px', color: '#6B7280', display: 'block', marginTop: '4px' }}>Dự kiến đạt đỉnh</span>
        </div>
      </div>
    </div>
  );
};

export default SupplyWidget;
