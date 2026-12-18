import React, { useState, useEffect } from 'react';
import { Shield, Plus, Check, X, ShieldAlert } from 'lucide-react';
import AdminRoleModal from './components/AdminRoleModal';
import { dashboardService } from '../../services/dashboardService';
import './AdminUsers.css'; // Reuse base page styles

const AdminRoles = () => {
  const [activeRole, setActiveRole] = useState('Quản trị viên');
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [roles, setRoles] = useState([
    { id: 'admin', name: 'Quản trị viên', users: 0, desc: 'Toàn quyền truy cập hệ thống' },
    { id: 'editor', name: 'Biên tập viên', users: 0, desc: 'Quản lý bài viết và tin đăng' },
    { id: 'support', name: 'Nhân viên hỗ trợ', users: 0, desc: 'Xử lý yêu cầu tư vấn và hỗ trợ' },
    { id: 'architect', name: 'Kiến trúc sư', users: 0, desc: 'Tài khoản KTS có xác thực' },
    { id: 'customer', name: 'Khách hàng', users: 0, desc: 'Người dùng mặc định' },
  ]);

  useEffect(() => {
    const fetchRoleStats = async () => {
      try {
        const reports = await dashboardService.getAdvancedReports();
        if (reports && reports.userRoleData) {
          const roleMap = {};
          reports.userRoleData.forEach(item => {
            roleMap[item.Role.toLowerCase()] = item.Count;
          });

          setRoles(prev => prev.map(r => {
            let realCount = 0;
            if (r.id === 'admin') realCount = roleMap['admin'] || 0;
            else if (r.id === 'architect') realCount = roleMap['architect'] || 0;
            else if (r.id === 'customer') realCount = roleMap['user'] || 0;
            else if (r.id === 'editor') realCount = roleMap['editor'] || 0;
            else if (r.id === 'support') realCount = roleMap['support'] || 0;
            return { ...r, users: realCount };
          }));
        }
      } catch (err) {
        console.warn('Could not load real role stats:', err.message);
      }
    };
    fetchRoleStats();
  }, []);


  const modules = [
    { name: 'Quản lý Người dùng', perms: ['Xem', 'Thêm', 'Sửa', 'Xóa', 'Phân quyền'] },
    { name: 'Bất động sản & Đất đai', perms: ['Xem', 'Thêm', 'Sửa', 'Xóa', 'Duyệt'] },
    { name: 'Thiết kế & Kiến trúc sư', perms: ['Xem', 'Thêm', 'Sửa', 'Xóa', 'Duyệt'] },
    { name: 'Đơn hàng & Thanh toán', perms: ['Xem', 'Xử lý', 'Hoàn tiền', '-', '-'] },
    { name: 'Bài viết & Tin tức', perms: ['Xem', 'Thêm', 'Sửa', 'Xóa', 'Xuất bản'] },
    { name: 'Cấu hình hệ thống', perms: ['Xem', 'Chỉnh sửa', '-', '-', '-'] },
  ];

  // State to track permissions for each role. (Using a simplified nested object structure for the demo)
  const [rolePermissions, setRolePermissions] = useState(() => {
    const defaultPerms = {};
    roles.forEach(r => {
      defaultPerms[r.name] = {};
      modules.forEach(m => {
        defaultPerms[r.name][m.name] = {};
        m.perms.forEach((p, idx) => {
          if (p !== '-') {
            // Admin has all, Editor has some, others default to false (or true for View)
            let hasPerm = false;
            if (r.name === 'Quản trị viên') hasPerm = true;
            else if (r.name === 'Biên tập viên' && (m.name === 'Bài viết & Tin tức' || p === 'Xem')) hasPerm = true;
            else if (p === 'Xem') hasPerm = true; // everyone can view
            defaultPerms[r.name][m.name][idx] = hasPerm;
          }
        });
      });
    });
    return defaultPerms;
  });

  const handleAddRole = (newRole) => {
    setRoles([...roles, newRole]);
    // Initialize permissions for the new role
    setRolePermissions(prev => {
      const next = { ...prev, [newRole.name]: {} };
      modules.forEach(m => {
        next[newRole.name][m.name] = {};
        m.perms.forEach((p, idx) => {
          if (p !== '-') {
            next[newRole.name][m.name][idx] = false; // default false
          }
        });
      });
      return next;
    });
    setIsModalOpen(false);
    setActiveRole(newRole.name);
    alert('Thêm vai trò mới thành công!');
  };

  const togglePermission = (modName, permIdx) => {
    // Cho phép Admin sửa quyền của chính mình theo yêu cầu

    setRolePermissions(prev => {
      const currentVal = prev[activeRole][modName][permIdx];
      return {
        ...prev,
        [activeRole]: {
          ...prev[activeRole],
          [modName]: {
            ...prev[activeRole][modName],
            [permIdx]: !currentVal
          }
        }
      };
    });
  };

  const savePermissions = () => {
    alert(`Đã lưu thành công các thay đổi quyền cho: ${activeRole}`);
  };

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Vai trò và Phân quyền</h1>
          <p className="admin-page-desc">Thiết lập quyền truy cập cho từng nhóm người dùng trong hệ thống.</p>
        </div>
        <button className="admin-btn primary" onClick={() => setIsModalOpen(true)}>
          <Plus size={16} /> Tạo vai trò mới
        </button>
      </div>

      <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
        {/* Roles List */}
        <div className="admin-card" style={{ width: '320px', flexShrink: 0 }}>
          <div className="admin-card-header" style={{ padding: '16px 20px', borderBottom: '1px solid #e2e8f0' }}>
            <h3 style={{ margin: 0, fontSize: '15px' }}>Danh sách Vai trò</h3>
          </div>
          <div style={{ padding: '8px' }}>
            {roles.map(role => (
              <div 
                key={role.id}
                onClick={() => setActiveRole(role.name)}
                style={{
                  padding: '12px 16px',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  backgroundColor: activeRole === role.name ? '#eff6ff' : 'transparent',
                  border: activeRole === role.name ? '1px solid #bfdbfe' : '1px solid transparent',
                  marginBottom: '4px',
                  transition: 'all 0.2s'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span style={{ fontWeight: 600, color: activeRole === role.name ? '#2563eb' : '#1e293b' }}>{role.name}</span>
                  <span className="badge default">{role.users}</span>
                </div>
                <div style={{ fontSize: '12px', color: '#64748b' }}>{role.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Permissions Matrix */}
        <div className="admin-card" style={{ flex: 1 }}>
          <div className="admin-card-header" style={{ padding: '16px 20px', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ margin: 0, fontSize: '15px' }}>
              Chi tiết quyền: <span style={{ color: '#3b82f6' }}>{activeRole}</span>
            </h3>
            {activeRole === 'Quản trị viên' && (
              <span className="badge warning"><ShieldAlert size={12} className="inline-icon" /> Quyền Quản trị viên tối cao</span>
            )}
            <button className="admin-btn primary" onClick={savePermissions} style={{ padding: '6px 12px', fontSize: '12px' }}>
              Lưu thay đổi
            </button>
          </div>
          
          <table className="admin-table full-width">
            <thead>
              <tr>
                <th>Module / Chức năng</th>
                <th className="text-center">Quyền 1</th>
                <th className="text-center">Quyền 2</th>
                <th className="text-center">Quyền 3</th>
                <th className="text-center">Quyền 4</th>
                <th className="text-center">Quyền Đặc biệt</th>
              </tr>
            </thead>
            <tbody>
              {modules.map((mod, idx) => (
                <tr key={idx}>
                  <td className="font-semibold">{mod.name}</td>
                  {mod.perms.map((perm, pIdx) => {
                    const isDash = perm === '-';
                    const hasPerm = !isDash && rolePermissions[activeRole]?.[mod.name]?.[pIdx];
                    
                    return (
                      <td key={pIdx} className="text-center" style={{ textAlign: 'center' }}>
                        {isDash ? (
                          <span style={{ color: '#cbd5e1' }}>-</span>
                        ) : (
                          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                            <span style={{ fontSize: '11px', color: '#64748b' }}>{perm}</span>
                            <div 
                              onClick={() => togglePermission(mod.name, pIdx)}
                              style={{ 
                                width: '20px', height: '20px', 
                                borderRadius: '4px', 
                                border: '1px solid #cbd5e1',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                backgroundColor: hasPerm ? '#3b82f6' : '#f8fafc',
                                borderColor: hasPerm ? '#3b82f6' : '#cbd5e1',
                                cursor: 'pointer'
                              }}
                            >
                              {hasPerm && (
                                <Check size={14} color="white" />
                              )}
                            </div>
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <AdminRoleModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleAddRole}
      />
    </div>
  );
};

export default AdminRoles;
