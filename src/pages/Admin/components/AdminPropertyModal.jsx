import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import './AdminModal.css';

const AdminPropertyModal = ({ isOpen, onClose, property, onSave }) => {
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    area: '',
    location: '',
    type: 'House',
    status: 'Pending'
  });

  useEffect(() => {
    if (property) {
      setFormData({
        title: property.Title || '',
        price: property.Price || '',
        area: property.Area || '',
        location: property.Address || property.Location || '',
        type: property.PropertyType || 'House',
        status: property.Status || 'Pending'
      });
    } else {
      setFormData({
        title: '',
        price: '',
        area: '',
        location: '',
        type: 'House',
        status: 'Pending'
      });
    }
  }, [property, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Chức năng demo giao diện
    onSave(formData);
  };

  return (
    <div className="admin-modal-overlay">
      <div className="admin-modal-content" style={{ width: '600px' }}>
        <div className="admin-modal-header">
          <h3>{property ? 'Chỉnh sửa Bất động sản' : 'Thêm Bất động sản mới'}</h3>
          <button type="button" className="admin-modal-close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="admin-modal-body">
            <div className="admin-form-group">
              <label>Tiêu đề BĐS</label>
              <input type="text" name="title" value={formData.title} onChange={handleChange} className="admin-form-input" required placeholder="VD: Biệt thự nghỉ dưỡng ven biển cao cấp..." />
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div className="admin-form-group">
                <label>Mức giá (VNĐ)</label>
                <input type="number" name="price" value={formData.price} onChange={handleChange} className="admin-form-input" required placeholder="VD: 15000000000" />
              </div>
              <div className="admin-form-group">
                <label>Diện tích (m²)</label>
                <input type="number" name="area" value={formData.area} onChange={handleChange} className="admin-form-input" required placeholder="VD: 120" />
              </div>
            </div>

            <div className="admin-form-group">
              <label>Vị trí / Địa chỉ</label>
              <input type="text" name="location" value={formData.location} onChange={handleChange} className="admin-form-input" required placeholder="VD: Quận 2, TP. Hồ Chí Minh" />
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div className="admin-form-group">
                <label>Loại BĐS</label>
                <select name="type" value={formData.type} onChange={handleChange} className="admin-form-input">
                  <option value="House">Nhà ở</option>
                  <option value="Villa">Biệt thự</option>
                  <option value="Apartment">Căn hộ</option>
                </select>
              </div>
              <div className="admin-form-group">
                <label>Trạng thái duyệt / Bán</label>
                <select name="status" value={formData.status} onChange={handleChange} className="admin-form-input">
                  <option value="Pending">Chờ duyệt / Đang chờ</option>
                  <option value="Available">Đã duyệt / Đang bán</option>
                  <option value="Sold">Đã bán</option>
                </select>
              </div>
            </div>
          </div>
          
          <div className="admin-modal-footer">
            <button type="button" className="admin-btn" onClick={onClose}>Hủy</button>
            <button type="submit" className="admin-btn primary">
              Lưu Bất động sản
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminPropertyModal;
