import React, { useState } from 'react';
import { Mail, Phone, ChevronRight } from 'lucide-react';
import { useAppContext } from '../../../context/AppContext';
import { useSettings } from '../../../context/SettingsContext';
import { userService } from '../../../services/userService';

const SettingsAccount = () => {
  const { user, updateUser } = useAppContext();
  const { showToast, saveWithDelay, saving } = useSettings();
  const [editField, setEditField] = useState(null);
  const [formData, setFormData] = useState({
    name: user?.name || user?.FullName || '',
    email: user?.email || '',
    phone: user?.phone || '',
  });

  const handleSave = async (field) => {
    if (!formData[field]?.trim()) {
      showToast('Trường này không được để trống!', 'error');
      return;
    }
    
    try {
      const updateData = {};
      if (field === 'name') updateData.FullName = formData[field];
      if (field === 'phone') updateData.Phone = formData[field];
      
      // Since Email is usually immutable or needs complex flow, we only update if it's name or phone
      if (field === 'name' || field === 'phone') {
        const updatedProfile = await userService.updateProfile(updateData);
        saveWithDelay(() => {
          updateUser({ 
            [field]: formData[field],
            FullName: updatedProfile.FullName,
            Phone: updatedProfile.Phone 
          });
          setEditField(null);
        }, `Đã cập nhật ${field === 'name' ? 'tên' : 'số điện thoại'} thành công!`);
      } else {
        // Mock email update
        saveWithDelay(() => {
          updateUser({ [field]: formData[field] });
          setEditField(null);
        }, `Đã gửi link xác nhận đến email mới!`);
      }
    } catch (error) {
      showToast(error.message, 'error');
    }
  };

  const renderField = (label, field, icon, type = 'text') => {
    const Icon = icon;
    const isEditing = editField === field;

    return (
      <div className="set-item">
        <div className={`set-icon-wrap bg-blue-light text-blue`}>
          <Icon size={20} />
        </div>
        <div className="set-info">
          <h4 className="set-item-title">{label}</h4>
          {isEditing ? (
            <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
              <input
                type={type}
                className="set-input"
                value={formData[field]}
                onChange={(e) => setFormData(prev => ({ ...prev, [field]: e.target.value }))}
                autoFocus
                style={{ flex: 1 }}
              />
              <button className="set-btn set-btn-primary" disabled={saving} onClick={() => handleSave(field)}>
                {saving ? 'Đang lưu...' : 'Lưu'}
              </button>
              <button className="set-btn set-btn-secondary" onClick={() => setEditField(null)}>Hủy</button>
            </div>
          ) : (
            <p className="set-item-desc">{formData[field] || user?.[field] || 'Chưa thiết lập'}</p>
          )}
        </div>
        {!isEditing && (
          <button className="set-btn set-btn-outline" onClick={() => setEditField(field)} style={{ fontSize: '13px', padding: '6px 14px' }}>
            Thay đổi
          </button>
        )}
      </div>
    );
  };

  return (
    <div className="set-page">
      <div className="set-page-header">
        <h1 className="set-page-title">Tài khoản</h1>
        <p className="set-page-desc">Quản lý thông tin tài khoản cốt lõi</p>
      </div>

      <div className="set-card">
        <h2 className="set-card-title">Thông tin tài khoản</h2>
        <div className="set-list">
          {renderField('Tên hiển thị', 'name', Mail)}
          {renderField('Địa chỉ email', 'email', Mail, 'email')}
          {renderField('Số điện thoại', 'phone', Phone, 'tel')}
        </div>
      </div>

      <div className="set-card">
        <h2 className="set-card-title">Trạng thái xác minh</h2>
        <div className="set-list">
          <div className="set-item">
            <div className="set-icon-wrap bg-green-light text-green"><Mail size={20} /></div>
            <div className="set-info">
              <h4 className="set-item-title">Email</h4>
              <p className="set-item-desc">{user?.email}</p>
            </div>
            <span className="set-badge set-badge-green">Đã xác minh</span>
          </div>
          <div className="set-item">
            <div className="set-icon-wrap bg-green-light text-green"><Phone size={20} /></div>
            <div className="set-info">
              <h4 className="set-item-title">Số điện thoại</h4>
              <p className="set-item-desc">{user?.phone || 'Chưa có'}</p>
            </div>
            <span className={`set-badge ${user?.phone ? 'set-badge-green' : 'set-badge-orange'}`}>
              {user?.phone ? 'Đã xác minh' : 'Chưa xác minh'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsAccount;
