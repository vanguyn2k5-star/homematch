import React from 'react';
import './BottomCTA.css';

const BottomCTA = () => {
  return (
    <div className="container">
      <div className="bottom-cta-section">
        <div className="cta-left">
          <div className="cta-avatar-wrapper">
            <img 
              src="https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&q=80&w=150" 
              alt="KTS. Nguyễn Hoàng Nam" 
              className="cta-avatar" 
            />
          </div>
          <div className="cta-text">
            <h2 className="cta-title">Bạn có dự án cần thiết kế?</h2>
            <p className="cta-desc">
              KTS. Nam và đội ngũ luôn sẵn sàng đồng hành cùng bạn kiến tạo không gian sống mơ ước.
            </p>
          </div>
        </div>
        
        <div className="cta-right">
          <button className="btn-chat-outline" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
            Chat ngay
          </button>
          <button className="btn-consult-primary" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
            Gửi yêu cầu tư vấn
          </button>
        </div>
      </div>
    </div>
  );
};

export default BottomCTA;
