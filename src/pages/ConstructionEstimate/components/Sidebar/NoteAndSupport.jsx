import React from 'react';
import { PhoneCall } from 'lucide-react';
import './NoteAndSupport.css';

const NoteAndSupport = () => {
  return (
    <div className="ce-ns-container">
      <div className="ce-block" style={{ padding: '24px' }}>
        <h3 className="ce-block-title">Ghi chú</h3>
        <p className="ce-ns-note-text">
          Đây là dự toán tham khảo. Chi phí thực tế có thể thay đổi tùy theo điều kiện thi công, vật liệu và thời điểm xây dựng.
        </p>
      </div>

      <div className="ce-ns-exact-support-block">
        <div className="ce-ns-exact-glow"></div>
        <div className="ce-ns-exact-content">
          
          <div className="ce-ns-exact-head">
            <div className="ce-ns-exact-icon-wrapper">
              <div className="ce-ns-exact-icon-inner">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{color: 'white'}}>
                  <path d="M3 18v-6a9 9 0 0 1 18 0v6"></path>
                  <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path>
                </svg>
              </div>
            </div>
            
            <div className="ce-ns-exact-info">
              <h4>Bạn cần hỗ trợ?</h4>
              <p>Đội ngũ chuyên gia luôn sẵn sàng giải đáp.</p>
            </div>
          </div>

          <button 
            className="ce-ns-exact-btn-hotline" 
            onClick={() => window.location.href = 'tel:19001234'}
          >
            <PhoneCall size={18} /> Hotline: 1900 1234
          </button>

          <div className="ce-ns-exact-time">
            <span>Thời gian hoạt động: 8:00 - 20:00 (T2 - CN)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NoteAndSupport;
