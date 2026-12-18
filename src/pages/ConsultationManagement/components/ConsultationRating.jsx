import React, { useState } from 'react';
import { Star, CheckCircle2, X } from 'lucide-react';
import './ConsultationRating.css';

const ConsultationRating = () => {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [alertModalOpen, setAlertModalOpen] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (rating === 0) {
      alert("Vui lòng chọn số sao để đánh giá!");
      return;
    }
    setSubmitted(true);
    setAlertModalOpen(true);
  };
  return (
    <div className="cm-card cm-rating-card">
      <h3 className="cm-card-title">Đánh giá sau tư vấn</h3>
      
      <p className="cm-crating-text">Bạn hài lòng với buổi tư vấn hôm nay?</p>
      
      {!submitted ? (
        <>
          <div className="cm-crating-stars" style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
            {[1, 2, 3, 4, 5].map(star => (
              <Star 
                key={star} 
                size={24} 
                className="star-icon" 
                style={{ 
                  cursor: 'pointer', 
                  fill: star <= (hoverRating || rating) ? '#F59E0B' : 'transparent',
                  color: star <= (hoverRating || rating) ? '#F59E0B' : '#CBD5E1'
                }}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                onClick={() => setRating(star)}
              />
            ))}
          </div>
          
          <textarea 
            className="cm-crating-textarea" 
            placeholder="Chia sẻ trải nghiệm của bạn..."
            rows="3"
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
          ></textarea>
          
          <button className="cm-crating-btn" onClick={handleSubmit}>Gửi đánh giá</button>
        </>
      ) : (
        <div style={{ textAlign: 'center', padding: '20px 0' }}>
          <CheckCircle2 size={40} color="#10B981" style={{ margin: '0 auto 12px' }} />
          <p style={{ fontWeight: '600', color: '#10B981' }}>Cảm ơn bạn đã đánh giá!</p>
          <p style={{ fontSize: '13px', color: '#64748B', marginTop: '8px' }}>Góp ý của bạn sẽ giúp HomeMatch cải thiện dịch vụ tốt hơn.</p>
        </div>
      )}

      {/* Alert Modal */}
      {alertModalOpen && (
        <div className="cm-modal-overlay">
          <div className="cm-modal-content">
            <button className="cm-modal-close" onClick={() => setAlertModalOpen(false)}>
              <X size={20} />
            </button>
            <div className="cm-modal-icon info">
              <CheckCircle2 size={32} />
            </div>
            <h3 className="cm-modal-title">Gửi thành công</h3>
            <p className="cm-modal-desc">Đánh giá của bạn đã được ghi nhận. Cảm ơn bạn!</p>
            <div className="cm-modal-actions" style={{ justifyContent: 'center' }}>
              <button className="cm-modal-btn confirm" onClick={() => setAlertModalOpen(false)}>Đóng</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ConsultationRating;
