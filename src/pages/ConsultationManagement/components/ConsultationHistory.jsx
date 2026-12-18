import React from 'react';
import { ArrowRight, Clock, MapPin } from 'lucide-react';
import { useConsultations } from '../../../context/ConsultationsContext';
import './ConsultationHistory.css';

const ConsultationHistory = () => {
  const { getCompleted, setSelectedConsultationId, selectedConsultationId } = useConsultations();
  const history = getCompleted().slice(0, 5); // show top 5

  const formatTime = (start) => {
    const d = new Date(start);
    return `${d.toLocaleDateString('vi-VN')} - ${d.toLocaleTimeString('vi-VN', {hour: '2-digit', minute:'2-digit'})}`;
  };

  const handleSelect = (id) => {
    setSelectedConsultationId(id);
    document.querySelector('.cm-detail-card')?.scrollIntoView({ behavior: 'smooth' });
  };
  return (
    <div className="cm-card">
      <div className="cm-ch-header">
        <h3 className="cm-card-title">Lịch sử tư vấn</h3>
        <a href="#" onClick={(e) => e.preventDefault()} className="cm-ch-view-all">Xem tất cả <ArrowRight size={12} /></a>
      </div>
      
      <div className="cm-ch-list">
        {history.length > 0 ? history.map((item) => (
          <div 
            key={item.id} 
            className={`cm-ch-item ${selectedConsultationId === item.id ? 'active' : ''}`}
            onClick={() => handleSelect(item.id)}
          >
            <img src={item.consultantAvatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(item.consultantName)}`} alt={item.consultantName} className="cm-ch-avatar" />
            <div className="cm-ch-info">
              <h4 className="cm-ch-type">{item.typeLabel}</h4>
              <p className="cm-ch-name">{item.consultantName}</p>
              <p className="cm-ch-time">
                <Clock size={12} /> {formatTime(item.startAt)}
              </p>
            </div>
            <div className="cm-ch-status">
              Hoàn thành
            </div>
          </div>
        )) : (
          <div style={{ textAlign: 'center', color: '#64748B', padding: '20px 0' }}>Chưa có lịch sử tư vấn.</div>
        )}
      </div>
    </div>
  );
};

export default ConsultationHistory;
