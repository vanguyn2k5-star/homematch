import React from 'react';
import { usePrediction } from '../../../context/PredictionContext';

const PredictionTabs = () => {
  const { activeTab, setActiveTab } = usePrediction();
  
  const tabs = [
    'Tổng quan',
    'Giá bất động sản',
    'Lượng giao dịch',
    'Nguồn cung',
    'Cho thuê',
    'Dân số & Hạ tầng',
    'Xu hướng tìm kiếm'
  ];

  return (
    <div className="prediction-tabs-wrapper">
      <div className="prediction-tabs">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`prediction-tab ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
  );
};

export default PredictionTabs;
