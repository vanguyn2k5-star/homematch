import React, { useState, useEffect } from 'react';
import { 
  Search, Download, RefreshCw, CreditCard, CheckCircle, 
  Clock, XCircle, RotateCcw, Eye, ChevronLeft, ChevronRight,
  TrendingUp, ArrowDownLeft, ShieldCheck, Wallet
} from 'lucide-react';
import { paymentService } from '../../services/paymentService';
import AdminPaymentDetailModal from './components/AdminPaymentDetailModal';
import './AdminUsers.css';
import './AdminOrders.css';

const AdminPayments = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [methodFilter, setMethodFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const [exporting, setExporting] = useState(false);
  const [selectedPaymentId, setSelectedPaymentId] = useState(null);

  const [stats, setStats] = useState({
    total: 0,
    success: 0,
    pending: 0,
    failed: 0,
    totalRevenue: 0,
    todayRevenue: 0,
    todayCount: 0
  });

  const fetchStats = async () => {
    try {
      const data = await paymentService.getPaymentStats();
      if (data) setStats(data);
    } catch (err) {
      console.warn('Could not load payment stats:', err.message);
    }
  };

  const fetchPayments = async (page = currentPage) => {
    setLoading(true);
    try {
      const res = await paymentService.getAllPaymentsAdmin(
        searchTerm, 
        statusFilter, 
        methodFilter, 
        page, 
        15
      );
      setPayments(res.payments || []);
      if (res.pagination) {
        setTotalPages(res.pagination.totalPages || 1);
        setTotalRecords(res.pagination.total || 0);
        setCurrentPage(res.pagination.page || 1);
      }
    } catch (error) {
      console.error(error);
      alert(error.message || 'Lỗi khi tải danh sách giao dịch');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchPayments(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchTerm, statusFilter, methodFilter]);

  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > totalPages) return;
    setCurrentPage(newPage);
    fetchPayments(newPage);
  };

  const handleUpdateStatus = async (id, newStatus) => {
    if (!window.confirm(`Xác nhận cập nhật trạng thái giao dịch #${id} sang: ${newStatus}?`)) return;
    try {
      await paymentService.changePaymentStatusAdmin(id, newStatus);
      fetchPayments(currentPage);
      fetchStats();
    } catch (error) {
      alert(error.message || 'Lỗi cập nhật');
    }
  };

  const handleRefund = async (id) => {
    const reason = window.prompt(`Nhập lý do hoàn tiền cho giao dịch #${id}:`);
    if (reason === null) return;
    try {
      await paymentService.refundPaymentAdmin(id, reason);
      fetchPayments(currentPage);
      fetchStats();
    } catch (error) {
      alert(error.message || 'Lỗi hoàn tiền');
    }
  };

  const handleExportCSV = async () => {
    setExporting(true);
    try {
      const data = await paymentService.exportPaymentsAdmin(searchTerm, statusFilter, methodFilter);
      if (!data || data.length === 0) {
        alert('Không có dữ liệu giao dịch để xuất');
        return;
      }

      // Headers for CSV
      const headers = ['Mã GD', 'Mã Đơn', 'Khách hàng', 'Email', 'SĐT', 'Số tiền (VND)', 'Phương thức', 'Trạng thái', 'Ngày thanh toán'];
      const rows = data.map(item => [
        `"${item.TransactionId || `PAY-${item.PaymentId}`}"`,
        `"#${item.OrderId}"`,
        `"${(item.CustomerName || '').replace(/"/g, '""')}"`,
        `"${item.Email || ''}"`,
        `"${item.CustomerPhone || ''}"`,
        item.Amount,
        `"${item.PaymentMethod || ''}"`,
        `"${item.PaymentStatus || ''}"`,
        `"${item.PaymentDate ? new Date(item.PaymentDate).toLocaleString('vi-VN') : ''}"`
      ]);

      // Add UTF-8 BOM so Excel opens with proper Vietnamese characters
      const csvContent = '\uFEFF' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', `HomeMatch_Payments_${new Date().toISOString().slice(0, 10)}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      alert(err.message || 'Lỗi khi xuất dữ liệu CSV');
    } finally {
      setExporting(false);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price || 0);
  };

  const formatDate = (dateString) => {
    if (!dateString) return '—';
    const date = new Date(dateString);
    return `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth() + 1).toString().padStart(2, '0')}/${date.getFullYear()} ${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Success':
        return <span className="badge-order paid"><CheckCircle size={12} /> Thành công</span>;
      case 'Pending':
        return <span className="badge-order pending"><Clock size={12} /> Chờ xử lý</span>;
      case 'Failed':
        return <span className="badge-order cancelled"><XCircle size={12} /> Thất bại</span>;
      case 'Refunded':
        return <span className="badge-order refunded"><RotateCcw size={12} /> Hoàn tiền</span>;
      default:
        return <span className="badge-order pending">{status}</span>;
    }
  };

  return (
    <div className="admin-page">
      {/* Header */}
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Quản lý Thanh toán & Dòng tiền</h1>
          <p className="admin-page-desc">Theo dõi lịch sử giao dịch thanh toán thiết kế, kiểm tra đối soát và xử lý hoàn tiền.</p>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button 
            className="admin-btn secondary"
            onClick={handleExportCSV}
            disabled={exporting}
            title="Xuất file CSV báo cáo kế toán"
          >
            <Download size={15} /> {exporting ? 'Đang xuất...' : 'Xuất dữ liệu Excel/CSV'}
          </button>
          <button 
            className="admin-btn secondary"
            onClick={() => { fetchPayments(currentPage); fetchStats(); }}
            title="Làm mới dữ liệu"
          >
            <RefreshCw size={15} className={loading ? 'animate-spin' : ''} /> Làm mới
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="admin-stats-grid">
        <div className="order-stat-card">
          <div className="order-stat-icon blue">
            <CreditCard size={24} />
          </div>
          <div className="order-stat-content">
            <div className="order-stat-label">Tổng số giao dịch</div>
            <div className="order-stat-value">{stats.total}</div>
            <div className="order-stat-sub">Hôm nay: {stats.todayCount} giao dịch</div>
          </div>
        </div>

        <div className="order-stat-card">
          <div className="order-stat-icon emerald">
            <TrendingUp size={24} />
          </div>
          <div className="order-stat-content">
            <div className="order-stat-label">Tổng tiền đã thu</div>
            <div className="order-stat-value" style={{ color: '#059669' }}>
              {formatPrice(stats.totalRevenue)}
            </div>
            <div className="order-stat-sub">Thành công: {stats.success} GD</div>
          </div>
        </div>

        <div className="order-stat-card">
          <div className="order-stat-icon amber">
            <Clock size={24} />
          </div>
          <div className="order-stat-content">
            <div className="order-stat-label">Chờ xử lý / Chưa thu</div>
            <div className="order-stat-value" style={{ color: '#d97706' }}>
              {stats.pending}
            </div>
            <div className="order-stat-sub">Cần đối soát ngân hàng</div>
          </div>
        </div>

        <div className="order-stat-card">
          <div className="order-stat-icon purple">
            <Wallet size={24} />
          </div>
          <div className="order-stat-content">
            <div className="order-stat-label">Doanh thu hôm nay</div>
            <div className="order-stat-value" style={{ color: '#7c3aed' }}>
              +{formatPrice(stats.todayRevenue)}
            </div>
            <div className="order-stat-sub">Thất bại/Hoàn: {stats.failed} GD</div>
          </div>
        </div>
      </div>

      {/* Main Content Card */}
      <div className="admin-card">
        {/* Toolbar */}
        <div className="admin-card-toolbar">
          <div className="admin-search-box">
            <Search size={16} className="search-icon" />
            <input 
              type="text" 
              placeholder="Tìm theo mã GD, mã đơn (#1), tên khách..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <select 
              value={statusFilter} 
              onChange={(e) => setStatusFilter(e.target.value)}
              className="admin-toolbar-select"
            >
              <option value="All">Tất cả trạng thái ({stats.total})</option>
              <option value="Success">Thành công ({stats.success})</option>
              <option value="Pending">Chờ xử lý ({stats.pending})</option>
              <option value="Failed">Thất bại</option>
              <option value="Refunded">Đã hoàn tiền</option>
            </select>

            <select 
              value={methodFilter} 
              onChange={(e) => setMethodFilter(e.target.value)}
              className="admin-toolbar-select"
            >
              <option value="All">Tất cả phương thức</option>
              <option value="Chuyển khoản ngân hàng">Chuyển khoản NH</option>
              <option value="VNPAY">VNPAY</option>
              <option value="MoMo">Ví MoMo</option>
              <option value="Thẻ tín dụng">Thẻ tín dụng</option>
            </select>
          </div>
        </div>

        {/* Data Table */}
        <div className="admin-table-container">
          <table className="admin-table full-width">
            <thead>
              <tr>
                <th>Mã GD</th>
                <th>Đơn hàng</th>
                <th>Người thanh toán</th>
                <th>Số tiền</th>
                <th>Phương thức</th>
                <th>Thời gian</th>
                <th>Trạng thái</th>
                <th className="text-right" style={{ width: '130px' }}>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="8" className="text-center py-8">
                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', color: '#64748b' }}>
                      <RefreshCw size={18} className="animate-spin" /> Đang tải danh sách giao dịch...
                    </div>
                  </td>
                </tr>
              ) : payments.length === 0 ? (
                <tr>
                  <td colSpan="8" className="text-center py-8">
                    <div style={{ color: '#64748b' }}>
                      <CreditCard size={32} style={{ margin: '0 auto 8px', color: '#cbd5e1' }} />
                      <p>Không có giao dịch nào phù hợp với bộ lọc.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                payments.map((item) => (
                  <tr key={item.PaymentId}>
                    <td>
                      <span 
                        style={{ fontFamily: 'monospace', fontWeight: 600, color: '#334155', cursor: 'pointer' }}
                        onClick={() => setSelectedPaymentId(item.PaymentId)}
                        title="Xem chi tiết giao dịch"
                      >
                        {item.TransactionId || `PAY-${item.PaymentId}`}
                      </span>
                    </td>

                    <td>
                      <span 
                        className="font-semibold text-blue-600"
                        style={{ cursor: 'pointer', textDecoration: 'underline' }}
                        onClick={() => setSelectedPaymentId(item.PaymentId)}
                      >
                        #{item.OrderId}
                      </span>
                    </td>

                    <td>
                      <div className="customer-cell">
                        <div className="customer-avatar">
                          {item.CustomerName ? item.CustomerName.charAt(0).toUpperCase() : 'U'}
                        </div>
                        <div className="customer-meta">
                          <span className="customer-name">{item.CustomerName || 'Chưa cập nhật'}</span>
                          <span className="customer-email">{item.Email || '—'}</span>
                        </div>
                      </div>
                    </td>

                    <td>
                      <span style={{ 
                        fontWeight: 700, 
                        color: item.PaymentStatus === 'Success' ? '#059669' : '#0f172a' 
                      }}>
                        +{formatPrice(item.Amount)}
                      </span>
                    </td>

                    <td>
                      <span style={{ fontSize: '13px', color: '#475569' }}>
                        {item.PaymentMethod || 'Chuyển khoản'}
                      </span>
                    </td>

                    <td style={{ fontSize: '12px', color: '#64748b' }}>
                      {formatDate(item.PaymentDate)}
                    </td>

                    <td>{getStatusBadge(item.PaymentStatus)}</td>

                    <td className="text-right">
                      <div className="action-buttons">
                        <button 
                          className="action-btn text-blue" 
                          title="Xem chi tiết biên lai"
                          onClick={() => setSelectedPaymentId(item.PaymentId)}
                        >
                          <Eye size={16} />
                        </button>

                        {item.PaymentStatus !== 'Success' && item.PaymentStatus !== 'Refunded' && (
                          <button 
                            className="action-btn text-green" 
                            title="Xác nhận Đã thu tiền"
                            onClick={() => handleUpdateStatus(item.PaymentId, 'Success')}
                          >
                            <CheckCircle size={16} />
                          </button>
                        )}

                        {item.PaymentStatus === 'Success' && (
                          <button 
                            className="action-btn text-orange" 
                            title="Hoàn tiền (Refund)"
                            onClick={() => handleRefund(item.PaymentId)}
                          >
                            <RotateCcw size={16} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Bar */}
        {totalRecords > 0 && (
          <div className="admin-pagination">
            <div className="pagination-info">
              Hiển thị <strong>{payments.length}</strong> / <strong>{totalRecords}</strong> giao dịch (Trang {currentPage} / {totalPages})
            </div>

            <div className="pagination-controls">
              <button 
                className={`page-btn ${currentPage === 1 ? 'disabled' : ''}`}
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
              >
                <ChevronLeft size={14} style={{ display: 'inline', verticalAlign: 'middle' }} /> Trước
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter(page => page === 1 || page === totalPages || Math.abs(page - currentPage) <= 2)
                .map((page, idx, arr) => {
                  const showDots = idx > 0 && page - arr[idx - 1] > 1;
                  return (
                    <React.Fragment key={page}>
                      {showDots && <span className="page-dots">...</span>}
                      <button 
                        className={`page-btn ${currentPage === page ? 'active' : ''}`}
                        onClick={() => handlePageChange(page)}
                      >
                        {page}
                      </button>
                    </React.Fragment>
                  );
                })}

              <button 
                className={`page-btn ${currentPage === totalPages ? 'disabled' : ''}`}
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                Sau <ChevronRight size={14} style={{ display: 'inline', verticalAlign: 'middle' }} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Payment Detail Modal */}
      {selectedPaymentId && (
        <AdminPaymentDetailModal 
          paymentId={selectedPaymentId}
          onClose={() => setSelectedPaymentId(null)}
          onStatusUpdated={() => {
            fetchPayments(currentPage);
            fetchStats();
          }}
        />
      )}
    </div>
  );
};

export default AdminPayments;
