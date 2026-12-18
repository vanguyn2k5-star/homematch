import React from 'react';
import './Stats.css';
import { CheckCircle } from 'lucide-react';

const UserClosedIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4B5563" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 21v-2a4 4 0 0 0-4-4H10a4 4 0 0 0-4 4v2 z" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const PuzzleIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4B5563" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{transform: 'rotate(-45deg)'}}>
    <path d="M7 8h3a2 2 0 0 0 4 0h3v12h-3a2 2 0 0 1-4 0h-3z"/>
  </svg>
);

const UserTieIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4B5563" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 21v-2a4 4 0 0 0-4-4H10a4 4 0 0 0-4 4v2 z" />
    <circle cx="12" cy="7" r="4" />
    <path d="M10 15 l2 4 l2 -4" />
    <path d="M12 15 v6" />
  </svg>
);

const Stats = () => {
  const stats = [
    { id: 1, value: '10.000+', label: 'Khách hàng tin tưởng', icon: <UserClosedIcon /> },
    { id: 2, value: '1.000+', label: 'Mẫu thiết kế đa dạng', icon: <PuzzleIcon /> },
    { id: 3, value: '500+', label: 'Kiến trúc sư đồng hành', icon: <UserTieIcon /> },
    { id: 4, value: '98%', label: 'Khách hàng hài lòng', icon: <CheckCircle size={32} strokeWidth={1.8} color="#4B5563"/> },
  ];

  return (
    <section className="stats-section">
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat) => (
            <div key={stat.id} className="stat-item">
              <div className="stat-icon-wrapper">
                {stat.icon}
              </div>
              <div className="stat-info">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
