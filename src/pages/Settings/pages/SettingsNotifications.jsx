import React from 'react';
import { MessageSquare, Calendar, Building2, ShoppingBag, CreditCard, Home, Percent, ShieldCheck, Server } from 'lucide-react';
import { useSettings } from '../../../context/SettingsContext';

const SettingsNotifications = () => {
  const { notifPrefs, updateNotifPref } = useSettings();

  const notifGroups = [
    { key: 'tinNhan', label: 'Tin nhắn', desc: 'Thông báo khi có tin nhắn mới', icon: MessageSquare, color: 'blue' },
    { key: 'tuVan', label: 'Tư vấn', desc: 'Lời nhắc lịch hẹn và cập nhật tư vấn', icon: Calendar, color: 'purple' },
    { key: 'duAn', label: 'Dự án & Thiết kế', desc: 'Cập nhật tiến độ dự án của bạn', icon: Building2, color: 'green' },
    { key: 'donHang', label: 'Đơn hàng & Dịch vụ', desc: 'Trạng thái đơn hàng và giao hàng', icon: ShoppingBag, color: 'orange' },
    { key: 'thanhToan', label: 'Thanh toán', desc: 'Hóa đơn và biến động số dư', icon: CreditCard, color: 'blue' },
    { key: 'batDongSan', label: 'Bất động sản', desc: 'Thông báo về BĐS bạn quan tâm', icon: Home, color: 'green' },
    { key: 'khuyenMai', label: 'Khuyến mãi', desc: 'Chương trình ưu đãi từ HomeMatch', icon: Percent, color: 'pink' },
    { key: 'baoMat', label: 'Bảo mật', desc: 'Cảnh báo đăng nhập và thay đổi bảo mật', icon: ShieldCheck, color: 'red' },
    { key: 'heThong', label: 'Hệ thống', desc: 'Cập nhật tính năng và bảo trì', icon: Server, color: 'gray' }
  ];

  const handleToggle = (group, channel) => {
    updateNotifPref(group, channel, !notifPrefs[group][channel]);
  };

  return (
    <div className="set-page">
      <div className="set-page-header">
        <h1 className="set-page-title">Thông báo</h1>
        <p className="set-page-desc">Tùy chỉnh cách HomeMatch liên lạc với bạn</p>
      </div>

      <div className="set-card">
        <div style={{ padding: '20px 24px', display: 'grid', gridTemplateColumns: '1fr 60px 60px 60px', gap: '16px', borderBottom: '1px solid #F1F5F9' }}>
          <div><strong>Loại thông báo</strong></div>
          <div style={{ textAlign: 'center', fontSize: '13px', color: '#64748B' }}>In-App</div>
          <div style={{ textAlign: 'center', fontSize: '13px', color: '#64748B' }}>Email</div>
          <div style={{ textAlign: 'center', fontSize: '13px', color: '#64748B' }}>Push</div>
        </div>
        
        <div className="set-list">
          {notifGroups.map(group => {
            const Icon = group.icon;
            const prefs = notifPrefs[group.key];
            return (
              <div key={group.key} className="set-item" style={{ gridTemplateColumns: '1fr 60px 60px 60px', display: 'grid' }}>
                <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                  <div className={`set-icon-wrap bg-${group.color}-light text-${group.color}`}>
                    <Icon size={18} />
                  </div>
                  <div>
                    <div className="set-item-title">{group.label}</div>
                    <div className="set-item-desc" style={{ fontSize: '12px' }}>{group.desc}</div>
                  </div>
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                  <input type="checkbox" checked={prefs.inApp} onChange={() => handleToggle(group.key, 'inApp')} style={{ width: '16px', height: '16px', cursor: 'pointer' }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                  <input type="checkbox" checked={prefs.email} onChange={() => handleToggle(group.key, 'email')} style={{ width: '16px', height: '16px', cursor: 'pointer' }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                  <input type="checkbox" checked={prefs.push} onChange={() => handleToggle(group.key, 'push')} style={{ width: '16px', height: '16px', cursor: 'pointer' }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SettingsNotifications;
