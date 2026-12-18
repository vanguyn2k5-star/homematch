import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import './ExpertConsultationCard.css';

const ExpertConsultationCard = () => {
  const [requested, setRequested] = useState(false);

  const handleRequest = (e) => {
    e.preventDefault();
    setRequested(true);
    // Tự reset sau 3s
    setTimeout(() => setRequested(false), 3000);
  };

  return (
    <div className="ecc-box-modern">
      <div className="ecc-content-modern">
        <h3>Bạn cần tư vấn chuyên sâu?</h3>
        <p>Kết nối với AI Advisor hoặc chuyên gia để nhận tư vấn chi tiết và báo cáo đầy đủ.</p>
        <button className={`ecc-btn-modern ${requested ? 'success' : ''}`} onClick={handleRequest}>
          {requested ? (
            <>Đã gửi yêu cầu <CheckCircle2 size={14} /></>
          ) : (
            <>Nhận tư vấn ngay <ArrowRight size={14} /></>
          )}
        </button>
      </div>
      <div className="ecc-img-modern">
        <img src="/images/tu-van/ai-bot.png" alt="AI Advisor" onError={(e) => { e.target.style.display = 'none'; }} />
      </div>
    </div>
  );
};

export default ExpertConsultationCard;
