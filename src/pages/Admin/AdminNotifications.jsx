import React, { useState } from 'react';
import { Send, Users, User, HardHat, Bell } from 'lucide-react';
import { notificationService } from '../../services/notificationService';
import './AdminUsers.css'; // Reuse existing styles

const AdminNotifications = () => {
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [targetType, setTargetType] = useState('All');
  const [loading, setLoading] = useState(false);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!title.trim() || !message.trim()) {
      alert('Vui lòng nhập đầy đủ tiêu đề và nội dung thông báo!');
      return;
    }
    
    if (!window.confirm('Bạn có chắc chắn muốn gửi thông báo này đi? Hành động này không thể hoàn tác.')) {
      return;
    }

    setLoading(true);
    try {
      const response = await notificationService.sendAdminNotification(title, message, targetType);
      alert(response.message || 'Gửi thông báo thành công!');
      setTitle('');
      setMessage('');
      setTargetType('All');
    } catch (error) {
      console.error(error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Gửi Thông báo</h1>
          <p className="admin-page-desc">Tạo và gửi thông báo hệ thống đến người dùng theo thời gian thực (Push notification qua Socket.io).</p>
        </div>
      </div>
      
      <div className="admin-card" style={{ maxWidth: '800px', margin: '0 auto', marginTop: '20px' }}>
        <div style={{ padding: '24px' }}>
          <form onSubmit={handleSend}>
            
            <div className="admin-form-group" style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Đối tượng nhận thông báo</label>
              <div className="notification-target-options" style={{ display: 'flex', gap: '15px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                  <input 
                    type="radio" 
                    value="All" 
                    checked={targetType === 'All'} 
                    onChange={(e) => setTargetType(e.target.value)} 
                  />
                  <div className={`target-option ${targetType === 'All' ? 'active' : ''}`} style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '8px 12px', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
                    <Users size={16} className={targetType === 'All' ? 'text-blue' : ''} />
                    <span>Tất cả người dùng</span>
                  </div>
                </label>
                
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                  <input 
                    type="radio" 
                    value="Customers" 
                    checked={targetType === 'Customers'} 
                    onChange={(e) => setTargetType(e.target.value)} 
                  />
                  <div className={`target-option ${targetType === 'Customers' ? 'active' : ''}`} style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '8px 12px', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
                    <User size={16} className={targetType === 'Customers' ? 'text-blue' : ''} />
                    <span>Chỉ Khách hàng</span>
                  </div>
                </label>
                
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                  <input 
                    type="radio" 
                    value="Architects" 
                    checked={targetType === 'Architects'} 
                    onChange={(e) => setTargetType(e.target.value)} 
                  />
                  <div className={`target-option ${targetType === 'Architects' ? 'active' : ''}`} style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '8px 12px', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
                    <HardHat size={16} className={targetType === 'Architects' ? 'text-blue' : ''} />
                    <span>Chỉ Kiến trúc sư</span>
                  </div>
                </label>
              </div>
            </div>

            <div className="admin-form-group" style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Tiêu đề thông báo</label>
              <input 
                type="text" 
                className="admin-form-input" 
                placeholder="VD: Cập nhật hệ thống mới, Giảm giá 50% thiết kế..." 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                style={{ width: '100%' }}
              />
            </div>

            <div className="admin-form-group" style={{ marginBottom: '24px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Nội dung chi tiết</label>
              <textarea 
                className="admin-form-input" 
                placeholder="Nhập nội dung đầy đủ của thông báo..." 
                rows="6"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                style={{ width: '100%', resize: 'vertical' }}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button 
                type="submit" 
                className="admin-btn primary" 
                disabled={loading}
                style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 24px', fontSize: '15px' }}
              >
                {loading ? 'Đang gửi thông báo...' : (
                  <>
                    <Send size={18} />
                    <span>Gửi Thông Báo Ngay</span>
                  </>
                )}
              </button>
            </div>
            
          </form>
        </div>
      </div>
      
      <div style={{ maxWidth: '800px', margin: '20px auto', padding: '16px', background: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
        <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#475569', marginBottom: '8px' }}>
          <Bell size={16} /> <span>Lưu ý khi gửi thông báo</span>
        </h4>
        <ul style={{ color: '#64748b', fontSize: '14px', margin: 0, paddingLeft: '20px' }}>
          <li>Thông báo sẽ hiển thị ngay lập tức (Real-time) trên quả chuông của các tài khoản đang online.</li>
          <li>Người dùng offline sẽ nhận được thông báo khi họ đăng nhập lại vào hệ thống.</li>
          <li>Vui lòng kiểm tra kỹ chính tả trước khi gửi vì thông báo không thể thu hồi.</li>
        </ul>
      </div>
    </div>
  );
};

export default AdminNotifications;
