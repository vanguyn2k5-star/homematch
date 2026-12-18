import React, { useState } from 'react';
import './AreaTabs.css';

const AreaTabs = () => {
  const [activeTab, setActiveTab] = useState('tong-quan');

  const tabs = [
    { id: 'tong-quan', label: 'Tổng quan' },
    { id: 'thi-truong', label: 'Thị trường' },
    { id: 'tien-ich', label: 'Tiện ích' },
    { id: 'bat-dong-san', label: 'Bất động sản' },
    { id: 'du-doan', label: 'Dự đoán tương lai' },
    { id: 'y-kien', label: 'Ý kiến chuyên gia' }
  ];

  return (
    <div className="area-tabs">
      {tabs.map(tab => (
        <button 
          key={tab.id}
          className={`area-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
          onClick={() => setActiveTab(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default AreaTabs;
