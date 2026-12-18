import React, { useState, useEffect } from 'react';
import { Search, Filter, Plus, Edit, Trash2, CheckCircle, XCircle, Eye } from 'lucide-react';
import { propertyService } from '../../services/propertyService';
import AdminPropertyFormModal from './components/AdminPropertyFormModal';
import './AdminUsers.css'; // Reuse base styles

const AdminProperties = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProperty, setEditingProperty] = useState(null);

  const fetchProperties = async () => {
    setLoading(true);
    try {
      const data = await propertyService.getAllPropertiesAdmin(searchTerm, typeFilter, statusFilter);
      setProperties(data || []);
    } catch (error) {
      console.error(error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchProperties();
    }, 500);
    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm, typeFilter, statusFilter]);

  const handleUpdateStatus = async (id, newStatus) => {
    if (!window.confirm(`Xác nhận chuyển trạng thái BĐS này thành: ${newStatus}?`)) return;
    try {
      await propertyService.changePropertyStatusAdmin(id, newStatus);
      fetchProperties();
    } catch (error) {
      alert(error.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Bạn có chắc muốn xóa vĩnh viễn BĐS này?')) return;
    try {
      await propertyService.deletePropertyAdmin(id);
      fetchProperties();
    } catch (error) {
      alert(error.message);
    }
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'Available': return <span className="badge success">Đang bán / Đã duyệt</span>;
      case 'Pending': return <span className="badge warning">Chờ duyệt</span>;
      case 'Sold': return <span className="badge error">Đã bán</span>;
      default: return <span className="badge default">{status}</span>;
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth()+1).toString().padStart(2, '0')}/${date.getFullYear()}`;
  };

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Quản lý Bất động sản</h1>
          <p className="admin-page-desc">Duyệt tin đăng, quản lý danh sách nhà phố, biệt thự, căn hộ.</p>
        </div>
        <button className="admin-btn primary" onClick={() => { setEditingProperty(null); setIsModalOpen(true); }}>
          <Plus size={16} /> Thêm Bất động sản mới
        </button>
      </div>

      <div className="admin-card">
        <div className="admin-card-toolbar">
          <div className="admin-search-box">
            <Search size={16} className="search-icon" />
            <input 
              type="text" 
              placeholder="Tìm kiếm theo tiêu đề..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="admin-toolbar-actions" style={{ display: 'flex', gap: '8px' }}>
            <select 
              value={statusFilter} 
              onChange={(e) => setStatusFilter(e.target.value)}
              style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #e2e8f0', color: '#475569' }}
            >
              <option value="All">Tất cả trạng thái</option>
              <option value="Pending">Chờ duyệt</option>
              <option value="Available">Đang bán (Đã duyệt)</option>
              <option value="Sold">Đã bán</option>
            </select>
            <select 
              value={typeFilter} 
              onChange={(e) => setTypeFilter(e.target.value)}
              style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #e2e8f0', color: '#475569' }}
            >
              <option value="All">Loại hình</option>
              <option value="Apartment">Căn hộ</option>
              <option value="Villa">Biệt thự</option>
              <option value="House">Nhà phố</option>
            </select>
          </div>
        </div>

        <div className="admin-table-container">
          <table className="admin-table full-width">
            <thead>
              <tr>
                <th>Mã tin</th>
                <th>Tiêu đề & Thông tin</th>
                <th>Người đăng</th>
                <th>Giá</th>
                <th>Trạng thái duyệt</th>
                <th className="text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="6" className="text-center py-8">Đang tải dữ liệu...</td></tr>
              ) : properties.length === 0 ? (
                <tr><td colSpan="6" className="text-center py-8">Không có bất động sản nào.</td></tr>
              ) : (
                properties.map(item => (
                  <tr key={item.PropertyId}>
                    <td className="text-gray">P{item.PropertyId.toString().padStart(3, '0')}</td>
                    <td>
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span className="font-semibold" style={{ marginBottom: '4px', maxWidth: '300px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.Title}</span>
                        <div style={{ display: 'flex', gap: '12px', fontSize: '11px', color: '#64748b' }}>
                          <span>Loại: <b>{item.PropertyType}</b></span>
                          <span>Ngày đăng: {formatDate(item.CreatedAt)}</span>
                        </div>
                      </div>
                    </td>
                    <td>{item.AuthorName}</td>
                    <td><span style={{ fontWeight: 600, color: '#10b981' }}>{formatPrice(item.Price)}</span></td>
                    <td>{getStatusBadge(item.Status)}</td>
                    <td className="text-right">
                      <div className="action-buttons">
                        {item.Status === 'Pending' && (
                          <>
                            <button className="action-btn text-green" title="Duyệt / Đăng bán" onClick={() => handleUpdateStatus(item.PropertyId, 'Available')}><CheckCircle size={16} /></button>
                            <button className="action-btn text-red" title="Đánh dấu đã bán" onClick={() => handleUpdateStatus(item.PropertyId, 'Sold')}><XCircle size={16} /></button>
                          </>
                        )}
                        <button className="action-btn" title="Chỉnh sửa" onClick={() => { setEditingProperty(item); setIsModalOpen(true); }}><Edit size={16} /></button>
                        <button className="action-btn text-red" title="Xóa" onClick={() => handleDelete(item.PropertyId)}><Trash2 size={16} /></button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <AdminPropertyFormModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        property={editingProperty}
        onSaveSuccess={() => {
          fetchProperties();
        }}
      />
    </div>
  );
};

export default AdminProperties;
