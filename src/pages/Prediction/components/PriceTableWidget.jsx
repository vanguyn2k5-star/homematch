import React from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';
import { usePrediction } from '../../../context/PredictionContext';

const PriceTableWidget = () => {
  const { currentData } = usePrediction();
  
  const areas = currentData?.potentialAreas || [];

  return (
    <div className="prediction-widget">
      <div className="widget-header">
        <h3 className="widget-title">Bảng giá chi tiết các khu vực</h3>
      </div>
      
      <div className="price-table-container" style={{ overflowX: 'auto', marginTop: '16px' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #E5E7EB', color: '#6B7280', fontSize: '13px', textTransform: 'uppercase' }}>
              <th style={{ padding: '12px 16px', fontWeight: 600 }}>Khu vực</th>
              <th style={{ padding: '12px 16px', fontWeight: 600 }}>Loại</th>
              <th style={{ padding: '12px 16px', fontWeight: 600, textAlign: 'right' }}>Giá (Tr/m²)</th>
              <th style={{ padding: '12px 16px', fontWeight: 600, textAlign: 'right' }}>Tăng trưởng</th>
              <th style={{ padding: '12px 16px', fontWeight: 600, textAlign: 'center' }}>Đánh giá</th>
            </tr>
          </thead>
          <tbody>
            {areas.map((area) => (
              <tr key={area.id} style={{ borderBottom: '1px solid #F3F4F6' }}>
                <td style={{ padding: '16px', fontWeight: 500, color: '#111827' }}>{area.name}</td>
                <td style={{ padding: '16px', color: '#4B5563', fontSize: '14px' }}>{area.type}</td>
                <td style={{ padding: '16px', fontWeight: 600, color: '#111827', textAlign: 'right' }}>{area.price.toFixed(1)}</td>
                <td style={{ padding: '16px', textAlign: 'right' }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: area.growth >= 0 ? '#10B981' : '#EF4444', fontWeight: 500 }}>
                    {area.growth >= 0 ? <ArrowUp size={14} /> : <ArrowDown size={14} />}
                    {Math.abs(area.growth)}%
                  </div>
                </td>
                <td style={{ padding: '16px', textAlign: 'center' }}>
                  <span style={{ 
                    display: 'inline-block',
                    padding: '4px 12px', 
                    borderRadius: '9999px', 
                    fontSize: '12px',
                    fontWeight: 600,
                    backgroundColor: area.potential >= 90 ? '#ECFDF5' : '#FEF3C7',
                    color: area.potential >= 90 ? '#10B981' : '#D97706'
                  }}>
                    {area.potential}/100
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PriceTableWidget;
