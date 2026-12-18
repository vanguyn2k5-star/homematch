import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import './AdminModal.css';

const AdminLandModal = ({ isOpen, onClose, land, onSave }) => {
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    area: '',
    location: '',
    zoning: 'Residential',
    status: 'Pending'
  });

  useEffect(() => {
    if (land) {
      setFormData({
        title: land.Title || '',
        price: land.Price || '',
        area: land.Area || '',
        location: land.Location || '',
        zoning: land.ZoningType || 'Residential',
        status: land.ApprovalStatus || 'Pending'
      });
    } else {
      setFormData({
        title: '',
        price: '',
        area: '',
        location: '',
        zoning: 'Residential',
        status: 'Pending'
      });
    }
  }, [land, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="admin-modal-overlay">
      <div className="admin-modal-content" style={{ width: '600px' }}>
        <div className="admin-modal-header">
          <h3>{land ? 'Chỉnh sửa Đất đai' : 'Thêm Lô Đất mới'}</h3>
          <button type="button" className="admin-modal-close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="admin-modal-body">
            <div className="admin-form-group">
              <label>Tiêu đề</label>
              <input type="text" name="title" value={formData.title} onChange={handleChange} className="admin-form-input" required placeholder="VD: Lô đất nền dự án mặt tiền đường lớn..." />
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div className="admin-form-group">
                <label>Mức giá (VNĐ)</label>
                <input type="number" name="price" value={formData.price} onChange={handleChange} className="admin-form-input" required placeholder="VD: 3200000000" />
              </div>
              <div className="admin-form-group">
                <label>Diện tích (m²)</label>
                <input type="number" name="area" value={formData.area} onChange={handleChange} className="admin-form-input" required placeholder="VD: 150" />
              </div>
            </div>

            <div className="admin-form-group">
              <label>Vị trí</label>
              <input type="text" name="location" value={formData.location} onChange={handleChange} className="admin-form-input" required placeholder="VD: Huyện Bình Chánh, TP. Hồ Chí Minh" />
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div className="admin-form-group">
                <label>Loại đất</label>
                <select name="zoning" value={formData.zoning} onChange={handleChange} className="admin-form-input">
                  <option value="Residential">Đất thổ cư</option>
                  <option value="Agricultural">Đất nông nghiệp</option>
                  <option value="Commercial">Đất thương mại</option>
                </select>
              </div>
              <div className="admin-form-group">
                <label>Trạng thái duyệt</label>
                <select name="status" value={formData.status} onChange={handleChange} className="admin-form-input">
                  <option value="Pending">Chờ duyệt</option>
                  <option value="Approved">Đã duyệt</option>
                  <option value="Rejected">Từ chối</option>
                </select>
              </div>
            </div>
          </div>
          
          <div className="admin-modal-footer">
            <button type="button" className="admin-btn" onClick={onClose}>Hủy</button>
            <button type="submit" className="admin-btn primary">
              Lưu Đất đai
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminLandModal;
