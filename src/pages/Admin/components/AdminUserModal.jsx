import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import './AdminModal.css';
import { userService } from '../../../services/userService'; // Adjust path based on location

const AdminUserModal = ({ isOpen, onClose, user, onSave }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    fullName: '',
    phone: '',
    role: 'User'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      setFormData({
        email: user.Email || '',
        password: '', // Leave blank for edit unless changing
        fullName: user.FullName || '',
        phone: user.Phone || '',
        role: user.Role || 'User'
      });
    } else {
      setFormData({
        email: '',
        password: '',
        fullName: '',
        phone: '',
        role: 'User'
      });
    }
    setError('');
  }, [user, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      if (user) {
        // Edit mode - Not implemented in backend yet, just mock success for now
        // await userService.updateUserAdmin(user.UserId, formData);
        onSave();
      } else {
        // Add mode
        const authService = require('../../../services/authService').authService;
        await authService.register(formData);
        onSave();
      }
    } catch (err) {
      setError(err.message || 'Có lỗi xảy ra');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-modal-overlay">
      <div className="admin-modal-content">
        <div className="admin-modal-header">
          <h3>{user ? 'Chỉnh sửa Người dùng' : 'Thêm Người dùng mới'}</h3>
          <button className="admin-modal-close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="admin-modal-body">
            {error && <div className="p-3 bg-red-50 text-red text-sm rounded-md">{error}</div>}
            
            <div className="admin-form-group">
              <label>Họ và Tên</label>
              <input 
                type="text" 
                name="fullName"
                value={formData.fullName} 
                onChange={handleChange} 
                className="admin-form-input" 
                required 
                placeholder="VD: Nguyễn Văn A"
              />
            </div>
            
            <div className="admin-form-group">
              <label>Email</label>
              <input 
                type="email" 
                name="email"
                value={formData.email} 
                onChange={handleChange} 
                className="admin-form-input" 
                required 
                disabled={!!user} // Email cannot be changed during edit easily
                placeholder="VD: nguyenvana@email.com"
              />
            </div>
            
            <div className="admin-form-group">
              <label>Số điện thoại</label>
              <input 
                type="tel" 
                name="phone"
                value={formData.phone} 
                onChange={handleChange} 
                className="admin-form-input" 
                placeholder="VD: 0901234567"
              />
            </div>

            {!user && (
              <div className="admin-form-group">
                <label>Mật khẩu khởi tạo</label>
                <input 
                  type="password" 
                  name="password"
                  value={formData.password} 
                  onChange={handleChange} 
                  className="admin-form-input" 
                  required 
                  placeholder="Nhập mật khẩu ít nhất 8 ký tự..."
                />
              </div>
            )}
            
            <div className="admin-form-group">
              <label>Vai trò hệ thống</label>
              <select 
                name="role"
                value={formData.role} 
                onChange={handleChange} 
                className="admin-form-input"
              >
                <option value="User">Khách hàng</option>
                <option value="Architect">Kiến trúc sư</option>
                <option value="Seller">Người bán</option>
                <option value="Admin">Quản trị viên</option>
              </select>
            </div>
          </div>
          
          <div className="admin-modal-footer">
            <button type="button" className="admin-btn" onClick={onClose}>Hủy</button>
            <button type="submit" className="admin-btn primary" disabled={loading}>
              {loading ? 'Đang lưu...' : 'Lưu lại'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminUserModal;
