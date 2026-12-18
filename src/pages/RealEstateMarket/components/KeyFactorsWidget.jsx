import React from 'react';
import { Info, Train, Building, DollarSign, Scale, TrendingUp } from 'lucide-react';

const factors = [
  { icon: <Train size={18} />, name: 'Hạ tầng giao thông', effect: 'Tác động tích cực', type: 'positive' },
  { icon: <Building size={18} />, name: 'Nguồn cung mới', effect: 'Tác động tích cực', type: 'positive' },
  { icon: <DollarSign size={18} />, name: 'Lãi suất ngân hàng', effect: 'Tác động trung tính', type: 'neutral' },
  { icon: <Scale size={18} />, name: 'Chính sách pháp lý', effect: 'Tác động tích cực', type: 'positive' },
  { icon: <TrendingUp size={18} />, name: 'Tăng trưởng kinh tế', effect: 'Tác động tích cực', type: 'positive' },
];

const KeyFactorsWidget = () => {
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
          <div key={index} className="factor-item">
            <div className="factor-icon">
              {factor.icon}
            </div>
            <div className="factor-name">{factor.name}</div>
            <div className={`factor-effect ${factor.type}`}>
              {factor.effect}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default KeyFactorsWidget;
