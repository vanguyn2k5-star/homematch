import React from 'react';
import { Home, DollarSign, Users } from 'lucide-react';
import { useAppContext } from '../../../context/AppContext';
import './JourneyUserInfo.css';

const JourneyUserInfo = ({ summary = {}, loading }) => {
  const { user } = useAppContext();
  const isAuthenticated = Boolean(localStorage.getItem('hm_token'));
  const completedSteps = summary.completedSteps || 0;
  const currentStep = Math.min(9, completedSteps + 1);
  const name = isAuthenticated ? (user?.name || user?.FullName || 'bạn') : 'bạn';
  const avatar = isAuthenticated && (user?.avatar || user?.AvatarUrl)
    ? (user.avatar || `http://localhost:5000${user.AvatarUrl}`)
    : '/avatars/anime_1.jpg';
  return (
    <div className="mj-card mj-user-card">
      <div className="mj-ui-left">
        <img src={avatar} alt={name} className="mj-ui-avatar" />
        <div className="mj-ui-text">
          <h3 className="mj-ui-greeting">Xin chào, {name}</h3>
          <p className="mj-ui-progress">{loading ? 'Đang tải hành trình...' : `Hành trình của bạn đang ở bước ${currentStep}/9`}</p>
        </div>
      </div>
      
      <div className="mj-ui-right">
        <div className="mj-ui-meta">
          <div className="mj-ui-meta-icon"><Home size={12} className="text-blue" /></div>
          <span className="mj-ui-meta-label">Mục tiêu của bạn:</span>
          <span className="mj-ui-meta-value">{isAuthenticated ? (user?.journeyGoal || user?.goal || 'Chưa cập nhật') : 'Chưa cập nhật'}</span>
        </div>
        
        <div className="mj-ui-meta">
          <div className="mj-ui-meta-icon"><DollarSign size={12} className="text-blue" /></div>
          <span className="mj-ui-meta-label">Ngân sách:</span>
          <span className="mj-ui-meta-value">{isAuthenticated ? (user?.budget || user?.Budget || 'Chưa cập nhật') : 'Chưa cập nhật'}</span>
        </div>
        
        <div className="mj-ui-meta">
          <div className="mj-ui-meta-icon"><Users size={12} className="text-blue" /></div>
          <span className="mj-ui-meta-label">Gia đình:</span>
          <span className="mj-ui-meta-value">{isAuthenticated ? (user?.familySize || user?.FamilySize || 'Chưa cập nhật') : 'Chưa cập nhật'}</span>
        </div>
      </div>
    </div>
  );
};

export default JourneyUserInfo;
