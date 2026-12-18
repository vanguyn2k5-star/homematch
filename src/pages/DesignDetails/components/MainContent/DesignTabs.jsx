import React, { useState } from 'react';
import './DesignTabs.css';

const DesignTabs = ({ design }) => {
  const [activeTab, setActiveTab] = useState('tong-quan');

  const tabs = [
    { id: 'tong-quan', label: 'Tổng quan' },
    { id: 'mat-bang', label: 'Mặt bằng' },
    { id: 'thong-so', label: 'Thông số & Chi phí' },
    { id: 'ho-so', label: 'Hồ sơ thiết kế' },
    { id: 'danh-gia', label: `Đánh giá (${design?.reviews || 0})` },
    { id: 'hoi-dap', label: 'Hỏi đáp' }
  ];

  const handleScrollTo = (id) => {
    setActiveTab(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="dd-v2-tabs-container">
      <ul className="dd-v2-tabs-list">
        {tabs.map((tab) => (
          <li 
            key={tab.id}
            className={`dd-v2-tab-item ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => handleScrollTo(tab.id)}
          >
            {tab.label}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DesignTabs;
