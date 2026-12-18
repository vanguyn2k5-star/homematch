import React from 'react';
import { ShieldCheck, CheckCircle2, Lock, Users, Sparkles } from 'lucide-react';
import './CommitmentBanner.css';

const CommitmentBanner = () => {
  return (
    <div className="dc-commit">
      <div className="dc-commit-head">
        <div className="dc-commit-icon-main">
          <ShieldCheck size={24} />
        </div>
        <h3 className="dc-commit-title">Cam kết từ HomeMatch</h3>
      </div>
      
      <div className="dc-commit-grid">
        <div className="dc-commit-item">
          <div className="dc-commit-icon"><CheckCircle2 size={16} /></div>
          <div className="dc-commit-info">
            <h4>Tư vấn miễn phí</h4>
            <p>Hoàn toàn miễn phí, không ràng buộc.</p>
          </div>
        </div>
        
        <div className="dc-commit-item">
          <div className="dc-commit-icon"><Lock size={16} /></div>
          <div className="dc-commit-info">
            <h4>Bảo mật thông tin</h4>
            <p>Cam kết bảo mật tuyệt đối thông tin của bạn.</p>
          </div>
        </div>
        
        <div className="dc-commit-item">
          <div className="dc-commit-icon"><Users size={16} /></div>
          <div className="dc-commit-info">
            <h4>KTS chuyên môn cao</h4>
            <p>Đội ngũ KTS giàu kinh nghiệm và tận tâm.</p>
          </div>
        </div>
        
        <div className="dc-commit-item">
          <div className="dc-commit-icon"><Sparkles size={16} /></div>
          <div className="dc-commit-info">
            <h4>Giải pháp tối ưu</h4>
            <p>Đưa ra giải pháp phù hợp và tối ưu nhất.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommitmentBanner;
