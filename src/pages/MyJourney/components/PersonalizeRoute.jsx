import React from 'react';
import { ClipboardCheck, ArrowRight } from 'lucide-react';
import './PersonalizeRoute.css';
import { useNavigate } from 'react-router-dom';

const PersonalizeRoute = () => {
  const navigate = useNavigate();
  return (
    <div className="mj-card mj-pr-card">
      <div className="mj-pr-icon-wrap">
        <ClipboardCheck size={24} className="text-blue" />
      </div>
      <div className="mj-pr-content">
        <h3 className="mj-pr-title">Lộ trình cá nhân hóa</h3>
        <p className="mj-pr-desc">Bạn muốn điều chỉnh lại nhu cầu hoặc ngân sách? HomeMatch sẽ cập nhật lộ trình phù hợp hơn.</p>
        <button className="mj-pr-btn" onClick={() => navigate('/find-my-home')}>Điều chỉnh nhu cầu <ArrowRight size={14} /></button>
      </div>
    </div>
  );
};

export default PersonalizeRoute;
