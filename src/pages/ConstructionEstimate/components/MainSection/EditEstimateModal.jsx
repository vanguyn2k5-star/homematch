import React from 'react';
import { X } from 'lucide-react';
import './EditEstimateModal.css';

const EditEstimateModal = ({ isOpen, onClose, data, onSave }) => {
  const [formData, setFormData] = React.useState(data);

  React.useEffect(() => {
    setFormData(data);
  }, [data, isOpen]);

  if (!isOpen) return null;

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    onSave(formData);
    onClose();
  };

  return (
    <div className="ce-modal-overlay">
      <div className="ce-modal">
        <div className="ce-modal-header">
          <h3>Chỉnh sửa thông số dự toán</h3>
          <button className="ce-modal-close" onClick={onClose}><X size={20} /></button>
        </div>
        <div className="ce-modal-body">
          <div className="ce-form-row">
            <div className="ce-form-group">
              <label>Loại công trình</label>
              <select value={formData.projectType} onChange={e => handleChange('projectType', e.target.value)}>
                <option value="townhouse">Nhà phố</option>
                <option value="villa">Biệt thự</option>
                <option value="level4">Nhà cấp 4</option>
              </select>
            </div>
            <div className="ce-form-group">
              <label>Phong cách</label>
              <select value={formData.style} onChange={e => handleChange('style', e.target.value)}>
                <option value="modern">Hiện đại</option>
                <option value="neoclassic">Tân cổ điển</option>
                <option value="classic">Cổ điển</option>
                <option value="minimalist">Tối giản</option>
              </select>
            </div>
          </div>
          
          <div className="ce-form-row">
            <div className="ce-form-group">
              <label>Kích thước khu đất (Ngang x Dọc) (m)</label>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <input type="number" min="1" value={formData.width} onChange={e => handleChange('width', Number(e.target.value))} />
                <span>x</span>
                <input type="number" min="1" value={formData.depth} onChange={e => handleChange('depth', Number(e.target.value))} />
              </div>
            </div>
            <div className="ce-form-group">
              <label>Số tầng</label>
              <input type="number" min="1" value={formData.floors} onChange={e => handleChange('floors', Number(e.target.value))} />
            </div>
          </div>

          <div className="ce-form-row">
            <div className="ce-form-group">
              <label>Loại móng</label>
              <select value={formData.foundation} onChange={e => handleChange('foundation', e.target.value)}>
                <option value="don">Móng đơn (30%)</option>
                <option value="bang">Móng băng (50%)</option>
                <option value="coc">Móng cọc (40%)</option>
                <option value="be">Móng bè (100%)</option>
              </select>
            </div>
            <div className="ce-form-group">
              <label>Loại mái</label>
              <select value={formData.roof} onChange={e => handleChange('roof', e.target.value)}>
                <option value="ton">Mái tôn (30%)</option>
                <option value="bang">Mái bằng BTCT (50%)</option>
                <option value="ngoisat">Mái ngói kèo sắt (70%)</option>
                <option value="ngoibtct">Mái ngói BTCT (100%)</option>
              </select>
            </div>
          </div>

          <div className="ce-form-group">
            <label>Mức độ hoàn thiện</label>
            <select value={formData.package} onChange={e => handleChange('package', e.target.value)}>
              <option value="basic">Cơ bản</option>
              <option value="standard">Tiêu chuẩn</option>
              <option value="premium">Khá / Tốt</option>
              <option value="luxury">Cao cấp</option>
            </select>
          </div>
        </div>
        <div className="ce-modal-footer">
          <button className="ce-btn-cancel" onClick={onClose}>Hủy</button>
          <button className="ce-btn-save" onClick={handleSave}>Tính lại dự toán</button>
        </div>
      </div>
    </div>
  );
};

export default EditEstimateModal;
