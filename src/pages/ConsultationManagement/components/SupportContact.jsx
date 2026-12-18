import React from 'react';
import { Phone } from 'lucide-react';
import './SupportContact.css';

const SupportContact = () => {
  return (
    <div className="cm-card">
      <h3 className="cm-card-title">Hỗ trợ khi cần</h3>
      
      <a href="tel:1900636012" className="cm-sc-content" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', cursor: 'pointer' }}>
        <div className="cm-sc-icon-wrap">
          <Phone size={20} className="text-blue" />
        </div>
        <div className="cm-sc-text">
          <p className="cm-sc-hotline">Hotline: <strong>1900 636 012</strong></p>
          <p className="cm-sc-hours">Hỗ trợ 8:00 - 22:00 (Tất cả các ngày)</p>
        </div>
      </a>
    </div>
  );
};

export default SupportContact;
