import React from 'react';
import { FileText, CheckCircle, Map, AlertCircle, Building } from 'lucide-react';
import './LegalInfo.css';

const LegalInfo = ({ land }) => {
  return (
    <div className="ld-block">
      <h3 className="ld-block-title">Thông tin pháp lý</h3>
      
      <div className="ld-legal-list">
        <div className="ld-legal-item">
          <div className="ld-legal-label">
            <FileText size={16} /> Giấy tờ
          </div>
          <span className="ld-legal-val">{land?.legalStatus || 'Đã có sổ'}</span>
        </div>
        
        <div className="ld-legal-item">
          <div className="ld-legal-label">
            <Map size={16} /> Quy hoạch
          </div>
          <span className="ld-legal-val">{land?.planning?.status || 'Đất ở hiện hữu'}</span>
        </div>
        
        <div className="ld-legal-item">
          <div className="ld-legal-label">
            <AlertCircle size={16} /> Tranh chấp
          </div>
          <span className="ld-legal-val">Không</span>
        </div>
        
        <div className="ld-legal-item">
          <div className="ld-legal-label">
            <Building size={16} /> Hỗ trợ vay
          </div>
          <span className="ld-legal-val">Có</span>
        </div>
      </div>

      <button className="ld-btn-legal" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>Xem sổ & pháp lý</button>
    </div>
  );
};

export default LegalInfo;
