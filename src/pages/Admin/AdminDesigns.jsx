import React, { useState, useEffect } from 'react';
import { Search, Plus, Edit, Trash2, CheckCircle, XCircle, Layout, Eye, Camera, Filter } from 'lucide-react';
import { designService } from '../../services/designService';
import AdminDesignFormModal from './components/AdminDesignFormModal';
import './AdminUsers.css'; // Reuse base styles

const AdminDesigns = () => {
  const [designs, setDesigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [styleFilter, setStyleFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDesign, setEditingDesign] = useState(null);

  const fetchDesigns = async () => {
    setLoading(true);
    try {
      const data = await designService.getAllDesignsAdmin(searchTerm, styleFilter, statusFilter, categoryFilter);
      setDesigns(data || []);
    } catch (error) {
      console.error(error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchDesigns();
    }, 400);
    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm, styleFilter, statusFilter, categoryFilter]);

  const handleUpdateStatus = async (id, newStatus) => {
    const actionText = newStatus === 'Approved' ? 'Duyệt và xuất bản' : (newStatus === 'Rejected' ? 'Từ chối' : newStatus);
    if (!window.confirm(`Xác nhận ${actionText} mẫu thiết kế này?`)) return;
    try {
      await designService.changeDesignStatusAdmin(id, newStatus);
      fetchDesigns();
    } catch (error) {
      alert(error.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Bạn có chắc muốn xóa vĩnh viễn Mẫu Thiết Kế này? Tất cả dữ liệu và hình ảnh liên quan sẽ bị xóa.')) return;
    try {
      await designService.deleteDesignAdmin(id);
      fetchDesigns();
    } catch (error) {
      alert(error.message);
    }
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'Approved': return <span className="badge success">Đã duyệt / Public</span>;
      case 'Pending': return <span className="badge warning">Chờ duyệt</span>;
      case 'Rejected': return <span className="badge error">Bị từ chối</span>;
      default: return <span className="badge default">{status || 'Chờ duyệt'}</span>;
    }
  };

  const formatPrice = (price) => {
    return price ? new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price) : 'Liên hệ';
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
          <h1 className="admin-page-title">Quản lý Thiết kế Kiến trúc</h1>
          <p className="admin-page-desc">Quản lý kho thư viện bản vẽ, hồ sơ thiết kế 3D, tour thực tế ảo 360° và duyệt tin KTS.</p>
        </div>
        <button 
          className="admin-btn primary"
          onClick={() => {
            setEditingDesign(null);
            setIsModalOpen(true);
          }}
        >
          <Plus size={16} /> Thêm Thiết kế mới
        </button>
      </div>

      <div className="admin-card">
        {/* Toolbar with Filters */}
        <div className="admin-card-toolbar">
          <div className="admin-search-box">
            <Search size={16} className="search-icon" />
            <input 
              type="text" 
              placeholder="Tìm theo tên thiết kế, kiến trúc sư..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="admin-toolbar-actions" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <select 
              value={categoryFilter} 
              onChange={(e) => setCategoryFilter(e.target.value)}
              style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #e2e8f0', color: '#475569', fontSize: '13px' }}
            >
              <option value="All">Tất cả loại hình</option>
              <option value="nha-pho">Nhà phố</option>
              <option value="biet-thu">Biệt thự</option>
              <option value="can-ho">Căn hộ</option>
              <option value="nha-vuon">Nhà vườn</option>
              <option value="shophouse">Shophouse</option>
              <option value="noi-that">Nội thất</option>
            </select>

            <select 
              value={styleFilter} 
              onChange={(e) => setStyleFilter(e.target.value)}
              style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #e2e8f0', color: '#475569', fontSize: '13px' }}
            >
              <option value="All">Tất cả phong cách</option>
              <option value="Hiện đại">Hiện đại (Modern)</option>
              <option value="Tân cổ điển">Tân cổ điển</option>
              <option value="Cổ điển Pháp">Cổ điển Pháp</option>
              <option value="Indochine">Indochine (Đông Dương)</option>
              <option value="Tối giản (Minimalist)">Tối giản (Minimalist)</option>
              <option value="Địa Trung Hải">Địa Trung Hải</option>
              <option value="Scandinavian">Scandinavian</option>
            </select>

            <select 
              value={statusFilter} 
              onChange={(e) => setStatusFilter(e.target.value)}
              style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #e2e8f0', color: '#475569', fontSize: '13px' }}
            >
              <option value="All">Tất cả trạng thái</option>
              <option value="Pending">Chờ duyệt (Pending)</option>
              <option value="Approved">Đã duyệt (Approved)</option>
              <option value="Rejected">Bị từ chối (Rejected)</option>
            </select>
          </div>
        </div>

        {/* Designs Table */}
        <div className="admin-table-container">
          <table className="admin-table full-width">
            <thead>
              <tr>
                <th style={{ width: '80px' }}>Mã TK</th>
                <th>Mẫu Thiết Kế & Quy mô</th>
                <th>Phong cách</th>
                <th>Kiến trúc sư</th>
                <th>Giá hồ sơ</th>
                <th>Hình ảnh & 360°</th>
                <th>Trạng thái</th>
                <th className="text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="8" className="text-center py-8">Đang tải dữ liệu thiết kế...</td></tr>
              ) : designs.length === 0 ? (
                <tr><td colSpan="8" className="text-center py-8">Không có bản thiết kế nào phù hợp.</td></tr>
              ) : (
                designs.map(item => {
                  const cover = item.Image || (item.images && item.images.length > 0 ? item.images[0] : '/images/thiet-ke/design-1.jpg');
                  return (
                    <tr key={item.DesignId}>
                      <td className="text-gray" style={{ fontWeight: 600 }}>
                        D{item.DesignId.toString().padStart(3, '0')}
                      </td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <img 
                            src={cover} 
                            alt={item.Title}
                            style={{ width: '56px', height: '42px', objectFit: 'cover', borderRadius: '6px', border: '1px solid #e2e8f0' }}
                            onError={(e) => { e.target.src = '/images/thiet-ke/design-1.jpg'; }}
                          />
                          <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <span 
                              className="font-semibold text-slate-800" 
                              style={{ maxWidth: '280px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
                              title={item.Title}
                            >
                              {item.Title}
                            </span>
                            <div style={{ display: 'flex', gap: '8px', fontSize: '11px', color: '#64748b', marginTop: '2px' }}>
                              <span>{item.Specs || `${item.Floors || 3} tầng • ${item.Bedrooms || 3} PN • ${item.Area || 100}m²`}</span>
                              <span>• {formatDate(item.CreatedAt)}</span>
                            </div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                          <span className="badge default" style={{ fontSize: '11px', alignSelf: 'flex-start' }}>
                            {item.Style || 'Hiện đại'}
                          </span>
                          <span style={{ fontSize: '11px', color: '#64748b' }}>
                            {item.Category === 'nha-pho' ? 'Nhà phố' : (item.Category === 'biet-thu' ? 'Biệt thự' : item.Category || 'Nhà ở')}
                          </span>
                        </div>
                      </td>
                      <td>
                        <span style={{ fontWeight: 500, color: '#334155' }}>
                          {item.AuthorName || 'HomeMatch Studio'}
                        </span>
                      </td>
                      <td>
                        <span style={{ fontWeight: 700, color: '#059669' }}>
                          {formatPrice(item.EstimatedCost)}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#475569' }}>
                          <Camera size={14} color="#64748b" />
                          <span>{item.ImageCount || (item.images ? item.images.length : 1)} ảnh</span>
                          {item.Has360 && (
                            <span style={{ fontSize: '10px', background: '#dbeafe', color: '#1d4ed8', padding: '1px 5px', borderRadius: '4px', fontWeight: 700 }}>
                              360°
                            </span>
                          )}
                        </div>
                      </td>
                      <td>{getStatusBadge(item.ApprovalStatus)}</td>
                      <td className="text-right">
                        <div className="action-buttons">
                          {item.ApprovalStatus === 'Pending' && (
                            <>
                              <button 
                                className="action-btn text-green" 
                                title="Duyệt xuất bản" 
                                onClick={() => handleUpdateStatus(item.DesignId, 'Approved')}
                              >
                                <CheckCircle size={16} />
                              </button>
                              <button 
                                className="action-btn text-red" 
                                title="Từ chối" 
                                onClick={() => handleUpdateStatus(item.DesignId, 'Rejected')}
                              >
                                <XCircle size={16} />
                              </button>
                            </>
                          )}
                          <a 
                            href={`/thiet-ke/${item.DesignId}`} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="action-btn" 
                            title="Xem trang chi tiết"
                          >
                            <Eye size={16} />
                          </a>
                          <button 
                            className="action-btn" 
                            title="Chỉnh sửa thiết kế"
                            onClick={() => {
                              setEditingDesign(item);
                              setIsModalOpen(true);
                            }}
                          >
                            <Edit size={16} />
                          </button>
                          <button 
                            className="action-btn text-red" 
                            title="Xóa vĩnh viễn" 
                            onClick={() => handleDelete(item.DesignId)}
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Flagship Design Modal */}
      <AdminDesignFormModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        design={editingDesign}
        onSaveSuccess={() => {
          fetchDesigns();
        }}
      />
    </div>
  );
};

export default AdminDesigns;
