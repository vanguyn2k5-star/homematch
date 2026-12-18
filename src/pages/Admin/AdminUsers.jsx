import React, { useState, useEffect } from 'react';
import { Search, Filter, Edit2, Lock, Unlock, Trash2, Shield, Mail, Phone, Calendar } from 'lucide-react';
import { userService } from '../../services/userService';
import AdminUserModal from './components/AdminUserModal';
import './AdminUsers.css';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  
  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const data = await userService.getAllUsersAdmin(searchTerm, roleFilter, statusFilter);
      setUsers(data || []);
    } catch (error) {
      console.error('Error fetching users:', error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Only search after user stops typing (debounce could be added, but for now simple effect)
    const delayDebounceFn = setTimeout(() => {
      fetchUsers();
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm, roleFilter, statusFilter]);

  const handleToggleStatus = async (id, currentStatus) => {
    if (!window.confirm(`Bạn có chắc muốn ${currentStatus === 'Locked' ? 'mở khóa' : 'khóa'} tài khoản này?`)) return;
    try {
      const newStatus = currentStatus === 'Locked' ? 'Active' : 'Locked';
      await userService.changeUserStatusAdmin(id, newStatus);
      fetchUsers();
    } catch (error) {
      alert(error.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Bạn có chắc muốn xóa tài khoản này vĩnh viễn?')) return;
    try {
      await userService.deleteUserAdmin(id);
      fetchUsers();
    } catch (error) {
      alert(error.message);
    }
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'Active': return <span className="badge success">Hoạt động</span>;
      case 'Locked': return <span className="badge error">Đã khóa</span>;
      default: return <span className="badge info">{status || 'Hoạt động'}</span>;
    }
  };

  const getRoleBadge = (role) => {
    switch(role) {
      case 'Admin': return <span className="badge warning"><Shield size={12} className="inline-icon" /> Quản trị viên</span>;
      case 'Architect': return <span className="badge info">Kiến trúc sư</span>;
      case 'Seller': return <span className="badge info">Người bán</span>;
      default: return <span className="badge default">Khách hàng</span>;
    }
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
          <h1 className="admin-page-title">Quản lý Người dùng</h1>
          <p className="admin-page-desc">Xem, chỉnh sửa và quản lý tài khoản người dùng trong hệ thống.</p>
        </div>
        <button className="admin-btn primary" onClick={() => { setEditingUser(null); setIsModalOpen(true); }}>
          + Thêm người dùng mới
        </button>
      </div>

      <div className="admin-card">
        <div className="admin-card-toolbar">
          <div className="admin-search-box">
            <Search size={16} className="search-icon" />
            <input 
              type="text" 
              placeholder="Tìm kiếm theo tên, email, SĐT..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="admin-toolbar-actions" style={{ display: 'flex', gap: '8px' }}>
            <select 
              value={roleFilter} 
              onChange={(e) => setRoleFilter(e.target.value)}
              style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #e2e8f0', color: '#475569' }}
            >
              <option value="All">Tất cả vai trò</option>
              <option value="User">Khách hàng</option>
              <option value="Architect">Kiến trúc sư</option>
              <option value="Seller">Người bán</option>
              <option value="Admin">Quản trị viên</option>
            </select>
            <select 
              value={statusFilter} 
              onChange={(e) => setStatusFilter(e.target.value)}
              style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #e2e8f0', color: '#475569' }}
            >
              <option value="All">Tất cả trạng thái</option>
              <option value="Active">Hoạt động</option>
              <option value="Locked">Đã khóa</option>
            </select>
          </div>
        </div>

        <div className="admin-table-container">
          <table className="admin-table full-width">
            <thead>
              <tr>
                <th>Mã NĐ</th>
                <th>Người dùng</th>
                <th>Liên hệ</th>
                <th>Vai trò</th>
                <th>Trạng thái</th>
                <th>Ngày tham gia</th>
                <th className="text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="7" className="text-center py-8">Đang tải dữ liệu...</td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center py-8">Không tìm thấy người dùng nào.</td>
                </tr>
              ) : (
                users.map(user => (
                  <tr key={user.UserId}>
                    <td className="text-gray">USR{user.UserId.toString().padStart(3, '0')}</td>
                    <td>
                      <div className="table-user">
                        <img src={user.AvatarUrl || `https://ui-avatars.com/api/?name=${user.FullName.replace(/ /g, '+')}&background=random`} alt={user.FullName} />
                        <span className="font-semibold">{user.FullName}</span>
                      </div>
                    </td>
                    <td>
                      <div className="contact-info">
                        <span><Mail size={12} /> {user.Email}</span>
                        {user.Phone && <span><Phone size={12} /> {user.Phone}</span>}
                      </div>
                    </td>
                    <td>{getRoleBadge(user.Role)}</td>
                    <td>{getStatusBadge(user.Status)}</td>
                    <td>
                      <div className="date-info">
                        <Calendar size={12} /> {formatDate(user.CreatedAt)}
                      </div>
                    </td>
                    <td className="text-right">
                      <div className="action-buttons">
                        <button className="action-btn" title="Chỉnh sửa" onClick={() => { setEditingUser(user); setIsModalOpen(true); }}><Edit2 size={16} /></button>
                        {user.Status === 'Locked' ? (
                          <button className="action-btn text-green" title="Mở khóa" onClick={() => handleToggleStatus(user.UserId, user.Status)}><Unlock size={16} /></button>
                        ) : (
                          <button className="action-btn text-orange" title="Khóa tài khoản" onClick={() => handleToggleStatus(user.UserId, user.Status)}><Lock size={16} /></button>
                        )}
                        <button className="action-btn text-red" title="Xóa" onClick={() => handleDelete(user.UserId)}><Trash2 size={16} /></button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        
      </div>

      <AdminUserModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        user={editingUser}
        onSave={() => {
          setIsModalOpen(false);
          fetchUsers();
          alert('Thao tác thành công!');
        }}
      />
    </div>
  );
};

export default AdminUsers;
