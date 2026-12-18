import React from 'react';
import { Info, Train, Building, DollarSign, Scale, TrendingUp, Road, Map, Building2 } from 'lucide-react';
import { usePrediction } from '../../../context/PredictionContext';

const iconMap = {
  'Train': <Train size={18} />,
  'Building2': <Building2 size={18} />,
  'Road': <Road size={18} />,
  'Map': <Map size={18} />,
  'DollarSign': <DollarSign size={18} />,
  'Scale': <Scale size={18} />,
  'TrendingUp': <TrendingUp size={18} />,
  'Building': <Building size={18} />,
};

const defaultFactors = [
  { icon: 'Train', title: 'Hạ tầng giao thông', desc: 'Tác động tích cực', impact: 'high' },
  { icon: 'Building', title: 'Nguồn cung mới', desc: 'Tác động tích cực', impact: 'high' },
  { icon: 'DollarSign', title: 'Lãi suất ngân hàng', desc: 'Tác động trung tính', impact: 'medium' },
  { icon: 'Scale', title: 'Chính sách pháp lý', desc: 'Tác động tích cực', impact: 'high' },
  { icon: 'TrendingUp', title: 'Tăng trưởng kinh tế', desc: 'Tác động tích cực', impact: 'high' },
];

const KeyFactorsWidget = () => {
  const { currentData } = usePrediction();
  
  const factors = currentData?.keyFactors || defaultFactors;

  return (
    <div className="prediction-widget">
      <div className="widget-header">
        <h3 className="widget-title">
          Yếu tố ảnh hưởng chính
          <Info className="widget-info-icon" />
        </h3>
      </div>

      <div className="key-factors-list">
        {factors.map((factor, index) => (
          <div key={index} className="factor-item" style={{ display: 'flex', alignItems: 'center', marginBottom: '12px', gap: '12px' }}>
            <div className="factor-icon" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '36px', height: '36px', borderRadius: '8px', backgroundColor: '#EFF6FF', color: '#2563EB', flexShrink: 0 }}>
              {iconMap[factor.icon] || <Info size={18} />}
            </div>
            <div style={{ flex: 1 }}>
              <div className="factor-name" style={{ fontSize: '14px', fontWeight: 600, color: '#111827', marginBottom: '2px' }}>{factor.title}</div>
              <div style={{ fontSize: '12px', color: '#6B7280' }}>{factor.desc}</div>
            </div>
            <div className={`factor-effect ${factor.impact === 'high' ? 'positive' : 'neutral'}`} style={{ 
              fontSize: '12px', fontWeight: 500, padding: '4px 8px', borderRadius: '4px',
              backgroundColor: factor.impact === 'high' ? '#ECFDF5' : '#F3F4F6',
              color: factor.impact === 'high' ? '#059669' : '#4B5563'
            }}>
              {factor.impact === 'high' ? 'Tích cực' : 'Trung bình'}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default KeyFactorsWidget;
