import React, { useState, useEffect } from 'react';
import { 
  Search, Filter, ShoppingBag, CheckCircle, Clock, XCircle, 
  Eye, Trash2, RefreshCw, DollarSign, PackageCheck, AlertCircle, 
  ChevronLeft, ChevronRight, Layers
} from 'lucide-react';
import * as orderService from '../../services/orderService';
import AdminOrderDetailModal from './components/AdminOrderDetailModal';
import './AdminUsers.css';
import './AdminOrders.css';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    paid: 0,
    completed: 0,
    cancelled: 0,
    totalRevenue: 0,
    todayOrders: 0,
    todayRevenue: 0
  });

  const [selectedOrderId, setSelectedOrderId] = useState(null);

  const fetchStats = async () => {
    try {
      const data = await orderService.getOrderStats();
      if (data) setStats(data);
    } catch (err) {
      console.warn('Could not load order stats:', err.message);
    }
  };

  const fetchOrders = async (page = currentPage) => {
    setLoading(true);
    try {
      const res = await orderService.getAllOrdersAdmin(searchTerm, statusFilter, page, 15);
      setOrders(res.orders || []);
      if (res.pagination) {
        setTotalPages(res.pagination.totalPages || 1);
        setTotalRecords(res.pagination.total || 0);
        setCurrentPage(res.pagination.page || 1);
      }
    } catch (error) {
      console.error(error);
      alert(error.message || 'Lỗi khi tải danh sách đơn hàng');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchOrders(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchTerm, statusFilter]);

  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > totalPages) return;
    setCurrentPage(newPage);
    fetchOrders(newPage);
  };

  const handleUpdateStatus = async (id, newStatus) => {
    const actionText = {
      'Paid': 'Xác nhận ĐÃ THANH TOÁN',
      'Completed': 'Đánh dấu HOÀN THÀNH',
      'Cancelled': 'HỦY'
    }[newStatus] || newStatus;

    if (!window.confirm(`Bạn có chắc chắn muốn ${actionText} cho đơn hàng #${id}?`)) return;

    try {
      await orderService.changeOrderStatusAdmin(id, newStatus);
      fetchOrders(currentPage);
      fetchStats();
    } catch (error) {
      alert(error.message || 'Lỗi cập nhật');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm(`CẢNH BÁO: Xóa vĩnh viễn đơn hàng #${id} cùng toàn bộ dữ liệu liên quan?`)) return;
    try {
      await orderService.deleteOrderAdmin(id);
      fetchOrders(currentPage);
      fetchStats();
    } catch (error) {
      alert(error.message || 'Lỗi xóa đơn hàng');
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
      case 'Completed':
        return <span className="badge-order completed"><CheckCircle size={12} /> Hoàn thành</span>;
      case 'Paid':
        return <span className="badge-order paid"><CheckCircle size={12} /> Đã thanh toán</span>;
      case 'PendingPayment':
        return <span className="badge-order pending"><Clock size={12} /> Chờ thanh toán</span>;
      case 'Cancelled':
        return <span className="badge-order cancelled"><XCircle size={12} /> Đã hủy</span>;
      default:
        return <span className="badge-order pending">{status}</span>;
    }
  };

  const getPaymentStatusBadge = (status) => {
    if (!status) return <span style={{ color: '#94a3b8', fontSize: '12px' }}>Chưa TT</span>;
    switch (status) {
      case 'Success':
        return <span style={{ color: '#16a34a', fontWeight: 600, fontSize: '12px' }}>● Thành công</span>;
      case 'Pending':
        return <span style={{ color: '#d97706', fontWeight: 600, fontSize: '12px' }}>● Đang xử lý</span>;
      case 'Failed':
        return <span style={{ color: '#dc2626', fontWeight: 600, fontSize: '12px' }}>● Thất bại</span>;
      default:
        return <span style={{ fontSize: '12px' }}>{status}</span>;
    }
  };

  return (
    <div className="admin-page">
      {/* Header */}
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Quản lý Đơn hàng</h1>
          <p className="admin-page-desc">Theo dõi, kiểm tra chi tiết, cập nhật tiến độ và xử lý đơn hàng thiết kế kiến trúc.</p>
        </div>
        <button 
          className="admin-btn secondary" 
          onClick={() => { fetchOrders(currentPage); fetchStats(); }}
          title="Làm mới dữ liệu"
        >
          <RefreshCw size={15} className={loading ? 'animate-spin' : ''} /> Làm mới
        </button>
      </div>

      {/* Stats Cards */}
      <div className="admin-stats-grid">
        <div className="order-stat-card">
          <div className="order-stat-icon blue">
            <ShoppingBag size={24} />
          </div>
          <div className="order-stat-content">
            <div className="order-stat-label">Tổng đơn hàng</div>
            <div className="order-stat-value">{stats.total}</div>
            <div className="order-stat-sub">Hôm nay: {stats.todayOrders} đơn</div>
          </div>
        </div>

        <div className="order-stat-card">
          <div className="order-stat-icon amber">
            <Clock size={24} />
          </div>
          <div className="order-stat-content">
            <div className="order-stat-label">Chờ thanh toán</div>
            <div className="order-stat-value" style={{ color: '#d97706' }}>{stats.pending}</div>
            <div className="order-stat-sub">Cần khách chuyển khoản</div>
          </div>
        </div>

        <div className="order-stat-card">
          <div className="order-stat-icon emerald">
            <PackageCheck size={24} />
          </div>
          <div className="order-stat-content">
            <div className="order-stat-label">Đã xử lý xong</div>
            <div className="order-stat-value" style={{ color: '#059669' }}>
              {(stats.paid || 0) + (stats.completed || 0)}
            </div>
            <div className="order-stat-sub">Đã TT: {stats.paid} | HT: {stats.completed}</div>
          </div>
        </div>

        <div className="order-stat-card">
          <div className="order-stat-icon purple">
            <DollarSign size={24} />
          </div>
          <div className="order-stat-content">
            <div className="order-stat-label">Doanh thu tích lũy</div>
            <div className="order-stat-value" style={{ color: '#7c3aed' }}>
              {formatPrice(stats.totalRevenue)}
            </div>
            <div className="order-stat-sub">Hôm nay: +{formatPrice(stats.todayRevenue)}</div>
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
              placeholder="Tìm theo mã đơn (#10), tên khách, email..." 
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
              <option value="PendingPayment">Chờ thanh toán ({stats.pending})</option>
              <option value="Paid">Đã thanh toán ({stats.paid})</option>
              <option value="Completed">Hoàn thành ({stats.completed})</option>
              <option value="Cancelled">Đã hủy ({stats.cancelled})</option>
            </select>
          </div>
        </div>

        {/* Data Table */}
        <div className="admin-table-container">
          <table className="admin-table full-width">
            <thead>
              <tr>
                <th style={{ width: '90px' }}>Mã Đơn</th>
                <th>Khách hàng</th>
                <th>Sản phẩm</th>
                <th>Tổng tiền</th>
                <th>PT Thanh toán</th>
                <th>Trạng thái Đơn</th>
                <th>Thanh toán</th>
                <th>Ngày đặt</th>
                <th className="text-right" style={{ width: '150px' }}>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="9" className="text-center py-8">
                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', color: '#64748b' }}>
                      <RefreshCw size={18} className="animate-spin" /> Đang tải danh sách đơn hàng...
                    </div>
                  </td>
                </tr>
              ) : orders.length === 0 ? (
                <tr>
                  <td colSpan="9" className="text-center py-8">
                    <div style={{ color: '#64748b' }}>
                      <ShoppingBag size={32} style={{ margin: '0 auto 8px', color: '#cbd5e1' }} />
                      <p>Không tìm thấy đơn hàng nào phù hợp với điều kiện lọc.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr key={order.OrderId}>
                    <td>
                      <span 
                        className="font-semibold text-blue-600 cursor-pointer"
                        style={{ cursor: 'pointer', textDecoration: 'underline' }}
                        onClick={() => setSelectedOrderId(order.OrderId)}
                        title="Xem chi tiết"
                      >
                        #{order.OrderId}
                      </span>
                    </td>

                    <td>
                      <div className="customer-cell">
                        <div className="customer-avatar">
                          {order.CustomerName ? order.CustomerName.charAt(0).toUpperCase() : 'U'}
                        </div>
                        <div className="customer-meta">
                          <span className="customer-name">{order.CustomerName || 'Chưa cập nhật'}</span>
                          <span className="customer-email">{order.Email || '—'}</span>
                          {order.CustomerPhone && (
                            <span style={{ fontSize: '11px', color: '#94a3b8' }}>{order.CustomerPhone}</span>
                          )}
                        </div>
                      </div>
                    </td>

                    <td>
                      <span style={{ 
                        fontSize: '12px', 
                        background: '#f1f5f9', 
                        padding: '3px 8px', 
                        borderRadius: '6px', 
                        fontWeight: 600,
                        color: '#475569',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}>
                        <Layers size={13} /> {order.ItemCount || 1} sản phẩm
                      </span>
                    </td>

                    <td>
                      <span style={{ fontWeight: 700, color: '#0f172a' }}>
                        {formatPrice(order.TotalAmount)}
                      </span>
                    </td>

                    <td>
                      <span style={{ fontSize: '13px', color: '#475569' }}>
                        {order.PaymentMethod || 'Chuyển khoản'}
                      </span>
                    </td>

                    <td>{getStatusBadge(order.OrderStatus)}</td>

                    <td>{getPaymentStatusBadge(order.PaymentStatus)}</td>

                    <td style={{ fontSize: '12px', color: '#64748b' }}>
                      {formatDate(order.CreatedAt)}
                    </td>

                    <td className="text-right">
                      <div className="action-buttons">
                        <button 
                          className="action-btn text-blue" 
                          title="Xem chi tiết đơn hàng"
                          onClick={() => setSelectedOrderId(order.OrderId)}
                        >
                          <Eye size={16} />
                        </button>

                        {order.OrderStatus === 'PendingPayment' && (
                          <button 
                            className="action-btn text-green" 
                            title="Xác nhận Đã thanh toán" 
                            onClick={() => handleUpdateStatus(order.OrderId, 'Paid')}
                          >
                            <CheckCircle size={16} />
                          </button>
                        )}

                        {order.OrderStatus === 'Paid' && (
                          <button 
                            className="action-btn text-blue" 
                            title="Đánh dấu Hoàn thành" 
                            onClick={() => handleUpdateStatus(order.OrderId, 'Completed')}
                          >
                            <CheckCircle size={16} />
                          </button>
                        )}

                        {order.OrderStatus !== 'Cancelled' && order.OrderStatus !== 'Completed' && (
                          <button 
                            className="action-btn text-orange" 
                            title="Hủy đơn hàng" 
                            onClick={() => handleUpdateStatus(order.OrderId, 'Cancelled')}
                          >
                            <XCircle size={16} />
                          </button>
                        )}

                        <button 
                          className="action-btn text-red" 
                          title="Xóa đơn hàng" 
                          onClick={() => handleDelete(order.OrderId)}
                        >
                          <Trash2 size={16} />
                        </button>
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
              Hiển thị <strong>{orders.length}</strong> / <strong>{totalRecords}</strong> đơn hàng (Trang {currentPage} / {totalPages})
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

      {/* Order Detail Modal */}
      {selectedOrderId && (
        <AdminOrderDetailModal 
          orderId={selectedOrderId} 
          onClose={() => setSelectedOrderId(null)}
          onStatusUpdated={() => {
            fetchOrders(currentPage);
            fetchStats();
          }}
        />
      )}
    </div>
  );
};

export default AdminOrders;
