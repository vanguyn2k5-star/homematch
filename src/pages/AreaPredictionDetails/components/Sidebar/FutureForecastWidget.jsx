import React from 'react';
import { TrendingUp, Home, Droplets, CheckCircle, AlertTriangle } from 'lucide-react';
import { useAreaPrediction } from '../../AreaPredictionDetails';
import './FutureForecastWidget.css';

const FutureForecastWidget = () => {
  const prediction = useAreaPrediction();
  if (!prediction) return null;

  // Calculate growth from forecast array
  let growthString = 'Đang tính...';
  if (prediction.forecast && prediction.forecast.length >= 2) {
    const start = prediction.forecast[0].prediction;
    const end = prediction.forecast[prediction.forecast.length - 1].prediction;
    const pct = ((end - start) / start * 100).toFixed(1);
    growthString = `+${pct}%`;
  }

  const isGoodInvestment = prediction.confidence?.score > 7.5;

  return (
    <div className="apd-block">
      <div className="apd-block-header">
        <h3>Dự báo trong tương lai</h3>
      </div>
      
      <div className="ffw-list-modern">
        <div className="ffw-item-modern">
          <span className="ffw-label-modern"><TrendingUp size={16} className="icon"/> Tăng trưởng giá ({prediction.methodology?.forecastHorizon || '3 năm tới'})</span>
          <span className="ffw-val-modern green">{growthString}</span>
        </div>
        <div className="ffw-item-modern">
          <span className="ffw-label-modern"><Home size={16} className="icon"/> Nhu cầu thuê</span>
          <span className="ffw-val-modern green">{prediction.stats?.rentalYield > 5 ? 'Rất cao' : 'Cao'}</span>
        </div>
        <div className="ffw-item-modern">
          <span className="ffw-label-modern"><Droplets size={16} className="icon"/> Thanh khoản</span>
          <span className="ffw-val-modern green">{prediction.marketIndex?.liquidity > 80 ? 'Cao' : 'Trung bình'}</span>
        </div>
        <div className="ffw-item-modern" style={{ background: 'transparent', border: 'none', padding: '16px 0 0 0', justifyContent: 'center' }}>
          <span className={`ffw-badge-modern ${!isGoodInvestment ? 'warning' : ''}`}>
            {isGoodInvestment ? <CheckCircle size={14} /> : <AlertTriangle size={14} />}
            {isGoodInvestment ? 'Nên đầu tư' : 'Cần theo dõi'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default FutureForecastWidget;
