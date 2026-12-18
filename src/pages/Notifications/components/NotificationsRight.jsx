import React, { useState, useEffect } from 'react';
import { Bell, CircleDot, LayoutTemplate, MessageSquare, ShoppingBag, Tag, Mail, Smartphone, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../../context/AppContext';
import './NotificationsRight.css';

const NotificationsRight = () => {
  const { notifications, notifCategory, setNotifCategory, notifFilter, setNotifFilter } = useAppContext();
  const navigate = useNavigate();

  // Load preferences from localStorage or default to true
  const [preferences, setPreferences] = useState(() => {
    const saved = localStorage.getItem('hm_notif_prefs');
    return saved ? JSON.parse(saved) : {
      email: true,
      browser: true,
      app: true
    };
  });

  useEffect(() => {
    localStorage.setItem('hm_notif_prefs', JSON.stringify(preferences));
  }, [preferences]);

  const togglePref = (key) => {
    setPreferences(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const unreadCount = notifications.filter(n => !n.read).length;
  const typeCounts = notifications.reduce((acc, n) => {
    acc[n.type] = (acc[n.type] || 0) + 1;
    return acc;
  }, {});
  return (
    <div className="nr-container">
      <div className="nr-scroll">
        
        {/* Overview Section */}
        <div className="nr-section">
          <div className="nr-section-header">
            <h3 className="nr-section-title">Tổng quan thông báo</h3>
            <a href="#" onClick={(e) => { e.preventDefault(); setNotifCategory('Tất cả'); setNotifFilter('Mới nhất'); }} className="nr-section-link">Xem tất cả</a>
          </div>
          <div className="nr-stats-grid">
            <div className={`nr-stat-card ${notifCategory === 'Tất cả' && notifFilter !== 'Chưa đọc' ? 'active-stat' : ''}`} onClick={() => { setNotifCategory('Tất cả'); setNotifFilter('Mới nhất'); }} style={{ cursor: 'pointer' }}>
              <div className="nr-stat-icon-wrap bg-blue-light">
                <Bell size={20} className="text-blue" />
              </div>
              <div className="nr-stat-info">
                <span className="nr-stat-value">{notifications.length}</span>
                <span className="nr-stat-label">Tất cả</span>
              </div>
            </div>
            <div className={`nr-stat-card ${notifFilter === 'Chưa đọc' ? 'active-stat' : ''}`} onClick={() => setNotifFilter('Chưa đọc')} style={{ cursor: 'pointer' }}>
              <div className="nr-stat-icon-wrap bg-green-light">
                <CircleDot size={20} className="text-green" />
              </div>
              <div className="nr-stat-info">
                <span className="nr-stat-value">{unreadCount}</span>
                <span className="nr-stat-label">Chưa đọc</span>
              </div>
            </div>
            <div className={`nr-stat-card ${notifCategory === 'Dự án' ? 'active-stat' : ''}`} onClick={() => { setNotifCategory('Dự án'); setNotifFilter('Mới nhất'); }} style={{ cursor: 'pointer' }}>
              <div className="nr-stat-icon-wrap bg-orange-light">
                <LayoutTemplate size={20} className="text-orange" />
              </div>
              <div className="nr-stat-info">
                <span className="nr-stat-value">{typeCounts['project'] || 0}</span>
                <span className="nr-stat-label">Dự án</span>
              </div>
            </div>
            <div className={`nr-stat-card ${notifCategory === 'Tin nhắn' ? 'active-stat' : ''}`} onClick={() => { setNotifCategory('Tin nhắn'); setNotifFilter('Mới nhất'); }} style={{ cursor: 'pointer' }}>
              <div className="nr-stat-icon-wrap bg-purple-light">
                <MessageSquare size={20} className="text-purple" />
              </div>
              <div className="nr-stat-info">
                <span className="nr-stat-value">{typeCounts['message'] || 0}</span>
                <span className="nr-stat-label">Tin nhắn</span>
              </div>
            </div>
            <div className={`nr-stat-card ${notifCategory === 'Đơn hàng' ? 'active-stat' : ''}`} onClick={() => { setNotifCategory('Đơn hàng'); setNotifFilter('Mới nhất'); }} style={{ cursor: 'pointer' }}>
              <div className="nr-stat-icon-wrap bg-yellow-light">
                <ShoppingBag size={20} className="text-yellow" />
              </div>
              <div className="nr-stat-info">
                <span className="nr-stat-value">{(typeCounts['order'] || 0) + (typeCounts['payment'] || 0)}</span>
                <span className="nr-stat-label">Đơn hàng</span>
              </div>
            </div>
            <div className={`nr-stat-card ${notifCategory === 'Ưu đãi' ? 'active-stat' : ''}`} onClick={() => { setNotifCategory('Ưu đãi'); setNotifFilter('Mới nhất'); }} style={{ cursor: 'pointer' }}>
              <div className="nr-stat-icon-wrap bg-red-light">
                <Tag size={20} className="text-red" />
              </div>
              <div className="nr-stat-info">
                <span className="nr-stat-value">{typeCounts['promotion'] || 0}</span>
                <span className="nr-stat-label">Ưu đãi</span>
              </div>
            </div>
          </div>
        </div>

        {/* Settings Section */}
        <div className="nr-section mt-32">
          <div className="nr-section-header">
            <h3 className="nr-section-title">Cài đặt thông báo</h3>
          </div>
          <div className="nr-settings-list">
            <div className="nr-setting-item" onClick={() => togglePref('email')} style={{ cursor: 'pointer' }}>
              <div className="nr-setting-left">
                <Mail size={16} className="nr-setting-icon" />
                <span className="nr-setting-name">Thông báo qua email</span>
              </div>
              <span className={`nr-setting-status ${preferences.email ? 'text-green-dark' : 'text-gray-400'}`}>
                {preferences.email ? 'Đang bật' : 'Đang tắt'}
              </span>
            </div>
            <div className="nr-setting-item" onClick={() => togglePref('browser')} style={{ cursor: 'pointer' }}>
              <div className="nr-setting-left">
                <Bell size={16} className="nr-setting-icon" />
                <span className="nr-setting-name">Thông báo qua trình duyệt</span>
              </div>
              <span className={`nr-setting-status ${preferences.browser ? 'text-green-dark' : 'text-gray-400'}`}>
                {preferences.browser ? 'Đang bật' : 'Đang tắt'}
              </span>
            </div>
            <div className="nr-setting-item" onClick={() => togglePref('app')} style={{ cursor: 'pointer' }}>
              <div className="nr-setting-left">
                <Smartphone size={16} className="nr-setting-icon" />
                <span className="nr-setting-name">Thông báo trên ứng dụng</span>
              </div>
              <span className={`nr-setting-status ${preferences.app ? 'text-green-dark' : 'text-gray-400'}`}>
                {preferences.app ? 'Đang bật' : 'Đang tắt'}
              </span>
            </div>
          </div>
          <button className="nr-settings-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; navigate('/dashboard/cai-dat'); }, 150); }}>
            Quản lý cài đặt thông báo <ArrowRight size={16} />
          </button>
        </div>

        {/* Support Section */}
        <div className="nr-support-card">
          <div className="nr-support-content">
            <h3 className="nr-support-title">Cần hỗ trợ?</h3>
            <p className="nr-support-desc">Đội ngũ HomeMatch luôn sẵn sàng giúp bạn giải quyết mọi vấn đề.</p>
            <button className="nr-support-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; navigate('/dashboard/tro-giup'); }, 150); }}>
              Liên hệ hỗ trợ <ArrowRight size={16} />
            </button>
          </div>
          <div className="nr-support-image">
            <img src="/images/support-robot.png" alt="Hỗ trợ" />
          </div>
        </div>

      </div>
    </div>
  );
};

export default NotificationsRight;
