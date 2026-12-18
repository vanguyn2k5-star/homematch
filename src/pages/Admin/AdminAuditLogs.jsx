import React, { useState, useEffect } from 'react';
import { 
  Search, ShieldAlert, Activity, User, Monitor, 
  RefreshCw, Eye, Shield, Lock, FileText, Calendar, X 
} from 'lucide-react';
import { auditService } from '../../services/auditService';

const AdminAuditLogs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [actionFilter, setActionFilter] = useState('All');
  
  // Modal for log details
  const [selectedLog, setSelectedLog] = useState(null);

  const fetchLogs = async () => {
    setLoading(true);
    try {
      const data = await auditService.getAuditLogs();
      setLogs(data || []);
    } catch (error) {
      console.error('Error fetching audit logs:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  const getActionBadge = (action) => {
    switch (action) {
      case 'LOGIN': 
        return <span className="admin-badge badge-primary">Đăng nhập</span>;
      case 'UPDATE_STATUS': 
        return <span className="admin-badge badge-warning">Cập nhật</span>;
      case 'DELETE_USER': 
      case 'DELETE': 
        return <span className="admin-badge badge-danger">Xóa dữ liệu</span>;
      case 'SEND_NOTIFICATION': 
        return <span className="admin-badge badge-success">Gửi thông báo</span>;
      case 'CHANGE_ROLE':
        return <span className="admin-badge badge-purple">Đổi phân quyền</span>;
      default: 
        return <span className="admin-badge badge-secondary">{action}</span>;
    }
  };

  // Filter logs
  const filteredLogs = logs.filter(log => {
    const matchesSearch = 
      (log.Action || '').toLowerCase().includes(searchTerm.toLowerCase()) || 
      (log.Target || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (log.Details || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (log.AdminName || '').toLowerCase().includes(searchTerm.toLowerCase());

    const matchesAction = actionFilter === 'All' || log.Action === actionFilter;
    return matchesSearch && matchesAction;
  });

  // KPI Calculations
  const totalLogs = logs.length;
  const loginLogs = logs.filter(l => l.Action === 'LOGIN').length;
  const updateLogs = logs.filter(l => l.Action === 'UPDATE_STATUS' || l.Action === 'UPDATE').length;
  const deleteLogs = logs.filter(l => (l.Action || '').includes('DELETE')).length;

  return (
    <div className="admin-page">
      {/* Header */}
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Nhật ký Hệ thống (Audit Logs)</h1>
          <p className="admin-page-desc">Theo dõi toàn bộ các thay đổi và thao tác từ quản trị viên để đảm bảo an ninh, tính toàn vẹn và tuân thủ quy chuẩn.</p>
        </div>
        <button 
          className="admin-btn secondary" 
          onClick={fetchLogs} 
          disabled={loading}
          title="Tải lại nhật ký"
        >
          <RefreshCw size={15} className={loading ? 'admin-spin' : ''} /> Tải lại dữ liệu
        </button>
      </div>

      {/* KPI Stats */}
      <div className="admin-stat-row">
        <div className="admin-stat-mini">
          <div className="stat-icon bg-blue-light">
            <Activity size={22} className="text-blue" />
          </div>
          <div className="stat-content">
            <div className="stat-number">{totalLogs}</div>
            <div className="stat-text">Tổng số lượt ghi nhật ký</div>
          </div>
        </div>

        <div className="admin-stat-mini">
          <div className="stat-icon bg-green-light">
            <Shield size={22} className="text-green" />
          </div>
          <div className="stat-content">
            <div className="stat-number">{loginLogs}</div>
            <div className="stat-text">Lượt đăng nhập Admin</div>
          </div>
        </div>

        <div className="admin-stat-mini">
          <div className="stat-icon bg-orange-light">
            <Lock size={22} className="text-orange" />
          </div>
          <div className="stat-content">
            <div className="stat-number">{updateLogs}</div>
            <div className="stat-text">Cập nhật trạng thái / cấu hình</div>
          </div>
        </div>

        <div className="admin-stat-mini">
          <div className="stat-icon bg-red">
            <ShieldAlert size={22} className="text-red" />
          </div>
          <div className="stat-content">
            <div className="stat-number">{deleteLogs}</div>
            <div className="stat-text">Thao tác xóa nhạy cảm</div>
          </div>
        </div>
      </div>

      {/* Table Card */}
      <div className="admin-card">
        <div className="admin-card-toolbar">
          <div className="admin-search-box">
            <Search size={16} className="search-icon" />
            <input 
              type="text" 
              placeholder="Tìm kiếm hành động, người thực hiện, chi tiết..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="admin-toolbar-actions">
            <select 
              className="admin-filter-select"
              value={actionFilter} 
              onChange={(e) => setActionFilter(e.target.value)}
            >
              <option value="All">Tất cả hành động</option>
              <option value="LOGIN">Đăng nhập (LOGIN)</option>
              <option value="UPDATE_STATUS">Cập nhật trạng thái</option>
              <option value="DELETE_USER">Xóa người dùng</option>
              <option value="SEND_NOTIFICATION">Gửi thông báo</option>
            </select>
          </div>
        </div>

        <div className="admin-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Mã Log</th>
                <th>Người thực hiện</th>
                <th>Hành động</th>
                <th>Đối tượng (Target)</th>
                <th>Chi tiết (Details)</th>
                <th>IP / Thiết bị</th>
                <th>Thời gian</th>
                <th className="text-right">Xem</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="8" className="admin-loading">Đang tải dữ liệu nhật ký bảo mật...</td>
                </tr>
              ) : filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan="8" className="admin-empty-state">
                    <Activity size={44} />
                    <h4>Không tìm thấy nhật ký nào</h4>
                    <p>Chưa có thao tác nào khớp với điều kiện tìm kiếm hiện tại.</p>
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log) => (
                  <tr key={log.LogId}>
                    <td>
                      <span style={{ fontWeight: 700, color: 'var(--admin-text-muted)', fontFamily: 'monospace' }}>
                        #{log.LogId}
                      </span>
                    </td>
                    <td>
                      <div className="table-user">
                        <div className="avatar-placeholder" style={{ background: '#e0e7ff', color: '#4f46e5' }}>
                          <Shield size={14} />
                        </div>
                        <span style={{ fontWeight: 600, color: 'var(--admin-text-primary)' }}>
                          {log.AdminName || 'Hệ thống'}
                        </span>
                      </div>
                    </td>
                    <td>{getActionBadge(log.Action)}</td>
                    <td>
                      <span style={{ fontWeight: 500, color: 'var(--admin-text-secondary)', fontSize: '13px' }}>
                        {log.Target}
                      </span>
                    </td>
                    <td>
                      <div 
                        style={{ 
                          maxWidth: '280px', 
                          whiteSpace: 'nowrap', 
                          overflow: 'hidden', 
                          textOverflow: 'ellipsis',
                          fontSize: '13px',
                          color: 'var(--admin-text-secondary)',
                          cursor: 'pointer'
                        }} 
                        title={log.Details}
                        onClick={() => setSelectedLog(log)}
                      >
                        {log.Details}
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'var(--admin-text-muted)' }}>
                        <Monitor size={13} /> {log.IpAddress || '127.0.0.1'}
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: 'var(--admin-text-muted)' }}>
                        <Calendar size={13} /> {new Date(log.CreatedAt).toLocaleString('vi-VN')}
                      </div>
                    </td>
                    <td className="text-right">
                      <div className="admin-actions">
                        <button 
                          className="admin-action-btn view" 
                          title="Xem chi tiết nhật ký" 
                          onClick={() => setSelectedLog(log)}
                        >
                          <Eye size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Log Detail Modal */}
      {selectedLog && (
        <div className="admin-modal-overlay" onClick={() => setSelectedLog(null)}>
          <div className="admin-modal-content" style={{ width: '540px' }} onClick={e => e.stopPropagation()}>
            <div className="admin-modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'var(--admin-accent-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--admin-accent)' }}>
                  <FileText size={18} />
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 700 }}>Chi tiết Nhật ký #{selectedLog.LogId}</h3>
                  <div style={{ fontSize: '12px', color: 'var(--admin-text-muted)' }}>{new Date(selectedLog.CreatedAt).toLocaleString('vi-VN')}</div>
                </div>
              </div>
              <button type="button" className="admin-modal-close" onClick={() => setSelectedLog(null)}>
                <X size={18} />
              </button>
            </div>
            
            <div className="admin-modal-body">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
                <div style={{ padding: '12px', background: '#f8fafc', borderRadius: '8px', border: '1px solid var(--admin-border)' }}>
                  <div style={{ fontSize: '11px', color: 'var(--admin-text-muted)', marginBottom: '4px' }}>Người thực hiện</div>
                  <div style={{ fontWeight: 700, color: 'var(--admin-text-primary)' }}>{selectedLog.AdminName || 'System Admin'}</div>
                </div>

                <div style={{ padding: '12px', background: '#f8fafc', borderRadius: '8px', border: '1px solid var(--admin-border)' }}>
                  <div style={{ fontSize: '11px', color: 'var(--admin-text-muted)', marginBottom: '4px' }}>Hành động thực thi</div>
                  <div>{getActionBadge(selectedLog.Action)}</div>
                </div>

                <div style={{ padding: '12px', background: '#f8fafc', borderRadius: '8px', border: '1px solid var(--admin-border)' }}>
                  <div style={{ fontSize: '11px', color: 'var(--admin-text-muted)', marginBottom: '4px' }}>Mục tiêu (Target)</div>
                  <div style={{ fontWeight: 600, color: 'var(--admin-accent)' }}>{selectedLog.Target}</div>
                </div>

                <div style={{ padding: '12px', background: '#f8fafc', borderRadius: '8px', border: '1px solid var(--admin-border)' }}>
                  <div style={{ fontSize: '11px', color: 'var(--admin-text-muted)', marginBottom: '4px' }}>Địa chỉ IP</div>
                  <div style={{ fontWeight: 600, fontFamily: 'monospace' }}>{selectedLog.IpAddress || '127.0.0.1'}</div>
                </div>
              </div>

              <div>
                <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--admin-text-secondary)', marginBottom: '8px' }}>
                  Thông tin dữ liệu chi tiết (Payload / Payload Changes):
                </div>
                <div style={{ 
                  padding: '16px', 
                  borderRadius: '10px', 
                  background: '#0f172a', 
                  color: '#e2e8f0', 
                  fontFamily: 'monospace',
                  fontSize: '13px',
                  lineHeight: 1.6,
                  whiteSpace: 'pre-wrap',
                  maxHeight: '200px',
                  overflowY: 'auto'
                }}>
                  {selectedLog.Details || 'Không có thêm thông tin chi tiết.'}
                </div>
              </div>
            </div>

            <div className="admin-modal-footer">
              <button 
                type="button" 
                className="admin-btn primary" 
                onClick={() => setSelectedLog(null)}
              >
                Đã hiểu & Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminAuditLogs;
