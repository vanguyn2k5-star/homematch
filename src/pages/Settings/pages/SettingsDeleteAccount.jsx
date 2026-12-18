import React, { useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../../context/AppContext';
import { useSettings } from '../../../context/SettingsContext';

const SettingsDeleteAccount = () => {
  const navigate = useNavigate();
  const { logout, user } = useAppContext();
  const { showToast } = useSettings();
  const [step, setStep] = useState(1); // 1: info, 2: confirm, 3: final
  const [confirmText, setConfirmText] = useState('');
  const [password, setPassword] = useState('');
  const [reason, setReason] = useState('');

  const consequences = [
    'Tất cả thông tin hồ sơ cá nhân',
    'Tin nhắn và lịch sử tư vấn',
    'Dự án và thiết kế đã lưu',
    'Đơn hàng và lịch sử giao dịch',
    'Danh sách bất động sản yêu thích',
    'Lịch hẹn và lịch sử tương tác',
  ];

  const handleDelete = async () => {
    if (confirmText !== 'XÓA TÀI KHOẢN') {
      return showToast('Vui lòng nhập đúng "XÓA TÀI KHOẢN" để xác nhận', 'error');
    }
    if (!password) {
      return showToast('Vui lòng nhập mật khẩu để xác nhận!', 'error');
    }

    try {
      const { userService } = await import('../../../services/userService');
      await userService.deleteAccount(password);

      // Clear all user data from localStorage
      const keysToRemove = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key.startsWith('hm_')) keysToRemove.push(key);
      }
      keysToRemove.forEach(k => localStorage.removeItem(k));

      logout();
      showToast('Tài khoản đã được xóa', 'success');
      navigate('/dang-nhap');
    } catch (error) {
      showToast(error.message, 'error');
    }
  };

  return (
    <div className="set-page">
      <div className="set-page-header">
        <h1 className="set-page-title" style={{ color: '#DC2626' }}>Xóa tài khoản</h1>
        <p className="set-page-desc">Hành động này không thể hoàn tác</p>
      </div>

      {step === 1 && (
        <div className="set-danger-zone">
          <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', marginBottom: '24px' }}>
            <AlertTriangle size={28} color="#DC2626" />
            <div>
              <h3 className="set-danger-title">Bạn sắp xóa tài khoản HomeMatch</h3>
              <p className="set-danger-desc">
                Khi bạn xóa tài khoản, tất cả dữ liệu liên quan sẽ bị xóa vĩnh viễn và không thể khôi phục. Dưới đây là những dữ liệu sẽ bị ảnh hưởng:
              </p>
            </div>
          </div>

          <div style={{ background: '#FFF', borderRadius: '8px', padding: '16px', marginBottom: '24px' }}>
            {consequences.map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 0', borderBottom: i < consequences.length - 1 ? '1px solid #FEE2E2' : 'none' }}>
                <span style={{ color: '#EF4444' }}>✕</span>
                <span style={{ fontSize: '14px', color: '#7F1D1D' }}>{item}</span>
              </div>
            ))}
          </div>

          <button className="set-btn set-btn-danger" onClick={() => setStep(2)} style={{ width: '100%' }}>
            Tôi hiểu, tiếp tục
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="set-card" style={{ borderColor: '#FECACA' }}>
          <div style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '700', color: '#DC2626', margin: '0 0 20px 0' }}>Lý do xóa tài khoản (tùy chọn)</h3>
            <div className="set-input-group">
              <label>Chia sẻ lý do bạn muốn rời HomeMatch</label>
              <textarea className="set-input" rows="3" placeholder="VD: Tôi đã tìm được nhà rồi..." value={reason} onChange={e => setReason(e.target.value)} style={{ resize: 'vertical' }} />
            </div>

            <h3 style={{ fontSize: '16px', fontWeight: '700', color: '#DC2626', margin: '24px 0 16px 0' }}>Xác nhận xóa</h3>
            <div className="set-input-group">
              <label>Nhập mật khẩu hiện tại</label>
              <input type="password" className="set-input" value={password} onChange={e => setPassword(e.target.value)} placeholder="Mật khẩu của bạn" />
            </div>
            <div className="set-input-group">
              <label>Nhập <strong style={{ color: '#DC2626' }}>XÓA TÀI KHOẢN</strong> để xác nhận</label>
              <input className="set-input" value={confirmText} onChange={e => setConfirmText(e.target.value)} placeholder="Nhập chính xác: XÓA TÀI KHOẢN" />
            </div>

            <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
              <button className="set-btn set-btn-secondary" onClick={() => setStep(1)} style={{ flex: 1 }}>
                Quay lại
              </button>
              <button
                className="set-btn set-btn-danger"
                onClick={handleDelete}
                disabled={confirmText !== 'XÓA TÀI KHOẢN' || !password}
                style={{ flex: 1 }}
              >
                Xóa tài khoản vĩnh viễn
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SettingsDeleteAccount;
