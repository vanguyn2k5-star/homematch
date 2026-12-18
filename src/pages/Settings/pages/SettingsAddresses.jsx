import React, { useState } from 'react';
import { MapPin, Plus, Trash2, Star, Edit3 } from 'lucide-react';
import { useSettings } from '../../../context/SettingsContext';

const locations = {
  'TP. Hồ Chí Minh': {
    'Quận 1': ['Phường Bến Nghé', 'Phường Bến Thành', 'Phường Đa Kao', 'Phường Nguyễn Thái Bình'],
    'Quận Phú Nhuận': ['Phường 1', 'Phường 2', 'Phường 5', 'Phường 9', 'Phường 15'],
    'Quận 7': ['Phường Tân Phong', 'Phường Tân Phú', 'Phường Bình Thuận'],
    'Quận Bình Thạnh': ['Phường 1', 'Phường 2', 'Phường 13', 'Phường 25'],
    'Thủ Đức': ['Phường Hiệp Bình Chánh', 'Phường Linh Trung', 'Phường Tam Bình'],
  },
  'Hà Nội': {
    'Quận Hoàn Kiếm': ['Phường Hàng Bạc', 'Phường Hàng Bài', 'Phường Tràng Tiền'],
    'Quận Đống Đa': ['Phường Láng Hạ', 'Phường Ô Chợ Dừa', 'Phường Trung Liệt'],
    'Quận Cầu Giấy': ['Phường Dịch Vọng', 'Phường Mai Dịch', 'Phường Nghĩa Đô'],
  },
  'Đà Nẵng': {
    'Quận Hải Châu': ['Phường Thạch Thang', 'Phường Hải Châu 1', 'Phường Hải Châu 2'],
    'Quận Sơn Trà': ['Phường An Hải Bắc', 'Phường Thọ Quang'],
  },
};

const SettingsAddresses = () => {
  const { addresses, addAddress, updateAddress, removeAddress, setDefaultAddress, showToast, saveWithDelay, saving } = useSettings();
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ label: 'Nhà riêng', recipientName: '', phone: '', province: '', district: '', ward: '', addressLine: '' });
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const resetForm = () => {
    setForm({ label: 'Nhà riêng', recipientName: '', phone: '', province: '', district: '', ward: '', addressLine: '' });
    setIsAdding(false);
    setEditingId(null);
  };

  const handleProvinceChange = (value) => {
    setForm(p => ({ ...p, province: value, district: '', ward: '' }));
  };

  const handleDistrictChange = (value) => {
    setForm(p => ({ ...p, district: value, ward: '' }));
  };

  const handleSave = () => {
    if (!form.recipientName.trim() || !form.phone.trim() || !form.province || !form.district || !form.ward || !form.addressLine.trim()) {
      return showToast('Vui lòng điền đầy đủ thông tin!', 'error');
    }
    saveWithDelay(() => {
      if (editingId) {
        updateAddress(editingId, form);
      } else {
        addAddress(form);
      }
      resetForm();
    }, editingId ? 'Đã cập nhật địa chỉ!' : 'Đã thêm địa chỉ mới!');
  };

  const handleEdit = (addr) => {
    setForm({
      label: addr.label, recipientName: addr.recipientName, phone: addr.phone,
      province: addr.province, district: addr.district, ward: addr.ward, addressLine: addr.addressLine,
    });
    setEditingId(addr.id);
    setIsAdding(true);
  };

  const handleDelete = (id) => {
    saveWithDelay(() => {
      removeAddress(id);
      setDeleteConfirm(null);
    }, 'Đã xóa địa chỉ!');
  };

  const renderForm = () => (
    <div style={{ padding: '20px 24px' }}>
      <h3 style={{ fontSize: '16px', fontWeight: '700', color: '#1E293B', margin: '0 0 20px 0' }}>
        {editingId ? 'Chỉnh sửa địa chỉ' : 'Thêm địa chỉ mới'}
      </h3>
      <div className="set-input-group">
        <label>Loại địa chỉ</label>
        <select className="set-input" value={form.label} onChange={e => setForm(p => ({ ...p, label: e.target.value }))}>
          <option value="Nhà riêng">Nhà riêng</option>
          <option value="Công ty">Công ty</option>
          <option value="Khác">Khác</option>
        </select>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        <div className="set-input-group">
          <label>Người nhận</label>
          <input className="set-input" placeholder="Họ và tên" value={form.recipientName} onChange={e => setForm(p => ({ ...p, recipientName: e.target.value }))} />
        </div>
        <div className="set-input-group">
          <label>Số điện thoại</label>
          <input className="set-input" placeholder="0901 234 567" value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} />
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        <div className="set-input-group">
          <label>Tỉnh / Thành phố</label>
          <select className="set-input" value={form.province} onChange={e => handleProvinceChange(e.target.value)}>
            <option value="">Chọn Tỉnh/Thành</option>
            {Object.keys(locations).map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>
        <div className="set-input-group">
          <label>Quận / Huyện</label>
          <select className="set-input" value={form.district} onChange={e => handleDistrictChange(e.target.value)} disabled={!form.province}>
            <option value="">Chọn Quận/Huyện</option>
            {form.province && Object.keys(locations[form.province]).map(d => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
      </div>
      <div className="set-input-group">
        <label>Phường / Xã</label>
        <select className="set-input" value={form.ward} onChange={e => setForm(p => ({ ...p, ward: e.target.value }))} disabled={!form.district}>
          <option value="">Chọn Phường/Xã</option>
          {form.district && form.province && locations[form.province][form.district]?.map(w => <option key={w} value={w}>{w}</option>)}
        </select>
      </div>
      <div className="set-input-group">
        <label>Số nhà, Tên đường</label>
        <input className="set-input" placeholder="VD: 123 Đường Hoa Lan" value={form.addressLine} onChange={e => setForm(p => ({ ...p, addressLine: e.target.value }))} />
      </div>
      <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
        <button className="set-btn set-btn-primary" onClick={handleSave} disabled={saving}>{saving ? 'Đang lưu...' : 'Lưu địa chỉ'}</button>
        <button className="set-btn set-btn-secondary" onClick={resetForm}>Hủy</button>
      </div>
    </div>
  );

  return (
    <div className="set-page">
      <div className="set-page-header">
        <h1 className="set-page-title">Địa chỉ</h1>
        <p className="set-page-desc">Quản lý danh sách địa chỉ của bạn</p>
      </div>

      {!isAdding ? (
        <>
          <div className="set-card">
            <h2 className="set-card-title">Danh sách địa chỉ</h2>
            {addresses.length === 0 ? (
              <div style={{ padding: '32px 24px', textAlign: 'center', color: '#94A3B8' }}>Chưa có địa chỉ nào</div>
            ) : (
              <div style={{ padding: '16px 24px' }}>
                {addresses.map(addr => (
                  <div key={addr.id} className={`set-address-card ${addr.isDefault ? 'default' : ''}`}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                      <div>
                        <div className="set-address-label">
                          {addr.label} {addr.isDefault && <span className="set-badge set-badge-blue" style={{ marginLeft: '8px' }}>Mặc định</span>}
                        </div>
                        <p style={{ fontSize: '13px', color: '#64748B', margin: '2px 0 0 0' }}>{addr.recipientName} • {addr.phone}</p>
                      </div>
                    </div>
                    <p className="set-address-text">{addr.addressLine}, {addr.ward}, {addr.district}, {addr.province}</p>
                    <div className="set-address-actions">
                      <button className="set-btn set-btn-outline" style={{ fontSize: '12px', padding: '4px 10px', display: 'flex', alignItems: 'center', gap: '4px' }} onClick={() => handleEdit(addr)}>
                        <Edit3 size={12} /> Sửa
                      </button>
                      {!addr.isDefault && (
                        <button className="set-btn set-btn-outline" style={{ fontSize: '12px', padding: '4px 10px', display: 'flex', alignItems: 'center', gap: '4px' }} onClick={() => { saveWithDelay(() => setDefaultAddress(addr.id), 'Đã đặt làm mặc định!'); }}>
                          <Star size={12} /> Đặt mặc định
                        </button>
                      )}
                      {deleteConfirm === addr.id ? (
                        <>
                          <button className="set-btn set-btn-danger" style={{ fontSize: '12px', padding: '4px 10px' }} onClick={() => handleDelete(addr.id)}>Xác nhận xóa</button>
                          <button className="set-btn set-btn-secondary" style={{ fontSize: '12px', padding: '4px 10px' }} onClick={() => setDeleteConfirm(null)}>Hủy</button>
                        </>
                      ) : (
                        <button className="set-btn set-btn-danger" style={{ fontSize: '12px', padding: '4px 10px', display: 'flex', alignItems: 'center', gap: '4px' }} onClick={() => setDeleteConfirm(addr.id)}>
                          <Trash2 size={12} /> Xóa
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
            <div className="set-actions">
              <button className="set-btn set-btn-outline" onClick={() => setIsAdding(true)} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Plus size={16} /> Thêm địa chỉ mới
              </button>
            </div>
          </div>
        </>
      ) : (
        <div className="set-card">
          {renderForm()}
        </div>
      )}
    </div>
  );
};

export default SettingsAddresses;
