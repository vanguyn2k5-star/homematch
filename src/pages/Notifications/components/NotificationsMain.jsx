import React, { useState } from 'react';
import { Check, MessageSquare, ClipboardList, CreditCard, UserCheck, Gift, Settings, Calendar, LayoutTemplate, ChevronDown, Trash2 } from 'lucide-react';
import { useAppContext } from '../../../context/AppContext';
import { useNavigate } from 'react-router-dom';
import './NotificationsMain.css';

const NotificationsMain = () => {
  const { notifications: contextNotifs, markNotificationRead, markAllNotificationsRead, deleteNotification, notifCategory, setNotifCategory, notifFilter, setNotifFilter } = useAppContext();
  const navigate = useNavigate();

  const formatRelativeTime = (isoString) => {
    try {
      const d = new Date(isoString);
      if (isNaN(d.getTime())) return isoString; // fallback if not ISO string
      
      const now = new Date();
      const diffMs = now - d;
      const diffMins = Math.floor(diffMs / 60000);
      const diffHrs = Math.floor(diffMins / 60);
      const diffDays = Math.floor(diffHrs / 24);

      if (diffMins < 1) return 'Vừa xong';
      if (diffMins < 60) return `${diffMins} phút trước`;
      if (diffHrs < 24) return `${diffHrs} giờ trước`;
      if (diffDays === 1) return 'Hôm qua';
      return `${diffDays} ngày trước`;
    } catch {
      return isoString;
    }
  };

  const getIcon = (type) => {
    switch (type) {
      case 'project': return <LayoutTemplate size={20} className="nm-icon-project" />;
      case 'message': return <MessageSquare size={20} className="nm-icon-message" />;
      case 'order': return <ClipboardList size={20} className="nm-icon-order" />;
      case 'payment': return <CreditCard size={20} className="nm-icon-payment" />;
      case 'architect': return <UserCheck size={20} className="nm-icon-architect" />;
      case 'promotion': return <Gift size={20} className="nm-icon-promotion" />;
      case 'system': return <Settings size={20} className="nm-icon-system" />;
      default: return <Settings size={20} className="nm-icon-system" />;
    }
  };

  // Filter logic
  let filteredNotifs = [...contextNotifs];
  if (notifCategory !== 'Tất cả') {
    const categoryMap = {
      'Tin nhắn': 'message',
      'Dự án': 'project',
      'Đơn hàng': 'order',
      'Thanh toán': 'payment',
      'Kiến trúc sư': 'architect',
      'Ưu đãi': 'promotion',
      'Hệ thống': 'system'
    };
    filteredNotifs = filteredNotifs.filter(n => n.type === categoryMap[notifCategory]);
  }

  // Sort by date descending (Mới nhất)
  filteredNotifs.sort((a, b) => new Date(b.time) - new Date(a.time));

  if (notifFilter === 'Chưa đọc') {
    filteredNotifs = filteredNotifs.filter(n => !n.read);
  } else if (notifFilter === '7 ngày qua') {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    filteredNotifs = filteredNotifs.filter(n => new Date(n.time) >= sevenDaysAgo);
  } else if (notifFilter === '30 ngày qua') {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    filteredNotifs = filteredNotifs.filter(n => new Date(n.time) >= thirtyDaysAgo);
  }

  return (
    <div className="nm-container">
      {/* Header */}
      <div className="nm-header">
        <div className="nm-header-title-wrap">
          <h1 className="nm-title">Thông báo</h1>
          <p className="nm-subtitle">Cập nhật các hoạt động mới nhất của bạn</p>
        </div>
        <button className="nm-mark-read-btn" onClick={markAllNotificationsRead}>
          <Check size={16} /> Đánh dấu tất cả đã đọc
        </button>
      </div>

      {/* Filter Rows */}
      <div className="nm-filters">
        <div className="nm-filter-row">
          <button className={`nm-filter-pill ${notifCategory === 'Tất cả' ? 'active' : ''}`} onClick={() => setNotifCategory('Tất cả')}>Tất cả <span className="nm-count">{contextNotifs.length}</span></button>
          <button className={`nm-filter-pill ${notifCategory === 'Tin nhắn' ? 'active' : ''}`} onClick={() => setNotifCategory('Tin nhắn')}>Tin nhắn</button>
          <button className={`nm-filter-pill ${notifCategory === 'Dự án' ? 'active' : ''}`} onClick={() => setNotifCategory('Dự án')}>Dự án</button>
          <button className={`nm-filter-pill ${notifCategory === 'Đơn hàng' ? 'active' : ''}`} onClick={() => setNotifCategory('Đơn hàng')}>Đơn hàng</button>
          <button className={`nm-filter-pill ${notifCategory === 'Thanh toán' ? 'active' : ''}`} onClick={() => setNotifCategory('Thanh toán')}>Thanh toán</button>
          <button className={`nm-filter-pill ${notifCategory === 'Kiến trúc sư' ? 'active' : ''}`} onClick={() => setNotifCategory('Kiến trúc sư')}>Kiến trúc sư</button>
          <button className={`nm-filter-pill ${notifCategory === 'Ưu đãi' ? 'active' : ''}`} onClick={() => setNotifCategory('Ưu đãi')}>Ưu đãi</button>
          <button className={`nm-filter-pill ${notifCategory === 'Hệ thống' ? 'active' : ''}`} onClick={() => setNotifCategory('Hệ thống')}>Hệ thống</button>
        </div>
        <div className="nm-filter-row nm-filter-row-secondary">
          <button className={`nm-filter-pill secondary ${notifFilter === 'Mới nhất' ? 'active' : ''}`} onClick={() => setNotifFilter('Mới nhất')}>Mới nhất</button>
          <button className={`nm-filter-pill secondary ${notifFilter === 'Chưa đọc' ? 'active' : ''}`} onClick={() => setNotifFilter('Chưa đọc')}>Chưa đọc</button>
          <button className={`nm-filter-pill secondary ${notifFilter === '7 ngày qua' ? 'active' : ''}`} onClick={() => setNotifFilter('7 ngày qua')}>7 ngày qua</button>
          <button className={`nm-filter-pill secondary ${notifFilter === '30 ngày qua' ? 'active' : ''}`} onClick={() => setNotifFilter('30 ngày qua')}>30 ngày qua</button>
          <button className="nm-filter-pill secondary with-icon" onClick={(e) => { e.preventDefault(); alert("Chức năng chọn ngày tùy chỉnh sẽ sớm được cập nhật!"); }}>Tùy chỉnh <Calendar size={14} /></button>
        </div>
      </div>

      {/* Notifications List */}
      <div className="nm-list-scroll">
        <div className="nm-list">
          {filteredNotifs.length > 0 ? filteredNotifs.map((notif) => (
            <div 
              key={notif.id} 
              className={`nm-item ${!notif.read ? 'unread' : ''}`}
            >
              {/* Unread indicator left border */}
              {!notif.read && <div className="nm-unread-bar"></div>}
              
              <div className="nm-item-icon-box">
                {getIcon(notif.type)}
              </div>
              
              <div className="nm-item-content">
                <div className="nm-item-header">
                  <h3 className="nm-item-title">{notif.title}</h3>
                  <div className="nm-item-time-wrap">
                    <span className="nm-item-time">{formatRelativeTime(notif.time)}</span>
                    {!notif.read && <div className="nm-unread-dot"></div>}
                  </div>
                </div>
                <p className="nm-item-desc">{notif.message}</p>
                {notif.badge && (
                  <div className={`nm-item-badge badge-${notif.badgeType}`}>
                    {notif.badge}
                  </div>
                )}
              </div>
              
              <div className="nm-item-action" style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-end' }}>
                <button 
                  className="nm-action-btn" 
                  onClick={(e) => { 
                    e.preventDefault(); 
                    const t = e.currentTarget; 
                    t.style.transform = 'scale(0.95)'; 
                    setTimeout(() => { 
                      if(t) t.style.transform = ''; 
                      if (!notif.read) markNotificationRead(notif.id);
                      if (notif.link) navigate(notif.link);
                    }, 150); 
                  }}
                >
                  {notif.actionText || 'Xem chi tiết'}
                </button>
                <button 
                  onClick={() => deleteNotification(notif.id)}
                  style={{ background: 'none', border: 'none', color: '#94A3B8', cursor: 'pointer', padding: '4px' }}
                  title="Xóa thông báo"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          )) : (
            <div style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>
              Không có thông báo nào.
            </div>
          )}
          
          <div className="nm-load-more-wrap">
            <button className="nm-load-more-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>
              Xem thêm thông báo cũ <ChevronDown size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationsMain;
