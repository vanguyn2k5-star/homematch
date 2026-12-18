import React, { useEffect, useState } from 'react';
import { Calendar, Video, Clock, Home, MessageSquare, FileText, ArrowRight, Star, MapPin, CheckCircle2, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useConsultations } from '../../../context/ConsultationsContext';
import './ConsultationDetail.css';

const ConsultationDetail = () => {
  const { consultations, selectedConsultationId } = useConsultations();
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState({ h: '00', m: '00', s: '00' });
  const [alertModalOpen, setAlertModalOpen] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');

  const showAlert = (msg) => {
    setAlertMessage(msg);
    setAlertModalOpen(true);
  };

  const cons = consultations.find(c => c.id === selectedConsultationId);

  useEffect(() => {
    if (!cons || cons.status !== 'confirmed') return;
    
    const timer = setInterval(() => {
      const now = new Date();
      const start = new Date(cons.startAt);
      const diff = start - now;
      
      if (diff <= 0) {
        setTimeLeft({ h: '00', m: '00', s: '00' });
        clearInterval(timer);
      } else {
        const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const m = Math.floor((diff / 1000 / 60) % 60);
        const s = Math.floor((diff / 1000) % 60);
        setTimeLeft({
          h: h.toString().padStart(2, '0'),
          m: m.toString().padStart(2, '0'),
          s: s.toString().padStart(2, '0')
        });
      }
    }, 1000);
    
    return () => clearInterval(timer);
  }, [cons]);

  if (!cons) {
    return (
      <div className="cm-card cm-detail-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '300px' }}>
        <div style={{ textAlign: 'center', color: '#64748B' }}>
          <Calendar size={48} color="#CBD5E1" style={{ marginBottom: '16px' }} />
          <p>Chọn một cuộc hẹn để xem chi tiết</p>
        </div>
      </div>
    );
  }

  const formatDateTime = (start, end) => {
    const s = new Date(start);
    const e = new Date(end);
    const dateStr = s.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
    const timeS = s.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
    const timeE = e.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
    return `${dateStr} - ${timeS} - ${timeE}`;
  };

  return (
    <div className="cm-card cm-detail-card">
      <h3 className="cm-card-title">Chi tiết buổi tư vấn {cons.status === 'completed' ? '(Đã hoàn thành)' : cons.status === 'cancelled' ? '(Đã hủy)' : ''}</h3>
      
      <div className="cm-detail-layout">
        
        {/* Left: Project Preview */}
        <div className="cm-detail-preview">
          <div className="cm-dp-image-wrap">
            <img src={cons.propertyId ? "/images/mua-nha/nha-pho-1.jpg" : "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=500&q=80"} alt="Project" />
            <span className="cm-dp-badge">{cons.typeLabel}</span>
            
            <div className="cm-dp-bottom-info">
              <span className="cm-dp-tag">Dịch vụ đi kèm</span>
              <div className="cm-dp-avatars">
                <img src={cons.consultantAvatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(cons.consultantName)}`} alt="Consultant" />
              </div>
            </div>
          </div>
        </div>

        {/* Middle: Info */}
        <div className="cm-detail-info">
          <div className="cm-di-header">
            <img src={cons.consultantAvatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(cons.consultantName)}`} alt="Avatar" className="cm-di-avatar" />
            <div>
              <h4 className="cm-di-name" style={{ cursor: 'pointer' }} onClick={() => navigate(`/kien-truc-su/${cons.consultantId}`)}>{cons.consultantName}</h4>
              <div className="cm-di-rating">
                <Star size={12} fill="#F59E0B" color="#F59E0B" />
                <span className="cm-di-score">4.9</span>
                <span className="cm-di-reviews">(Đánh giá tích cực)</span>
              </div>
              <p className="cm-di-role">Chuyên gia {cons.typeLabel}</p>
            </div>
          </div>
          
          <div className="cm-di-specs">
            <div className="cm-di-spec">
              <Calendar size={16} className="text-muted" />
              <div className="cm-di-spec-text">
                <span className="label">Ngày & giờ</span>
                <span className="val">{formatDateTime(cons.startAt, cons.endAt)}</span>
              </div>
            </div>
            
            <div className="cm-di-spec">
              {cons.mode === 'online' ? <Video size={16} className="text-muted" /> : <MapPin size={16} className="text-muted" />}
              <div className="cm-di-spec-text">
                <span className="label">Hình thức</span>
                <span className="val">{cons.mode === 'online' ? 'Online (Meeting)' : `Offline - ${cons.location || 'Tại văn phòng'}`}</span>
              </div>
            </div>
            
            <div className="cm-di-spec">
              <Clock size={16} className="text-muted" />
              <div className="cm-di-spec-text">
                <span className="label">Thời lượng</span>
                <span className="val">{cons.durationMinutes} phút</span>
              </div>
            </div>
            
            {cons.cancellationReason && (
              <div className="cm-di-spec">
                <FileText size={16} className="text-muted" style={{ color: '#EF4444' }} />
                <div className="cm-di-spec-text">
                  <span className="label" style={{ color: '#EF4444' }}>Lý do hủy</span>
                  <span className="val">{cons.cancellationReason}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Countdown Area */}
        <div className="cm-detail-countdown-area">
          {cons.status === 'confirmed' ? (
            <>
              <h4 className="cm-cd-title">Buổi tư vấn sắp diễn ra</h4>
              <div className="cm-cd-timer">
                <div className="cm-cd-box"><span className="cm-cd-num">{timeLeft.h}</span><span className="cm-cd-label">Giờ</span></div>
                <span className="cm-cd-colon">:</span>
                <div className="cm-cd-box"><span className="cm-cd-num">{timeLeft.m}</span><span className="cm-cd-label">Phút</span></div>
                <span className="cm-cd-colon">:</span>
                <div className="cm-cd-box"><span className="cm-cd-num">{timeLeft.s}</span><span className="cm-cd-label">Giây</span></div>
              </div>
              
              <button className="cm-cd-join-btn" onClick={() => {
                if (cons.mode === 'online' && cons.meetingUrl) window.open(cons.meetingUrl, '_blank');
                else if (cons.mode === 'offline') showAlert(`Vui lòng đến địa chỉ: ${cons.location || 'Văn phòng HomeMatch'}`);
                else showAlert('Cuộc gọi chưa sẵn sàng.');
              }}>
                {cons.mode === 'online' ? 'Tham gia cuộc gọi' : 'Xem bản đồ / Đường đi'}
              </button>
            </>
          ) : cons.status === 'pending' ? (
            <div style={{ textAlign: 'center', padding: '20px 0' }}>
              <Clock size={40} color="#F59E0B" style={{ marginBottom: '16px', opacity: 0.8 }} />
              <h4 className="cm-cd-title" style={{ color: '#F59E0B' }}>Đang chờ chuyên gia xác nhận</h4>
              <p style={{ fontSize: '13px', color: '#64748B' }}>Chúng tôi sẽ thông báo khi KTS phản hồi yêu cầu của bạn.</p>
            </div>
          ) : cons.status === 'completed' ? (
            <div style={{ textAlign: 'center', padding: '20px 0' }}>
              <Star size={40} color="#10B981" fill="#10B981" style={{ marginBottom: '16px', opacity: 0.8 }} />
              <h4 className="cm-cd-title" style={{ color: '#10B981' }}>Cuộc gọi đã hoàn thành</h4>
              <button className="cm-cd-join-btn" onClick={() => showAlert('Chức năng đánh giá chuyên gia đang phát triển!')} style={{ background: '#10B981' }}>
                Đánh giá buổi tư vấn
              </button>
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '20px 0' }}>
              <FileText size={40} color="#EF4444" style={{ marginBottom: '16px', opacity: 0.8 }} />
              <h4 className="cm-cd-title" style={{ color: '#EF4444' }}>Đã hủy</h4>
              <p style={{ fontSize: '13px', color: '#64748B' }}>Lịch hẹn đã bị hủy vào {new Date(cons.updatedAt || cons.createdAt).toLocaleDateString('vi-VN')}</p>
            </div>
          )}
          
          <div className="cm-cd-sub-actions">
            <button className="cm-cd-sub-btn" onClick={() => navigate('/dashboard/tin-nhan')}><MessageSquare size={14} /> Chat</button>
            <button className="cm-cd-sub-btn" onClick={() => showAlert('Mở tài liệu tư vấn')}><FileText size={14} /> Tài liệu</button>
          </div>
        </div>
        
      </div>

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
            <h3 className="cm-modal-title">Thông báo</h3>
            <p className="cm-modal-desc">{alertMessage}</p>
            <div className="cm-modal-actions" style={{ justifyContent: 'center' }}>
              <button className="cm-modal-btn confirm" onClick={() => setAlertModalOpen(false)}>Đóng</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ConsultationDetail;
