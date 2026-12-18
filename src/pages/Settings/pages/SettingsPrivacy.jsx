import React from 'react';
import { Eye, MessageCircle, Clock, Activity } from 'lucide-react';
import { useSettings } from '../../../context/SettingsContext';

const SettingsPrivacy = () => {
  const { privacyPrefs, updatePrivacyPref } = useSettings();

  return (
    <div className="set-page">
      <div className="set-page-header">
        <h1 className="set-page-title">Quyền riêng tư</h1>
        <p className="set-page-desc">Quản lý ai có thể xem thông tin và liên hệ với bạn</p>
      </div>

      <div className="set-card">
        <h2 className="set-card-title">Hiển thị hồ sơ</h2>
        <div className="set-list">
          <div className="set-item" style={{ alignItems: 'flex-start' }}>
            <div className="set-icon-wrap bg-purple-light text-purple"><Eye size={20} /></div>
            <div className="set-info">
              <h4 className="set-item-title" style={{ marginBottom: '12px' }}>Ai có thể xem hồ sơ của bạn</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <label className="set-radio-item" style={{ padding: '0', border: 'none' }}>
                  <span>Công khai (Tất cả mọi người)</span>
                  <input type="radio" name="profileVisibility" checked={privacyPrefs.profileVisibility === 'public'} onChange={() => updatePrivacyPref('profileVisibility', 'public')} />
                </label>
                <label className="set-radio-item" style={{ padding: '0', border: 'none' }}>
                  <span>Giới hạn (Chỉ người có liên kết / chuyên gia)</span>
                  <input type="radio" name="profileVisibility" checked={privacyPrefs.profileVisibility === 'limited'} onChange={() => updatePrivacyPref('profileVisibility', 'limited')} />
                </label>
                <label className="set-radio-item" style={{ padding: '0', border: 'none' }}>
                  <span>Riêng tư (Chỉ mình tôi)</span>
                  <input type="radio" name="profileVisibility" checked={privacyPrefs.profileVisibility === 'private'} onChange={() => updatePrivacyPref('profileVisibility', 'private')} />
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="set-card">
        <h2 className="set-card-title">Liên hệ & Nhắn tin</h2>
        <div className="set-list">
          <div className="set-item" style={{ alignItems: 'flex-start' }}>
            <div className="set-icon-wrap bg-blue-light text-blue"><MessageCircle size={20} /></div>
            <div className="set-info">
              <h4 className="set-item-title" style={{ marginBottom: '12px' }}>Ai có thể gửi tin nhắn cho bạn</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <label className="set-radio-item" style={{ padding: '0', border: 'none' }}>
                  <span>Mọi người</span>
                  <input type="radio" name="messagingPermission" checked={privacyPrefs.messagingPermission === 'everyone'} onChange={() => updatePrivacyPref('messagingPermission', 'everyone')} />
                </label>
                <label className="set-radio-item" style={{ padding: '0', border: 'none' }}>
                  <span>Chỉ người trong danh bạ / Chuyên gia đang làm việc</span>
                  <input type="radio" name="messagingPermission" checked={privacyPrefs.messagingPermission === 'contacts'} onChange={() => updatePrivacyPref('messagingPermission', 'contacts')} />
                </label>
                <label className="set-radio-item" style={{ padding: '0', border: 'none' }}>
                  <span>Không ai cả</span>
                  <input type="radio" name="messagingPermission" checked={privacyPrefs.messagingPermission === 'nobody'} onChange={() => updatePrivacyPref('messagingPermission', 'nobody')} />
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="set-card">
        <h2 className="set-card-title">Trạng thái hoạt động</h2>
        <div className="set-list">
          <div className="set-item">
            <div className="set-icon-wrap bg-green-light text-green"><Clock size={20} /></div>
            <div className="set-info">
              <h4 className="set-item-title">Hiển thị trạng thái Online</h4>
              <p className="set-item-desc">Cho phép người khác thấy bạn đang hoạt động</p>
            </div>
            <div className={`set-toggle ${privacyPrefs.showOnlineStatus ? 'active' : ''}`} onClick={() => updatePrivacyPref('showOnlineStatus', !privacyPrefs.showOnlineStatus)}>
              <div className="set-toggle-thumb"></div>
            </div>
          </div>
          <div className="set-item">
            <div className="set-icon-wrap bg-orange-light text-orange"><Activity size={20} /></div>
            <div className="set-info">
              <h4 className="set-item-title">Hiển thị hoạt động gần đây</h4>
              <p className="set-item-desc">Cho phép xem các thiết kế, dự án bạn tương tác công khai</p>
            </div>
            <div className={`set-toggle ${privacyPrefs.showRecentActivity ? 'active' : ''}`} onClick={() => updatePrivacyPref('showRecentActivity', !privacyPrefs.showRecentActivity)}>
              <div className="set-toggle-thumb"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPrivacy;
