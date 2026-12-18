import React, { useState, useEffect } from 'react';
import { ShieldCheck, Key, Smartphone, AlertTriangle, ScanFace, Trash2, Plus, CheckCircle2 } from 'lucide-react';
import { useSettings } from '../../../context/SettingsContext';
import { userService } from '../../../services/userService';
import { authService } from '../../../services/authService';

const SettingsSecurity = () => {
  const { securityState, updateSecurityState, showToast, saveWithDelay, saving } = useSettings();
  
  // Password State
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [pwdForm, setPwdForm] = useState({ current: '', new: '', confirm: '' });

  // Passkey State
  const [passkeys, setPasskeys] = useState([]);
  const [loadingPasskeys, setLoadingPasskeys] = useState(false);
  const [setupState, setSetupState] = useState('idle'); 
  const [setupError, setSetupError] = useState('');

  useEffect(() => {
    fetchPasskeys();
  }, []);

  const fetchPasskeys = async () => {
    try {
      setLoadingPasskeys(true);
      const data = await authService.getPasskeys();
      setPasskeys(data || []);
    } catch (err) {
      console.error('Fetch passkeys error:', err);
    } finally {
      setLoadingPasskeys(false);
    }
  };

  const handlePasswordSave = async () => {
    if (!pwdForm.current || !pwdForm.new || !pwdForm.confirm) {
      return showToast('Vui lòng điền đầy đủ thông tin!', 'error');
    }
    if (pwdForm.new !== pwdForm.confirm) {
      return showToast('Mật khẩu xác nhận không khớp!', 'error');
    }
    
    try {
      await userService.changePassword(pwdForm.current, pwdForm.new);
      saveWithDelay(() => {
        updateSecurityState('passwordLastChanged', new Date().toISOString());
        setIsChangingPassword(false);
        setPwdForm({ current: '', new: '', confirm: '' });
      }, 'Đã cập nhật mật khẩu thành công!');
    } catch (error) {
      showToast(error.message, 'error');
    }
  };

  const handleAddPasskey = async () => {
    setSetupState('loading');
    setSetupError('');
    try {
      await authService.registerPasskey();
      setSetupState('success');
      fetchPasskeys();
      setTimeout(() => {
        setSetupState('idle');
      }, 4000);
    } catch (err) {
      setSetupState('error');
      setSetupError(err.message);
      setTimeout(() => setSetupState('idle'), 5000);
    }
  };

  const handleDeletePasskey = async (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa phương thức đăng nhập này? Bạn sẽ không thể dùng nó để đăng nhập nữa.')) {
      try {
        await authService.deletePasskey(id);
        showToast('Đã xóa Passkey thành công!', 'success');
        fetchPasskeys();
      } catch (err) {
        showToast(err.message, 'error');
      }
    }
  };

  return (
    <div className="set-page">
      <div className="set-page-header">
        <h1 className="set-page-title">Bảo mật</h1>
        <p className="set-page-desc">Quản lý mật khẩu và các phương thức bảo mật tài khoản</p>
      </div>

      {/* THIẾT LẬP PASSKEY & FACE ID */}
      <div className="set-card" style={{ border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }}>
        <div style={{ padding: '24px', borderBottom: '1px solid #f1f5f9' }}>
          <h2 className="set-card-title" style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ScanFace size={24} className="text-blue" />
            Passkey & Face ID
          </h2>
          <p style={{ color: '#64748B', fontSize: '14px', marginTop: '4px' }}>
            Đăng nhập nhanh và an toàn hơn bằng phương thức xác thực trên thiết bị của bạn (Face ID, Touch ID, Windows Hello).
          </p>
          <div style={{ marginTop: '12px', padding: '12px', background: '#F8FAFC', borderRadius: '8px', fontSize: '13px', color: '#475569' }}>
            <strong>Lưu ý:</strong> HomeMatch không lưu ảnh khuôn mặt của bạn. Việc xác minh sinh trắc học được thực hiện an toàn trên thiết bị thông qua chuẩn Passkey/WebAuthn.
          </div>
        </div>

        <div style={{ padding: '24px' }}>
          {setupState === 'loading' && (
            <div style={{ textAlign: 'center', padding: '20px', color: '#3B82F6' }}>
              <div className="spinner" style={{ margin: '0 auto 12px', border: '3px solid #E2E8F0', borderTopColor: '#3B82F6', borderRadius: '50%', width: '24px', height: '24px', animation: 'spin 1s linear infinite' }}></div>
              <p>Đang chuẩn bị bảo mật. Hãy xác nhận danh tính trên thiết bị của bạn...</p>
            </div>
          )}

          {setupState === 'success' && (
            <div style={{ textAlign: 'center', padding: '20px', color: '#10B981', background: '#ECFDF5', borderRadius: '8px', marginBottom: '16px' }}>
              <CheckCircle2 size={32} style={{ margin: '0 auto 8px' }} />
              <h4 style={{ margin: '0 0 4px' }}>Thiết lập thành công</h4>
              <p style={{ fontSize: '14px', margin: 0 }}>Từ lần sau, bạn có thể dùng thiết bị này để đăng nhập nhanh chóng.</p>
            </div>
          )}

          {setupState === 'error' && (
            <div style={{ textAlign: 'center', padding: '16px', color: '#EF4444', background: '#FEF2F2', borderRadius: '8px', marginBottom: '16px' }}>
              <AlertTriangle size={24} style={{ margin: '0 auto 8px' }} />
              <p style={{ margin: 0, fontSize: '14px' }}>{setupError}</p>
            </div>
          )}

          {setupState === 'idle' && (
            <>
              {loadingPasskeys ? (
                <p style={{ color: '#94A3B8', fontSize: '14px' }}>Đang tải dữ liệu...</p>
              ) : passkeys.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
                  <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#334155', margin: 0 }}>Passkey của bạn</h4>
                  {passkeys.map(pk => (
                    <div key={pk.Id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', border: '1px solid #E2E8F0', borderRadius: '8px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ background: '#EFF6FF', color: '#3B82F6', padding: '10px', borderRadius: '50%' }}>
                          <ShieldCheck size={20} />
                        </div>
                        <div>
                          <h5 style={{ margin: '0 0 4px', fontSize: '15px', color: '#1E293B' }}>{pk.DeviceName || 'Thiết bị bảo mật'}</h5>
                          <p style={{ margin: 0, fontSize: '13px', color: '#64748B' }}>
                            Thêm ngày {new Date(pk.CreatedAt).toLocaleDateString('vi-VN')} • Sử dụng lần cuối: {new Date(pk.LastUsedAt).toLocaleDateString('vi-VN')}
                          </p>
                        </div>
                      </div>
                      <button 
                        onClick={() => handleDeletePasskey(pk.Id)}
                        style={{ background: 'none', border: 'none', color: '#EF4444', cursor: 'pointer', padding: '8px' }}
                        title="Xóa thiết bị"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '30px 20px', border: '1px dashed #CBD5E1', borderRadius: '8px', marginBottom: '20px' }}>
                  <ShieldCheck size={32} color="#94A3B8" style={{ margin: '0 auto 12px' }} />
                  <p style={{ margin: 0, color: '#64748B', fontSize: '14px' }}>Bạn chưa thiết lập phương thức đăng nhập bằng Passkey / Face ID.</p>
                </div>
              )}

              <button 
                className="set-btn set-btn-primary" 
                onClick={handleAddPasskey}
                style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                <Plus size={16} /> Thêm thiết bị đăng nhập nhanh
              </button>
            </>
          )}
        </div>
      </div>

      <div className="set-card">
        <h2 className="set-card-title">Mật khẩu</h2>
        {!isChangingPassword ? (
          <div className="set-list">
            <div className="set-item">
              <div className="set-icon-wrap bg-blue-light text-blue"><Key size={20} /></div>
              <div className="set-info">
                <h4 className="set-item-title">Mật khẩu đăng nhập</h4>
                <p className="set-item-desc">Đổi mật khẩu định kỳ để bảo vệ tài khoản</p>
              </div>
              <button className="set-btn set-btn-outline" onClick={() => setIsChangingPassword(true)}>
                Đổi mật khẩu
              </button>
            </div>
          </div>
        ) : (
          <div style={{ padding: '0 24px 24px' }}>
            <div className="set-input-group">
              <label>Mật khẩu hiện tại</label>
              <input type="password" className="set-input" value={pwdForm.current} onChange={e => setPwdForm(p => ({ ...p, current: e.target.value }))} />
            </div>
            <div className="set-input-group">
              <label>Mật khẩu mới</label>
              <input type="password" className="set-input" value={pwdForm.new} onChange={e => setPwdForm(p => ({ ...p, new: e.target.value }))} />
            </div>
            <div className="set-input-group">
              <label>Xác nhận mật khẩu mới</label>
              <input type="password" className="set-input" value={pwdForm.confirm} onChange={e => setPwdForm(p => ({ ...p, confirm: e.target.value }))} />
            </div>
            <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
              <button className="set-btn set-btn-primary" onClick={handlePasswordSave} disabled={saving}>
                {saving ? 'Đang lưu...' : 'Lưu mật khẩu mới'}
              </button>
              <button className="set-btn set-btn-secondary" onClick={() => setIsChangingPassword(false)}>Hủy</button>
            </div>
          </div>
        )}
      </div>

      <div className="set-card">
        <h2 className="set-card-title">Xác thực 2 bước (2FA)</h2>
        <div className="set-list">
          <div className="set-item">
            <div className="set-icon-wrap bg-green-light text-green"><Smartphone size={20} /></div>
            <div className="set-info">
              <h4 className="set-item-title">Bảo vệ tài khoản bằng SMS</h4>
              <p className="set-item-desc">Yêu cầu mã xác nhận từ điện thoại khi đăng nhập</p>
            </div>
            <div 
              className={`set-toggle ${securityState.twoFactorEnabled ? 'active' : ''}`}
              onClick={() => {
                saveWithDelay(() => updateSecurityState('twoFactorEnabled', !securityState.twoFactorEnabled), 
                  `Đã ${!securityState.twoFactorEnabled ? 'bật' : 'tắt'} xác thực 2 bước`
                );
              }}
            >
              <div className="set-toggle-thumb"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsSecurity;
