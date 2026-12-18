import React, { useState, useEffect } from 'react';
import { X, Save } from 'lucide-react';
import './AdminModal.css';

const AdminArchitectModal = ({ isOpen, onClose, onSave, architect = null }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    role: 'Architect' // Hardcode the role to Architect
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (architect) {
      setFormData({
        fullName: architect.Name || '',
        email: architect.Email || '',
        phone: architect.Phone || '',
        password: '',
        role: 'Architect'
      });
    } else {
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        password: '',
        role: 'Architect'
      });
    }
    setError('');
  }, [architect, isOpen]);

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
      if (architect) {
        // Edit mode (not fully implemented yet, just simulate save)
        onSave();
      } else {
        // Add mode
        const authService = require('../../../services/authService').authService;
        await authService.register(formData);
        onSave();
      }
    } catch (err) {
      setError(err.message || 'Lỗi xảy ra');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-modal-overlay">
      <div className="admin-modal-content" style={{ width: '450px' }}>
        <div className="admin-modal-header">
          <h3>{architect ? 'Chỉnh sửa Kiến trúc sư' : 'Thêm Kiến trúc sư mới'}</h3>
          <button type="button" className="admin-modal-close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="admin-modal-body">
            {error && <div className="admin-modal-error">{error}</div>}
            
            <div className="admin-form-group">
              <label>Họ và Tên</label>
              <input 
                type="text" 
                name="fullName"
                value={formData.fullName} 
                onChange={handleChange} 
                className="admin-form-input" 
                required 
                placeholder="VD: KTS. Trần Văn B"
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
                disabled={!!architect}
                placeholder="VD: tranvanb@email.com"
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

            {!architect && (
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
          </div>
          
          <div className="admin-modal-footer">
            <button type="button" className="admin-btn" onClick={onClose} disabled={loading}>Hủy</button>
            <button type="submit" className="admin-btn primary" disabled={loading}>
              <Save size={16} style={{ marginRight: '6px' }} />
              {loading ? 'Đang lưu...' : (architect ? 'Lưu thay đổi' : 'Thêm mới')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminArchitectModal;
