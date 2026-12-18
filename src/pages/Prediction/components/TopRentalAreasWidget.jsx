import React from 'react';
import { Home, TrendingUp } from 'lucide-react';
import { usePrediction } from '../../../context/PredictionContext';

const TopRentalAreasWidget = () => {
  const { currentData } = usePrediction();
  
  const areas = currentData?.rentalData?.topAreas || [];

  return (
    <div className="prediction-widget">
      <div className="widget-header">
        <h3 className="widget-title">Khu vực nhu cầu thuê cao nhất</h3>
      </div>
      
      <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {areas.map((area, index) => (
          <div key={area.id} style={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between',
            padding: '16px',
            background: '#F9FAFB',
            borderRadius: '12px',
            border: '1px solid #E5E7EB'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ 
                width: '32px', height: '32px', 
                borderRadius: '50%', 
                background: index === 0 ? '#FEF3C7' : index === 1 ? '#F1F5F9' : '#FFEDD5',
                color: index === 0 ? '#D97706' : index === 1 ? '#64748B' : '#EA580C',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: 'bold', fontSize: '14px'
              }}>
                #{index + 1}
              </div>
              <div>
                <h4 style={{ margin: '0 0 2px 0', fontSize: '15px', fontWeight: 600, color: '#111827' }}>{area.name}</h4>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: '#10B981', fontWeight: 500 }}>
                  <TrendingUp size={12} /> Nhu cầu: {area.demand}
                </div>
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '12px', color: '#6B7280' }}>Tỷ suất</div>
              <div style={{ fontSize: '16px', fontWeight: 700, color: '#0A192F' }}>{area.yield}%</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopRentalAreasWidget;
