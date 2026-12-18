import React, { useState } from 'react';
import { X } from 'lucide-react';
import './AdminModal.css';

const AdminRoleModal = ({ isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    desc: ''
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      id: formData.name.toLowerCase().replace(/\s+/g, '_'),
      name: formData.name,
      desc: formData.desc,
      users: 0
    });
    setFormData({ name: '', desc: '' });
  };

  return (
    <div className="admin-modal-overlay">
      <div className="admin-modal-content" style={{ width: '400px' }}>
        <div className="admin-modal-header">
          <h3>Tạo Vai trò mới</h3>
          <button type="button" className="admin-modal-close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="admin-modal-body">
            <div className="admin-form-group">
              <label>Tên Vai trò</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} className="admin-form-input" required placeholder="VD: Kế toán" />
            </div>
            
            <div className="admin-form-group">
              <label>Mô tả ngắn</label>
              <input type="text" name="desc" value={formData.desc} onChange={handleChange} className="admin-form-input" required placeholder="VD: Quản lý thu chi và hóa đơn" />
            </div>
          </div>
          
          <div className="admin-modal-footer">
            <button type="button" className="admin-btn" onClick={onClose}>Hủy</button>
            <button type="submit" className="admin-btn primary">
              Thêm mới
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminRoleModal;
