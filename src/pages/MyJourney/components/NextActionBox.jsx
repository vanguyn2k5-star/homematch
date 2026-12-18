import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, ArrowRight } from 'lucide-react';
import './NextActionBox.css';

const NextActionBox = ({ nextAction }) => {
  const navigate = useNavigate();
  const actionPath = nextAction?.type === 'project'
    ? `/my-projects/${nextAction.entityId}`
    : nextAction?.type === 'order'
      ? `/dashboard/don-mua-dich-vu/${nextAction.entityId}`
      : '/quan-ly-tu-van';
  return (
    <div className="mj-card">
      <h3 className="mj-card-title">Việc tiếp theo của bạn</h3>
      
      <div className="mj-na-content">
        <div className="mj-na-icon-wrap">
          <Home size={20} className="text-blue" />
        </div>
        <div className="mj-na-text">
          <h4 className="mj-na-title">{nextAction?.title || 'Khám phá thêm lựa chọn phù hợp'}</h4>
          <p className="mj-na-desc">{nextAction ? 'Hành động này được đề xuất dựa trên trạng thái nghiệp vụ hiện tại của bạn.' : 'Bạn có thể tiếp tục khám phá bất động sản, thiết kế và dịch vụ trên HomeMatch.'}</p>
        </div>
      </div>
      
      <button className="mj-na-btn" onClick={() => navigate(actionPath)}>{nextAction ? 'Tiếp tục' : 'Khám phá ngay'} <ArrowRight size={14} /></button>
    </div>
  );
};

export default NextActionBox;
