import React, { useState, useEffect } from 'react';
import { Search, Filter, Briefcase, Calendar, CheckCircle, XCircle, Trash2, Edit } from 'lucide-react';
import { projectService } from '../../services/projectService';
import AdminProjectModal from './components/AdminProjectModal';
import './AdminUsers.css';

const AdminProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const data = await projectService.getAllProjectsAdmin(searchTerm, statusFilter);
      setProjects(data || []);
    } catch (error) {
      console.error(error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchProjects();
    }, 500);
    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm, statusFilter]);

  const handleUpdateStatus = async (id, newStatus) => {
    if (!window.confirm(`Xác nhận chuyển trạng thái dự án thành: ${newStatus}?`)) return;
    try {
      await projectService.changeProjectStatusAdmin(id, newStatus);
      fetchProjects();
    } catch (error) {
      alert(error.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Xóa dự án này vĩnh viễn? Cảnh báo: Các task liên quan cũng sẽ bị xóa!')) return;
    try {
      await projectService.deleteProjectAdmin(id);
      fetchProjects();
    } catch (error) {
      alert(error.message);
    }
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'Planning': return <span className="badge warning">Đang lên kế hoạch</span>;
      case 'InProgress': return <span className="badge info">Đang thi công</span>;
      case 'Completed': return <span className="badge success">Hoàn thành</span>;
      case 'Cancelled': return <span className="badge error">Đã hủy</span>;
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
          <h1 className="admin-page-title">Quản lý Dự án</h1>
          <p className="admin-page-desc">Theo dõi tiến độ, chi phí và trạng thái các dự án thi công.</p>
        </div>
        <button className="admin-btn primary" onClick={() => setIsModalOpen(true)}>
          + Thêm Dự án
        </button>
      </div>

      <div className="admin-card">
        <div className="admin-card-toolbar">
          <div className="admin-search-box">
            <Search size={16} className="search-icon" />
            <input 
              type="text" 
              placeholder="Tìm kiếm dự án, khách hàng..." 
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
              <option value="Planning">Đang lên kế hoạch</option>
              <option value="InProgress">Đang thi công</option>
              <option value="Completed">Hoàn thành</option>
              <option value="Cancelled">Đã hủy</option>
            </select>
          </div>
        </div>

        <div className="admin-table-container">
          <table className="admin-table full-width">
            <thead>
              <tr>
                <th>Mã Dự Án</th>
                <th>Tên Dự Án</th>
                <th>Khách hàng</th>
                <th>Ngân sách</th>
                <th>Ngày bắt đầu</th>
                <th>Trạng thái</th>
                <th className="text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="7" className="text-center py-8">Đang tải dữ liệu...</td></tr>
              ) : projects.length === 0 ? (
                <tr><td colSpan="7" className="text-center py-8">Không có dự án nào.</td></tr>
              ) : (
                projects.map(item => (
                  <tr key={item.ProjectId}>
                    <td className="text-gray">PJ{item.ProjectId.toString().padStart(3, '0')}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Briefcase size={16} color="#64748b" />
                        <span className="font-semibold" style={{ maxWidth: '200px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.Title}</span>
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span className="font-semibold">{item.CustomerName}</span>
                        <span style={{ fontSize: '12px', color: '#64748b' }}>{item.Email}</span>
                      </div>
                    </td>
                    <td><span style={{ fontWeight: 600, color: '#f59e0b' }}>{formatPrice(item.Budget)}</span></td>
                    <td>{formatDate(item.CreatedAt)}</td>
                    <td>{getStatusBadge(item.Status)}</td>
                    <td className="text-right">
                      <div className="action-buttons">
                        {item.Status === 'Planning' && (
                          <button className="action-btn text-blue" title="Bắt đầu thi công" onClick={() => handleUpdateStatus(item.ProjectId, 'InProgress')}><CheckCircle size={16} /></button>
                        )}
                        {item.Status === 'InProgress' && (
                          <button className="action-btn text-green" title="Đánh dấu hoàn thành" onClick={() => handleUpdateStatus(item.ProjectId, 'Completed')}><CheckCircle size={16} /></button>
                        )}
                        {item.Status !== 'Cancelled' && item.Status !== 'Completed' && (
                          <button className="action-btn text-orange" title="Hủy dự án" onClick={() => handleUpdateStatus(item.ProjectId, 'Cancelled')}><XCircle size={16} /></button>
                        )}
                        <button className="action-btn" title="Chỉnh sửa"><Edit size={16} /></button>
                        <button className="action-btn text-red" title="Xóa" onClick={() => handleDelete(item.ProjectId)}><Trash2 size={16} /></button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <AdminProjectModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={() => {
          setIsModalOpen(false);
          fetchProjects();
        }}
      />
    </div>
  );
};

export default AdminProjects;
