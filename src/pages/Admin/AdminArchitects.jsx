import React, { useState, useEffect } from 'react';
import { 
  Search, Plus, ShieldCheck, XCircle, Trash2, Edit2, 
  CheckCircle, Eye, RefreshCw, AlertCircle, MapPin, Briefcase 
} from 'lucide-react';
import { architectService } from '../../services/architectService';
import AdminArchitectFormModal from './components/AdminArchitectFormModal';
import './AdminUsers.css';

const AdminArchitects = () => {
  const [architects, setArchitects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [specialtyFilter, setSpecialtyFilter] = useState('All');
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingArchitect, setEditingArchitect] = useState(null);

  const fetchArchitects = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await architectService.getAllArchitectsAdmin(searchTerm, statusFilter, specialtyFilter);
      setArchitects(data || []);
    } catch (err) {
      console.error('Lỗi khi tải danh sách kiến trúc sư:', err);
      setError(err.message || 'Không thể kết nối đến máy chủ.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchArchitects();
    }, 400);
    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm, statusFilter, specialtyFilter]);

  const handleUpdateStatus = async (id, newStatus) => {
    const actionLabel = newStatus === 'Active' ? 'Kích hoạt / Mở khóa' : (newStatus === 'Locked' ? 'Tạm khóa' : newStatus);
    if (!window.confirm(`Xác nhận ${actionLabel} tài khoản Kiến trúc sư này?`)) return;
    try {
      await architectService.changeArchitectStatusAdmin(id, newStatus);
      fetchArchitects();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Bạn có chắc muốn vô hiệu hóa / khóa Kiến trúc sư [${name}]? Dữ liệu lịch sử sẽ được bảo toàn an toàn.`)) return;
    try {
      await architectService.deleteArchitectAdmin(id);
      fetchArchitects();
    } catch (err) {
      alert(err.message);
    }
  };

  const getStatusBadge = (status, approvalStatus) => {
    if (status === 'Locked') {
      return <span className="badge error">Đã khóa</span>;
    }
    if (status === 'Pending' || approvalStatus === 'Pending') {
      return <span className="badge warning">Chờ duyệt</span>;
    }
    return <span className="badge success">Hoạt động</span>;
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth()+1).toString().padStart(2, '0')}/${date.getFullYear()}`;
  };

  return (
    <div className="admin-page">
      {/* Page Header */}
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Quản lý Kiến trúc sư</h1>
          <p className="admin-page-desc">Duyệt hồ sơ chuyên gia, quản lý danh sách kiến trúc sư, chuyên môn và dự án thiết kế.</p>
        </div>
        <button 
          className="admin-btn primary" 
          onClick={() => { 
            setEditingArchitect(null); 
            setIsModalOpen(true); 
          }}
        >
          <Plus size={16} /> Thêm Kiến trúc sư
        </button>
      </div>

      <div className="admin-card">
        {/* Toolbar with Search & Multi-Filters */}
        <div className="admin-card-toolbar">
          <div className="admin-search-box">
            <Search size={16} className="search-icon" />
            <input 
              type="text" 
              placeholder="Tìm kiếm theo tên, email, chức danh..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="admin-toolbar-actions" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <select 
              value={specialtyFilter} 
              onChange={(e) => setSpecialtyFilter(e.target.value)}
              style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #e2e8f0', color: '#475569', fontSize: '13px' }}
            >
              <option value="All">Tất cả chuyên môn</option>
              <option value="Biệt thự sinh thái">Biệt thự sinh thái</option>
              <option value="Nhà phố hiện đại">Nhà phố hiện đại</option>
              <option value="Penthouse">Penthouse / Duplex</option>
              <option value="Cải tạo">Cải tạo (Renovation)</option>
              <option value="Thiết kế nội thất">Thiết kế nội thất</option>
              <option value="Kiến trúc xanh">Kiến trúc xanh (Eco)</option>
            </select>

            <select 
              value={statusFilter} 
              onChange={(e) => setStatusFilter(e.target.value)}
              style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #e2e8f0', color: '#475569', fontSize: '13px' }}
            >
              <option value="All">Tất cả trạng thái</option>
              <option value="Active">Đang hoạt động</option>
              <option value="Pending">Chờ duyệt</option>
              <option value="Locked">Đã khóa</option>
            </select>

            <button 
              type="button"
              className="admin-btn secondary"
              title="Làm mới danh sách"
              onClick={fetchArchitects}
              style={{ padding: '8px 12px' }}
            >
              <RefreshCw size={15} />
            </button>
          </div>
        </div>

        {/* Table View */}
        <div className="admin-table-container">
          <table className="admin-table full-width">
            <thead>
              <tr>
                <th style={{ width: '80px' }}>Mã KTS</th>
                <th>Kiến trúc sư & Chức danh</th>
                <th>Khu vực</th>
                <th>Chuyên môn chính</th>
                <th>Kinh nghiệm</th>
                <th>Dự án</th>
                <th>Đánh giá</th>
                <th>Trạng thái</th>
                <th className="text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="9" className="text-center py-8">
                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', color: '#64748b' }}>
                      <RefreshCw size={18} className="animate-spin" /> Đang tải danh sách kiến trúc sư...
                    </div>
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td colSpan="9" className="text-center py-8">
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', color: '#ef4444' }}>
                      <AlertCircle size={28} />
                      <span>{error}</span>
                      <button 
                        type="button" 
                        className="btn-secondary" 
                        onClick={fetchArchitects}
                        style={{ marginTop: '8px', fontSize: '12px' }}
                      >
                        Thử tải lại
                      </button>
                    </div>
                  </td>
                </tr>
              ) : architects.length === 0 ? (
                <tr>
                  <td colSpan="9" className="text-center py-8" style={{ color: '#64748b' }}>
                    Không tìm thấy kiến trúc sư nào phù hợp với bộ lọc hiện tại.
                  </td>
                </tr>
              ) : (
                architects.map(item => {
                  const specialties = Array.isArray(item.Specialties) ? item.Specialties : [];
                  return (
                    <tr key={item.ArchitectId}>
                      <td className="text-gray" style={{ fontWeight: 600 }}>
                        KTS{item.ArchitectId.toString().padStart(3, '0')}
                      </td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <img 
                            src={item.Avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(item.Name)}&background=3b82f6&color=fff`} 
                            alt={item.Name} 
                            style={{ width: '38px', height: '38px', borderRadius: '50%', objectFit: 'cover', border: '1px solid #cbd5e1' }} 
                            onError={(e) => { e.target.src = '/avatars/arch1.png'; }}
                          />
                          <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                              <span className="font-semibold text-slate-800">{item.Name}</span>
                              {item.Verified && <ShieldCheck size={14} color="#10b981" title="Đã xác minh" />}
                            </div>
                            <span style={{ fontSize: '12px', color: '#64748b' }}>
                              {item.Title || (item.Company || 'Kiến trúc sư')}
                            </span>
                            <span style={{ fontSize: '11px', color: '#94a3b8' }}>
                              {item.Email} {item.Phone ? `• ${item.Phone}` : ''}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: '#475569' }}>
                          <MapPin size={13} color="#94a3b8" />
                          <span>{item.City || 'Toàn quốc'}</span>
                        </div>
                      </td>
                      <td>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', maxWidth: '180px' }}>
                          {specialties.slice(0, 2).map((sp, idx) => (
                            <span key={idx} className="badge default" style={{ fontSize: '10px', padding: '2px 6px' }}>
                              {sp}
                            </span>
                          ))}
                          {specialties.length > 2 && (
                            <span style={{ fontSize: '10px', color: '#94a3b8' }}>+{specialties.length - 2}</span>
                          )}
                        </div>
                      </td>
                      <td>
                        <span style={{ fontWeight: 600, color: '#334155' }}>
                          {item.ExperienceYears ? `${item.ExperienceYears} năm` : (item.Experience || '5 năm')}
                        </span>
                      </td>
                      <td>
                        <span style={{ fontWeight: 600, color: '#0284c7' }}>
                          {item.Projects || 0}
                        </span>
                      </td>
                      <td>
                        {item.ReviewCount > 0 || item.Rating ? (
                          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>★ {Number(item.Rating).toFixed(1)}</span>
                            {item.ReviewCount > 0 && <span style={{ fontSize: '11px', color: '#94a3b8' }}>({item.ReviewCount})</span>}
                          </div>
                        ) : (
                          <span style={{ fontSize: '12px', color: '#94a3b8' }}>Chưa có đánh giá</span>
                        )}
                      </td>
                      <td>{getStatusBadge(item.Status, item.ApprovalStatus)}</td>
                      <td className="text-right">
                        <div className="action-buttons">
                          {item.Status !== 'Active' ? (
                            <button 
                              className="action-btn text-green" 
                              title="Kích hoạt / Mở khóa" 
                              onClick={() => handleUpdateStatus(item.ArchitectId, 'Active')}
                            >
                              <CheckCircle size={16} />
                            </button>
                          ) : (
                            <button 
                              className="action-btn text-orange" 
                              title="Tạm khóa tài khoản" 
                              onClick={() => handleUpdateStatus(item.ArchitectId, 'Locked')}
                            >
                              <XCircle size={16} />
                            </button>
                          )}
                          
                          <a 
                            href={`/kien-truc-su/${item.ArchitectId}`} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="action-btn" 
                            title="Xem trang công khai"
                          >
                            <Eye size={16} />
                          </a>

                          <button 
                            className="action-btn" 
                            title="Chỉnh sửa hồ sơ" 
                            onClick={() => { 
                              setEditingArchitect(item); 
                              setIsModalOpen(true); 
                            }}
                          >
                            <Edit2 size={16} />
                          </button>

                          <button 
                            className="action-btn text-red" 
                            title="Vô hiệu hóa" 
                            onClick={() => handleDelete(item.ArchitectId, item.Name)}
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

      {/* Flagship Architect Modal */}
      <AdminArchitectFormModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        architect={editingArchitect}
        onSaveSuccess={() => {
          fetchArchitects();
        }}
      />
    </div>
  );
};

export default AdminArchitects;
