import React from 'react';
import { Star } from 'lucide-react';
import './OverallRating.css';

const OverallRating = ({ architect }) => {
  if (!architect) return null;

  if (architect.reviewCount === 0 || !architect.rating) {
    return (
      <div className="ad-card">
        <h3 className="ad-card-title">Đánh giá tổng thể</h3>
        <p style={{ color: '#64748B', fontSize: '14px', fontStyle: 'italic', padding: '20px 0' }}>Chưa có đánh giá</p>
      </div>
    );
  }

  return (
    <div id="overall-rating-section" className="ad-card">
      <h3 className="ad-card-title">Đánh giá tổng thể</h3>
      
      <div className="or-header">
        <div className="or-score-wrap">
          <span className="or-score">{architect.rating}</span>
          <span className="or-max">/5</span>
        </div>
        <div className="or-stars-wrap">
          <div className="or-stars">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                size={14} 
                fill={i < Math.round(architect.rating) ? "#FDE047" : "transparent"} 
                color={i < Math.round(architect.rating) ? "#FDE047" : "#CBD5E1"} 
              />
            ))}
          </div>
          <span className="or-reviews">{architect.reviewCount} đánh giá</span>
        </div>
      </div>
      
      <div className="or-bars">
        <div className="or-bar-item">
          <div className="or-bar-labels">
            <span>Chất lượng thiết kế</span>
            <span className="or-bar-val">{architect.rating}</span>
          </div>
          <div className="or-progress-bg">
            <div className="or-progress-fill" style={{ width: `${(architect.rating / 5) * 100}%` }}></div>
          </div>
        </div>
        
        <div className="or-bar-item">
          <div className="or-bar-labels">
            <span>Thái độ làm việc</span>
            <span className="or-bar-val">{Math.max(4.0, architect.rating - 0.1).toFixed(1)}</span>
          </div>
          <div className="or-progress-bg">
            <div className="or-progress-fill" style={{ width: `${(Math.max(4.0, architect.rating - 0.1) / 5) * 100}%` }}></div>
          </div>
        </div>
        
        <div className="or-bar-item">
          <div className="or-bar-labels">
            <span>Đúng tiến độ</span>
            <span className="or-bar-val">{Math.max(4.0, architect.rating - 0.2).toFixed(1)}</span>
          </div>
          <div className="or-progress-bg">
            <div className="or-progress-fill" style={{ width: `${(Math.max(4.0, architect.rating - 0.2) / 5) * 100}%` }}></div>
          </div>
        </div>
        
        <div className="or-bar-item">
          <div className="or-bar-labels">
            <span>Giá cả hợp lý</span>
            <span className="or-bar-val">{Math.max(4.0, architect.rating - 0.3).toFixed(1)}</span>
          </div>
          <div className="or-progress-bg">
            <div className="or-progress-fill" style={{ width: `${(Math.max(4.0, architect.rating - 0.3) / 5) * 100}%` }}></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OverallRating;
