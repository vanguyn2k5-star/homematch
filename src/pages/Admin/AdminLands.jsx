import React, { useState, useEffect } from 'react';
import { Search, Filter, Plus, Edit, Trash2, CheckCircle, XCircle, Map } from 'lucide-react';
import { landService } from '../../services/landService';
import AdminLandFormModal from './components/AdminLandFormModal';
import './AdminUsers.css'; // Reuse base styles

const AdminLands = () => {
  const [lands, setLands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingLand, setEditingLand] = useState(null);

  const fetchLands = async () => {
    setLoading(true);
    try {
      const data = await landService.getAllLandsAdmin(searchTerm, '', statusFilter);
      setLands(data || []);
    } catch (error) {
      console.error(error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchLands();
    }, 500);
    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm, statusFilter]);

  const handleUpdateStatus = async (id, newStatus) => {
    if (!window.confirm(`Xác nhận chuyển trạng thái Đất này thành: ${newStatus}?`)) return;
    try {
      await landService.changeLandStatusAdmin(id, newStatus);
      fetchLands();
    } catch (error) {
      alert(error.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Bạn có chắc muốn xóa vĩnh viễn Đất này?')) return;
    try {
      await landService.deleteLandAdmin(id);
      fetchLands();
    } catch (error) {
      alert(error.message);
    }
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'Approved': return <span className="badge success">Đã duyệt</span>;
      case 'Pending': return <span className="badge warning">Chờ duyệt</span>;
      case 'Rejected': return <span className="badge error">Bị từ chối</span>;
      default: return <span className="badge default">{status}</span>;
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  const formatArea = (area) => {
    return `${area} m²`;
  };

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Quản lý Đất đai</h1>
          <p className="admin-page-desc">Duyệt tin đăng bán đất nền, đất nông nghiệp, đất công nghiệp.</p>
        </div>
        <button className="admin-btn primary" onClick={() => { setEditingLand(null); setIsModalOpen(true); }}>
          <Plus size={16} /> Thêm Đất mới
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
          <div className="admin-toolbar-actions">
            <select 
              value={statusFilter} 
              onChange={(e) => setStatusFilter(e.target.value)}
              style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #e2e8f0', color: '#475569' }}
            >
              <option value="All">Tất cả trạng thái</option>
              <option value="Pending">Chờ duyệt</option>
              <option value="Approved">Đã duyệt</option>
              <option value="Rejected">Bị từ chối</option>
            </select>
          </div>
        </div>

        <div className="admin-table-container">
          <table className="admin-table full-width">
            <thead>
              <tr>
                <th>Mã Đất</th>
                <th>Thông tin cơ bản</th>
                <th>Người đăng</th>
                <th>Diện tích</th>
                <th>Giá</th>
                <th>Trạng thái</th>
                <th className="text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="7" className="text-center py-8">Đang tải dữ liệu...</td></tr>
              ) : lands.length === 0 ? (
                <tr><td colSpan="7" className="text-center py-8">Không có bất động sản đất đai nào.</td></tr>
              ) : (
                lands.map(item => (
                  <tr key={item.LandId}>
                    <td className="text-gray">L{item.LandId.toString().padStart(3, '0')}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Map size={16} color="#64748b" />
                        <span className="font-semibold" style={{ maxWidth: '250px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.Title}</span>
                      </div>
                    </td>
                    <td>{item.AuthorName}</td>
                    <td>{formatArea(item.Area)}</td>
                    <td><span style={{ fontWeight: 600, color: '#10b981' }}>{formatPrice(item.Price)}</span></td>
                    <td>{getStatusBadge(item.ApprovalStatus)}</td>
                    <td className="text-right">
                      <div className="action-buttons">
                        {item.ApprovalStatus === 'Pending' && (
                          <>
                            <button className="action-btn text-green" title="Duyệt" onClick={() => handleUpdateStatus(item.LandId, 'Approved')}><CheckCircle size={16} /></button>
                            <button className="action-btn text-red" title="Từ chối" onClick={() => handleUpdateStatus(item.LandId, 'Rejected')}><XCircle size={16} /></button>
                          </>
                        )}
                        <button className="action-btn" title="Chỉnh sửa" onClick={() => { setEditingLand(item); setIsModalOpen(true); }}><Edit size={16} /></button>
                        <button className="action-btn text-red" title="Xóa" onClick={() => handleDelete(item.LandId)}><Trash2 size={16} /></button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <AdminLandFormModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        land={editingLand}
        onSaveSuccess={() => {
          fetchLands();
        }}
      />
    </div>
  );
};

export default AdminLands;
