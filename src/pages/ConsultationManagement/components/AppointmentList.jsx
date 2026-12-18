import React, { useState, useEffect } from 'react';
import { Clock, Calendar as CalendarIcon, Video, MapPin, Eye, FileText, CheckCircle2, AlertTriangle, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useConsultations } from '../../../context/ConsultationsContext';
import './AppointmentList.css';

const AppointmentList = () => {
  const { getUpcoming, getCompleted, getCancelled, selectedDate, cancelConsultation, selectedConsultationId, setSelectedConsultationId } = useConsultations();
  const [activeTab, setActiveTab] = useState('upcoming');
  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  const [cancelId, setCancelId] = useState(null);
  const [alertModalOpen, setAlertModalOpen] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const navigate = useNavigate();

  const upcoming = getUpcoming();
  const completed = getCompleted();
  const cancelled = getCancelled();

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  let displayList = [];
  if (activeTab === 'upcoming') displayList = upcoming;
  if (activeTab === 'completed') displayList = completed;
  if (activeTab === 'cancelled') displayList = cancelled;

  // Filter by selected date
  if (selectedDate) {
    displayList = displayList.filter(c => new Date(c.startAt).toDateString() === selectedDate.toDateString());
  }

  const formatDateTime = (start, end) => {
    const s = new Date(start);
    const e = new Date(end);
    const dateStr = s.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
    const timeS = s.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
    const timeE = e.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
    return `${dateStr} - ${timeS} - ${timeE}`;
  };

  const renderStatus = (status) => {
    switch(status) {
      case 'confirmed': return <span className="cm-app-status success">Đã xác nhận</span>;
      case 'pending': return <span className="cm-app-status warning">Chờ xác nhận</span>;
      case 'rescheduled': return <span className="cm-app-status warning">Đã dời lịch</span>;
      case 'completed': return <span className="cm-app-status success">Hoàn thành</span>;
      case 'cancelled': return <span className="cm-app-status error">Đã hủy</span>;
      default: return <span className="cm-app-status">{status}</span>;
    }
  };

  const handleJoinCall = (url) => {
    if (url) {
      window.open(url, '_blank');
    } else {
      setAlertMessage('Cuộc gọi chưa được tạo hoặc chưa đến giờ tham gia.');
      setAlertModalOpen(true);
    }
  };

  const handleCancelClick = (id) => {
    setCancelId(id);
    setCancelModalOpen(true);
  };

  const confirmCancel = () => {
    if (cancelId) {
      cancelConsultation(cancelId);
      setCancelModalOpen(false);
      setCancelId(null);
    }
  };

  const showAlert = (msg) => {
    setAlertMessage(msg);
    setAlertModalOpen(true);
  };

  // Auto-select nearest upcoming if none selected
  useEffect(() => {
    if (!selectedConsultationId && upcoming.length > 0) {
      setSelectedConsultationId(upcoming[0].id);
    }
  }, [upcoming, selectedConsultationId, setSelectedConsultationId]);

  return (
    <div className="cm-app-list">
      <div className="cm-app-tabs">
        <button className={`cm-app-tab ${activeTab === 'upcoming' ? 'active' : ''}`} onClick={() => handleTabChange('upcoming')}>Sắp tới ({upcoming.length})</button>
        <button className={`cm-app-tab ${activeTab === 'completed' ? 'active' : ''}`} onClick={() => handleTabChange('completed')}>Đã hoàn thành ({completed.length})</button>
        <button className={`cm-app-tab ${activeTab === 'cancelled' ? 'active' : ''}`} onClick={() => handleTabChange('cancelled')}>Đã hủy ({cancelled.length})</button>
      </div>

      <div className="cm-app-cards">
        {displayList.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px 20px', color: '#64748B' }}>
            <CalendarIcon size={48} color="#CBD5E1" style={{ marginBottom: '16px' }} />
            <p>Chưa có lịch tư vấn nào trong mục này.</p>
          </div>
        ) : (
          displayList.map(item => (
            <div className={`cm-app-card ${selectedConsultationId === item.id ? 'selected' : ''}`} key={item.id} style={{
              border: selectedConsultationId === item.id ? '2px solid #3B82F6' : undefined
            }}>
              <div className="cm-app-header">
                <img src={item.consultantAvatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(item.consultantName)}`} alt="Avatar" className="cm-app-avatar" />
                <div className="cm-app-info">
                  <h4 className="cm-app-name" style={{ cursor: 'pointer' }} onClick={() => navigate(`/kien-truc-su/${item.consultantId}`)}>
                    {item.consultantName}
                  </h4>
                  <p className="cm-app-type">{item.typeLabel}</p>
                </div>
                {renderStatus(item.status)}
              </div>
              
              <div className="cm-app-details">
                <div className="cm-app-tags">
                  <span className={`cm-app-tag ${item.mode === 'online' ? 'online' : 'offline'}`}>
                    {item.mode === 'online' ? <><Video size={12} /> Online</> : <><MapPin size={12} /> Offline</>}
                  </span>
                  <span className="cm-app-tag"><Clock size={12} /> {item.durationMinutes} phút</span>
                </div>
                <div className="cm-app-time">
                  <CalendarIcon size={14} className="text-muted" />
                  <span>{formatDateTime(item.startAt, item.endAt)}</span>
                </div>
                {item.status === 'cancelled' && item.cancellationReason && (
                  <div className="cm-app-time" style={{ marginTop: '4px', color: '#EF4444' }}>
                    <FileText size={14} />
                    <span>Lý do: {item.cancellationReason}</span>
                  </div>
                )}
              </div>
              
              <div className="cm-app-actions">
                {item.status === 'confirmed' && item.mode === 'online' && (
                  <button className="cm-app-btn primary" onClick={() => handleJoinCall(item.meetingUrl)}>
                    <Video size={14} /> Tham gia cuộc gọi
                  </button>
                )}
                {item.status === 'confirmed' && item.mode === 'offline' && (
                  <button className="cm-app-btn outline" onClick={() => showAlert(`Xem bản đồ: ${item.location || 'Chưa cập nhật vị trí'}`)}>
                    <MapPin size={14} /> Xem bản đồ
                  </button>
                )}
                {item.status === 'pending' && (
                  <>
                    <button className="cm-app-btn outline" onClick={() => showAlert('Chức năng đổi lịch đang được hoàn thiện.')}><CalendarIcon size={14} /> Đổi lịch</button>
                    <button className="cm-app-btn outline text-red" onClick={() => handleCancelClick(item.id)}><FileText size={14} /> Hủy lịch</button>
                  </>
                )}
                {item.status !== 'pending' && (
                  <button className="cm-app-btn outline" onClick={() => {
                    setSelectedConsultationId(item.id);
                    document.querySelector('.cm-detail-card')?.scrollIntoView({ behavior: 'smooth' });
                  }}>
                    <Eye size={14} /> Xem chi tiết
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Cancel Confirmation Modal */}
      {cancelModalOpen && (
        <div className="cm-modal-overlay">
          <div className="cm-modal-content">
            <button className="cm-modal-close" onClick={() => setCancelModalOpen(false)}>
              <X size={20} />
            </button>
            <div className="cm-modal-icon warning">
              <AlertTriangle size={32} />
            </div>
            <h3 className="cm-modal-title">Hủy lịch hẹn</h3>
            <p className="cm-modal-desc">
              Bạn có chắc chắn muốn hủy lịch hẹn này không? Hành động này không thể hoàn tác và chuyên gia sẽ nhận được thông báo hủy.
            </p>
            <div className="cm-modal-actions">
              <button className="cm-modal-btn cancel" onClick={() => setCancelModalOpen(false)}>Quay lại</button>
              <button className="cm-modal-btn confirm-danger" onClick={confirmCancel}>Xác nhận hủy</button>
            </div>
          </div>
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

export default AppointmentList;
