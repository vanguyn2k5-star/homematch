import React, { useState } from 'react';
import { MonitorSmartphone, Smartphone, Tablet, LogOut } from 'lucide-react';
import { useSettings } from '../../../context/SettingsContext';

const SettingsSessions = () => {
  const { sessions, revokeSession, revokeAllOtherSessions, showToast, saveWithDelay, saving } = useSettings();
  const [logoutAllConfirm, setLogoutAllConfirm] = useState(false);

  const getDeviceIcon = (device) => {
    if (device.toLowerCase().includes('iphone') || device.toLowerCase().includes('android')) return Smartphone;
    if (device.toLowerCase().includes('ipad') || device.toLowerCase().includes('tablet')) return Tablet;
    return MonitorSmartphone;
  };

  const formatTime = (iso) => {
    const d = new Date(iso);
    const now = new Date();
    const diff = now - d;
    if (diff < 60000) return 'Vừa xong';
    if (diff < 3600000) return `${Math.floor(diff / 60000)} phút trước`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)} giờ trước`;
    return `${Math.floor(diff / 86400000)} ngày trước`;
  };

  const handleRevoke = (id) => {
    saveWithDelay(() => revokeSession(id), 'Đã đăng xuất thiết bị!');
  };

  const handleRevokeAll = () => {
    saveWithDelay(() => {
      revokeAllOtherSessions();
      setLogoutAllConfirm(false);
    }, 'Đã đăng xuất tất cả thiết bị khác!');
  };

  const otherSessions = sessions.filter(s => !s.isCurrent);

  return (
    <div className="set-page">
      <div className="set-page-header">
        <h1 className="set-page-title">Thiết bị & Phiên đăng nhập</h1>
        <p className="set-page-desc">Xem và quản lý các thiết bị đang đăng nhập vào tài khoản</p>
      </div>

      <div className="set-card">
        <h2 className="set-card-title">Thiết bị hiện tại</h2>
        {sessions.filter(s => s.isCurrent).map(s => {
          const Icon = getDeviceIcon(s.device);
          return (
            <div key={s.id} className="set-session-item">
              <div className="set-icon-wrap bg-green-light text-green"><Icon size={20} /></div>
              <div className="set-session-info">
                <p className="set-session-device">{s.device}</p>
                <p className="set-session-meta">{s.location} • {formatTime(s.lastActive)}</p>
              </div>
              <span className="set-badge set-badge-green">Phiên hiện tại</span>
            </div>
          );
        })}
      </div>

      <div className="set-card">
        <h2 className="set-card-title">Thiết bị khác ({otherSessions.length})</h2>
        {otherSessions.length === 0 ? (
          <div style={{ padding: '24px', textAlign: 'center', color: '#94A3B8', fontSize: '14px' }}>
            Không có thiết bị nào khác đang đăng nhập
          </div>
        ) : (
          <div className="set-list">
            {otherSessions.map(s => {
              const Icon = getDeviceIcon(s.device);
              return (
                <div key={s.id} className="set-session-item">
                  <div className="set-icon-wrap bg-blue-light text-blue"><Icon size={20} /></div>
                  <div className="set-session-info">
                    <p className="set-session-device">{s.device}</p>
                    <p className="set-session-meta">{s.location} • {formatTime(s.lastActive)}</p>
                  </div>
                  <button className="set-btn set-btn-danger" style={{ fontSize: '12px', padding: '6px 12px', display: 'flex', alignItems: 'center', gap: '4px' }} onClick={() => handleRevoke(s.id)} disabled={saving}>
                    <LogOut size={12} /> Đăng xuất
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {otherSessions.length > 0 && (
          <div className="set-actions">
            {logoutAllConfirm ? (
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <span style={{ fontSize: '13px', color: '#EF4444', fontWeight: '500' }}>Xác nhận đăng xuất tất cả?</span>
                <button className="set-btn set-btn-danger" onClick={handleRevokeAll} disabled={saving}>Xác nhận</button>
                <button className="set-btn set-btn-secondary" onClick={() => setLogoutAllConfirm(false)}>Hủy</button>
              </div>
            ) : (
              <button className="set-btn set-btn-danger" onClick={() => setLogoutAllConfirm(true)} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <LogOut size={14} /> Đăng xuất tất cả thiết bị khác
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SettingsSessions;
