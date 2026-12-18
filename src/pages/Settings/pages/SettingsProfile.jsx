import React, { useState, useRef } from 'react';
import { Camera } from 'lucide-react';
import { useAppContext } from '../../../context/AppContext';
import { useSettings } from '../../../context/SettingsContext';
import { userService } from '../../../services/userService';

const SettingsProfile = () => {
  const { user, updateUser } = useAppContext();
  const { showToast, saveWithDelay, saving } = useSettings();
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    name: user?.name || user?.FullName || '',
    bio: user?.bio || '',
    location: user?.location || '',
    website: user?.website || '',
  });

  const [hasChanges, setHasChanges] = useState(false);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setHasChanges(true);
  };

  const handleAvatarUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showToast('Vui lòng chọn file ảnh (PNG, JPG, WEBP)', 'error');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      showToast('Ảnh không được vượt quá 5MB', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const base64 = event.target.result;
        const updatedProfile = await userService.uploadAvatar(base64);
        
        saveWithDelay(() => {
          updateUser({ 
            avatar: `http://localhost:5000${updatedProfile.AvatarUrl}`,
            AvatarUrl: updatedProfile.AvatarUrl
          });
        }, 'Đã cập nhật ảnh đại diện thành công!');
      } catch (err) {
        showToast(err.message, 'error');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async () => {
    if (!formData.name.trim()) {
      showToast('Tên hiển thị không được để trống!', 'error');
      return;
    }
    
    try {
      const updatedProfile = await userService.updateProfile({
        FullName: formData.name,
        // The bio, location, website could be added to DB later, currently we just save name
      });
      
      saveWithDelay(() => {
        updateUser({ 
          name: updatedProfile.FullName,
          FullName: updatedProfile.FullName,
          bio: formData.bio,
          location: formData.location,
          website: formData.website
        });
        setHasChanges(false);
      }, 'Đã lưu hồ sơ cá nhân thành công!');
    } catch (error) {
      showToast(error.message, 'error');
    }
  };

  const getAvatarSrc = () => {
    if (user?.avatar && user.avatar.startsWith('http')) return user.avatar;
    if (user?.AvatarUrl) return `http://localhost:5000${user.AvatarUrl}`;
    if (user?.avatar) return user.avatar;
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'User')}&background=F59E0B&color=fff&size=200`;
  };

  return (
    <div className="set-page">
      <div className="set-page-header">
        <h1 className="set-page-title">Hồ sơ cá nhân</h1>
        <p className="set-page-desc">Quản lý thông tin hiển thị công khai</p>
      </div>

      <div className="set-card">
        <h2 className="set-card-title">Ảnh đại diện</h2>
        <div style={{ padding: '16px 24px 24px', display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ position: 'relative' }}>
            <img
              src={getAvatarSrc()}
              alt="Avatar"
              style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', border: '3px solid #E2E8F0' }}
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              style={{
                position: 'absolute', bottom: '-4px', right: '-4px',
                width: '32px', height: '32px', borderRadius: '50%',
                background: '#3B82F6', border: '2px solid #FFF',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', color: 'white'
              }}
            >
              <Camera size={14} />
            </button>
            <input ref={fileInputRef} type="file" accept="image/*" onChange={handleAvatarUpload} style={{ display: 'none' }} />
          </div>
          <div>
            <p style={{ fontSize: '14px', fontWeight: '600', color: '#1E293B', margin: '0 0 4px 0' }}>{user?.name}</p>
            <p style={{ fontSize: '12px', color: '#64748B', margin: 0 }}>PNG, JPG hoặc WEBP. Tối đa 5MB.</p>
          </div>
        </div>
      </div>

      <div className="set-card">
        <h2 className="set-card-title">Thông tin hồ sơ</h2>
        <div style={{ padding: '0 24px 24px' }}>
          <div className="set-input-group">
            <label>Tên hiển thị</label>
            <input className="set-input" value={formData.name} onChange={(e) => handleChange('name', e.target.value)} />
          </div>
          <div className="set-input-group">
            <label>Giới thiệu</label>
            <textarea
              className="set-input"
              rows="3"
              placeholder="Viết vài dòng giới thiệu về bạn..."
              value={formData.bio}
              onChange={(e) => handleChange('bio', e.target.value)}
              style={{ resize: 'vertical' }}
            />
          </div>
          <div className="set-input-group">
            <label>Vị trí</label>
            <input className="set-input" placeholder="VD: TP. Hồ Chí Minh" value={formData.location} onChange={(e) => handleChange('location', e.target.value)} />
          </div>
          <div className="set-input-group">
            <label>Website</label>
            <input className="set-input" placeholder="https://" value={formData.website} onChange={(e) => handleChange('website', e.target.value)} />
          </div>
        </div>
        <div className="set-actions">
          <button className="set-btn set-btn-primary" onClick={handleSave} disabled={saving || !hasChanges}>
            {saving ? 'Đang lưu...' : 'Lưu thay đổi'}
          </button>
          {hasChanges && <button className="set-btn set-btn-secondary" onClick={() => { setFormData({ name: user?.name || user?.FullName || '', bio: user?.bio || '', location: user?.location || '', website: user?.website || '' }); setHasChanges(false); }}>Hủy</button>}
        </div>
      </div>
    </div>
  );
};

export default SettingsProfile;
