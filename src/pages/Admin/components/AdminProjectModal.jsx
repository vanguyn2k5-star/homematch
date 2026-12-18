import React, { useState, useEffect } from 'react';
import { X, Save } from 'lucide-react';
import './AdminModal.css';

const AdminProjectModal = ({ isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    userId: '',
    title: '',
    description: '',
    budget: '',
    status: 'Planning'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [users, setUsers] = useState([]);

  useEffect(() => {
    if (isOpen) {
      setFormData({
        userId: '1',
        title: '',
        description: '',
        budget: '',
        status: 'Planning'
      });
      setError('');
      // Mock users list for admin to select owner
      setUsers([
        { id: 1, name: 'Khách Hàng 1' },
        { id: 2, name: 'Trần Thị B' }
      ]);
    }
  }, [isOpen]);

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
      // Typically call API to create project here
      alert('Đã thêm dự án thành công (Demo)');
      onSave();
    } catch (err) {
      setError(err.message || 'Lỗi xảy ra');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-modal-overlay">
      <div className="admin-modal-content" style={{ width: '500px' }}>
        <div className="admin-modal-header">
          <h3>Thêm Dự án mới</h3>
          <button type="button" className="admin-modal-close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="admin-modal-body">
            {error && <div className="admin-modal-error">{error}</div>}
            
            <div className="admin-form-group">
              <label>Khách hàng (Chủ đầu tư)</label>
              <select name="userId" value={formData.userId} onChange={handleChange} className="admin-form-input" required>
                {users.map(u => (
                  <option key={u.id} value={u.id}>{u.name}</option>
                ))}
              </select>
            </div>
            
            <div className="admin-form-group">
              <label>Tên dự án</label>
              <input type="text" name="title" value={formData.title} onChange={handleChange} className="admin-form-input" placeholder="VD: Biệt thự nghỉ dưỡng..." required />
            </div>
            
            <div className="admin-form-group">
              <label>Mô tả tổng quan</label>
              <textarea name="description" value={formData.description} onChange={handleChange} className="admin-form-input" rows="3" />
            </div>
            
            <div className="admin-form-group">
              <label>Ngân sách dự kiến (VND)</label>
              <input type="number" name="budget" value={formData.budget} onChange={handleChange} className="admin-form-input" placeholder="VD: 500000000" />
            </div>
            
            <div className="admin-form-group">
              <label>Trạng thái</label>
              <select name="status" value={formData.status} onChange={handleChange} className="admin-form-input">
                <option value="Planning">Lên kế hoạch</option>
                <option value="InProgress">Đang thi công</option>
                <option value="OnHold">Tạm ngưng</option>
                <option value="Completed">Hoàn thành</option>
              </select>
            </div>
          </div>
          
          <div className="admin-modal-footer">
            <button type="button" className="admin-btn" onClick={onClose} disabled={loading}>Hủy</button>
            <button type="submit" className="admin-btn primary" disabled={loading}>
              <Save size={16} style={{ marginRight: '6px' }} />
              {loading ? 'Đang lưu...' : 'Lưu dự án'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminProjectModal;
