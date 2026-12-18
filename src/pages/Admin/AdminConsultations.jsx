import React, { useState, useEffect } from 'react';
import { Search, Filter, MessageCircle, Calendar, CheckCircle, XCircle, Trash2, Edit } from 'lucide-react';
import { consultationService } from '../../services/consultationService';
import AdminConsultationModal from './components/AdminConsultationModal';
import './AdminUsers.css';

const AdminConsultations = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchConsultations = async () => {
    setLoading(true);
    try {
      const data = await consultationService.getAllConsultationsAdmin(searchTerm, statusFilter);
      setRequests(data || []);
    } catch (error) {
      console.error(error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchConsultations();
    }, 500);
    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm, statusFilter]);

  const handleUpdateStatus = async (id, newStatus) => {
    if (!window.confirm(`Xác nhận trạng thái: ${newStatus}?`)) return;
    try {
      await consultationService.changeConsultationStatusAdmin(id, newStatus);
      fetchConsultations();
    } catch (error) {
      alert(error.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Xóa yêu cầu tư vấn này?')) return;
    try {
      await consultationService.deleteConsultationAdmin(id);
      fetchConsultations();
    } catch (error) {
      alert(error.message);
    }
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'Approved': return <span className="badge success">Đã tiếp nhận</span>;
      case 'Completed': return <span className="badge success">Hoàn thành</span>;
      case 'Pending': return <span className="badge warning">Chờ xử lý</span>;
      case 'Rejected': return <span className="badge error">Từ chối</span>;
      default: return <span className="badge default">{status}</span>;
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth()+1).toString().padStart(2, '0')}/${date.getFullYear()} ${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
  };

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Quản lý Yêu cầu tư vấn</h1>
          <p className="admin-page-desc">Phân công và theo dõi tiến độ tư vấn thiết kế, thi công.</p>
        </div>
        <button className="admin-btn primary" onClick={() => setIsModalOpen(true)}>
          + Thêm Lịch hẹn
        </button>
      </div>

      <div className="admin-card">
        <div className="admin-card-toolbar">
          <div className="admin-search-box">
            <Search size={16} className="search-icon" />
            <input 
              type="text" 
              placeholder="Tìm kiếm theo tên khách hàng..." 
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
              <option value="Pending">Chờ xử lý</option>
              <option value="Approved">Đã tiếp nhận</option>
              <option value="Completed">Hoàn thành</option>
              <option value="Rejected">Từ chối</option>
            </select>
          </div>
        </div>

        <div className="admin-table-container">
          <table className="admin-table full-width">
            <thead>
              <tr>
                <th>Mã YC</th>
                <th>Khách hàng</th>
                <th>Thông tin liên hệ</th>
                <th>Nội dung</th>
                <th>Ngày yêu cầu</th>
                <th>Trạng thái</th>
                <th className="text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="7" className="text-center py-8">Đang tải dữ liệu...</td></tr>
              ) : requests.length === 0 ? (
                <tr><td colSpan="7" className="text-center py-8">Không có yêu cầu nào.</td></tr>
              ) : (
                requests.map(item => (
                  <tr key={item.RequestId}>
                    <td className="font-semibold text-gray-700">YC{item.RequestId.toString().padStart(3, '0')}</td>
                    <td><span className="font-semibold">{item.CustomerName}</span></td>
                    <td>
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontSize: '13px' }}>{item.Phone || 'N/A'}</span>
                        <span style={{ fontSize: '12px', color: '#64748b' }}>{item.Email}</span>
                      </div>
                    </td>
                    <td>
                      <p style={{ maxWidth: '250px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', margin: 0, fontSize: '13px' }} title={item.Notes}>
                        {item.Notes || 'Không có ghi chú'}
                      </p>
                    </td>
                    <td>{formatDate(item.CreatedAt)}</td>
                    <td>{getStatusBadge(item.Status)}</td>
                    <td className="text-right">
                      <div className="action-buttons">
                        {item.Status === 'Pending' && (
                          <>
                            <button className="action-btn text-green" title="Tiếp nhận" onClick={() => handleUpdateStatus(item.RequestId, 'Approved')}><CheckCircle size={16} /></button>
                            <button className="action-btn text-red" title="Từ chối" onClick={() => handleUpdateStatus(item.RequestId, 'Rejected')}><XCircle size={16} /></button>
                          </>
                        )}
                        {item.Status === 'Approved' && (
                          <button className="action-btn text-blue" title="Hoàn thành" onClick={() => handleUpdateStatus(item.RequestId, 'Completed')}><CheckCircle size={16} /></button>
                        )}
                        <button className="action-btn text-red" title="Xóa" onClick={() => handleDelete(item.RequestId)}><Trash2 size={16} /></button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <AdminConsultationModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={() => {
          setIsModalOpen(false);
          fetchConsultations();
        }}
      />
    </div>
  );
};

export default AdminConsultations;
