import React from 'react';
import { Link2, Unlink } from 'lucide-react';
import { useSettings } from '../../../context/SettingsContext';

const GoogleIcon = () => (
  <svg width="24" height="24" viewBox="0 0 48 48">
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.7 17.74 9.5 24 9.5z"/>
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
  </svg>
);

const FacebookIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="#1877F2">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const AppleIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16.929 14.492c-.017-3.238 2.635-4.782 2.753-4.856-1.503-2.203-3.83-2.502-4.661-2.535-1.986-.2-3.874 1.171-4.887 1.171-1.01 0-2.576-1.144-4.222-1.112-2.128.033-4.089 1.238-5.184 3.149-2.215 3.844-.564 9.531 1.59 12.632 1.053 1.521 2.302 3.238 3.948 3.175 1.597-.065 2.21-.99 4.148-.99 1.936 0 2.518.99 4.181.957 1.701-.033 2.795-1.554 3.833-3.076 1.205-1.758 1.701-3.463 1.724-3.551-.038-.016-3.208-1.229-3.223-4.964zm-1.135-7.143c.875-1.06 1.464-2.533 1.303-4.004-1.268.051-2.802.845-3.696 1.905-.798.941-1.497 2.433-1.303 3.88 1.424.11 2.82-.72 3.696-1.781z"/>
  </svg>
);

const providers = [
  { key: 'google', label: 'Google', icon: <GoogleIcon />, color: '#4285F4' },
  { key: 'facebook', label: 'Facebook', icon: <FacebookIcon />, color: '#1877F2' },
  { key: 'apple', label: 'Apple', icon: <AppleIcon />, color: '#000000' },
];

const SettingsConnections = () => {
  const { connectedAccounts, setConnectedAccounts, showToast, saveWithDelay, saving } = useSettings();

  const handleConnect = (provider) => {
    saveWithDelay(() => {
      setConnectedAccounts(prev => ({
        ...prev,
        [provider]: { connected: true, email: `user@${provider}.com`, connectedAt: new Date().toISOString() }
      }));
    }, `Đã liên kết với ${provider.charAt(0).toUpperCase() + provider.slice(1)}!`);
  };

  const handleDisconnect = (provider) => {
    const connectedCount = Object.values(connectedAccounts).filter(a => a.connected).length;
    if (connectedCount <= 1) {
      return showToast('Bạn cần ít nhất một phương thức đăng nhập!', 'error');
    }
    saveWithDelay(() => {
      setConnectedAccounts(prev => ({
        ...prev,
        [provider]: { connected: false, email: null }
      }));
    }, `Đã hủy liên kết ${provider.charAt(0).toUpperCase() + provider.slice(1)}!`);
  };

  return (
    <div className="set-page">
      <div className="set-page-header">
        <h1 className="set-page-title">Tài khoản liên kết</h1>
        <p className="set-page-desc">Kết nối tài khoản mạng xã hội để đăng nhập nhanh hơn</p>
      </div>

      <div className="set-card">
        <h2 className="set-card-title">Liên kết đăng nhập</h2>
        <div className="set-list">
          {providers.map(p => {
            const account = connectedAccounts[p.key];
            const isConnected = account?.connected;
            return (
              <div key={p.key} className="set-item">
                <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: '#F1F5F9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px' }}>
                  {p.icon}
                </div>
                <div className="set-info">
                  <h4 className="set-item-title">{p.label}</h4>
                  <p className="set-item-desc">{isConnected ? account.email : 'Chưa liên kết'}</p>
                </div>
                {isConnected ? (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span className="set-badge set-badge-green">Đã kết nối</span>
                    <button className="set-btn set-btn-danger" style={{ fontSize: '12px', padding: '6px 12px', display: 'flex', alignItems: 'center', gap: '4px' }} onClick={() => handleDisconnect(p.key)} disabled={saving}>
                      <Unlink size={12} /> Hủy
                    </button>
                  </div>
                ) : (
                  <button className="set-btn set-btn-primary" style={{ fontSize: '13px', padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '4px' }} onClick={() => handleConnect(p.key)} disabled={saving}>
                    <Link2 size={14} /> Liên kết
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SettingsConnections;
