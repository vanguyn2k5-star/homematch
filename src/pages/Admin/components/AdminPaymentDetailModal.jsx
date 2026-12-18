import React, { useState, useEffect } from 'react';
import { 
  X, User, CreditCard, Clock, CheckCircle, AlertCircle, 
  XCircle, Printer, ArrowDownLeft, RotateCcw, Package
} from 'lucide-react';
import { paymentService } from '../../../services/paymentService';
import '../AdminOrders.css';

const AdminPaymentDetailModal = ({ paymentId, onClose, onStatusUpdated }) => {
  const [payment, setPayment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updating, setUpdating] = useState(false);

  const fetchDetail = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await paymentService.getPaymentByIdAdmin(paymentId);
      setPayment(data);
    } catch (err) {
      setError(err.message || 'Không thể tải chi tiết giao dịch');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (paymentId) fetchDetail();
  }, [paymentId]);

  const handleStatusChange = async (newStatus) => {
    if (!window.confirm(`Xác nhận cập nhật trạng thái giao dịch sang: ${newStatus}?`)) return;
    setUpdating(true);
    try {
      await paymentService.changePaymentStatusAdmin(paymentId, newStatus);
      await fetchDetail();
      if (onStatusUpdated) onStatusUpdated();
    } catch (err) {
      alert(err.message || 'Lỗi cập nhật');
    } finally {
      setUpdating(false);
    }
  };

  const handleRefund = async () => {
    const reason = window.prompt('Nhập lý do hoàn tiền (sẽ được lưu vào lịch sử đơn hàng):');
    if (reason === null) return;
    setUpdating(true);
    try {
      await paymentService.refundPaymentAdmin(paymentId, reason);
      await fetchDetail();
      if (onStatusUpdated) onStatusUpdated();
    } catch (err) {
      alert(err.message || 'Lỗi hoàn tiền');
    } finally {
      setUpdating(false);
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
        return <span className="badge-order paid"><CheckCircle size={13} /> Thành công</span>;
      case 'Pending':
        return <span className="badge-order pending"><Clock size={13} /> Chờ xử lý</span>;
      case 'Failed':
        return <span className="badge-order cancelled"><XCircle size={13} /> Thất bại</span>;
      case 'Refunded':
        return <span className="badge-order refunded"><RotateCcw size={13} /> Đã hoàn tiền</span>;
      default:
        return <span className="badge-order pending">{status}</span>;
    }
  };

  return (
    <div className="order-modal-overlay" onClick={onClose}>
      <div className="order-modal-container" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="order-modal-header">
          <div className="order-modal-title">
            <CreditCard size={22} className="text-emerald-600" />
            <div>
              <h2>Giao dịch #{paymentId}</h2>
              {payment && <span style={{ fontSize: '12px', color: '#64748b' }}>Mã GD: {payment.TransactionId || `PAY-${payment.PaymentId}`}</span>}
            </div>
            {payment && getStatusBadge(payment.PaymentStatus)}
          </div>
          <button className="order-modal-close-btn" onClick={onClose} title="Đóng">
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="order-modal-body">
          {loading ? (
            <div style={{ textAlign: 'center', padding: '40px 0', color: '#64748b' }}>
              <Clock className="animate-spin inline-block mb-2" size={24} />
              <p>Đang tải chi tiết giao dịch...</p>
            </div>
          ) : error ? (
            <div style={{ textAlign: 'center', padding: '40px 0', color: '#ef4444' }}>
              <AlertCircle size={32} className="inline-block mb-2" />
              <p>{error}</p>
            </div>
          ) : payment ? (
            <>
              {/* Highlight Amount Banner */}
              <div style={{
                background: payment.PaymentStatus === 'Success' ? '#ecfdf5' : '#f8fafc',
                border: `1px solid ${payment.PaymentStatus === 'Success' ? '#a7f3d0' : '#e2e8f0'}`,
                borderRadius: '12px',
                padding: '20px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div>
                  <span style={{ fontSize: '13px', color: '#64748b', fontWeight: 500 }}>Số tiền giao dịch</span>
                  <div style={{ fontSize: '26px', fontWeight: 700, color: payment.PaymentStatus === 'Success' ? '#059669' : '#0f172a' }}>
                    {formatPrice(payment.Amount)}
                  </div>
                </div>
                <div>
                  <span style={{ fontSize: '13px', color: '#64748b' }}>Thời gian ghi nhận:</span>
                  <div style={{ fontWeight: 600, color: '#334155' }}>{formatDate(payment.PaymentDate)}</div>
                </div>
              </div>

              {/* Info Grid */}
              <div className="order-info-grid">
                {/* Customer */}
                <div className="order-info-box">
                  <div className="order-info-box-title">
                    <User size={15} /> Người nộp / Khách hàng
                  </div>
                  <div className="order-info-box-content">
                    <div><strong>Họ tên:</strong> {payment.CustomerName || 'Chưa cập nhật'}</div>
                    <div><strong>Email:</strong> {payment.Email || '—'}</div>
                    <div><strong>Điện thoại:</strong> {payment.CustomerPhone || '—'}</div>
                    <div><strong>Mã User:</strong> #{payment.UserId}</div>
                  </div>
                </div>

                {/* Order Information */}
                <div className="order-info-box">
                  <div className="order-info-box-title">
                    <Package size={15} /> Đơn hàng liên kết
                  </div>
                  <div className="order-info-box-content">
                    <div><strong>Mã đơn:</strong> #{payment.OrderId}</div>
                    <div><strong>Trạng thái đơn:</strong> {payment.OrderStatus}</div>
                    <div><strong>Phương thức:</strong> {payment.PaymentMethod || 'Chuyển khoản'}</div>
                    <div><strong>Ngày đặt:</strong> {formatDate(payment.OrderCreatedAt)}</div>
                  </div>
                </div>
              </div>

              {/* Order Items */}
              {payment.orderItems && payment.orderItems.length > 0 && (
                <div>
                  <h3 style={{ fontSize: '14px', fontWeight: 600, color: '#0f172a', marginBottom: '8px' }}>
                    Nội dung đơn hàng #{payment.OrderId}
                  </h3>
                  <div style={{ border: '1px solid #e2e8f0', borderRadius: '8px', overflow: 'hidden' }}>
                    <table className="order-items-table">
                      <thead>
                        <tr>
                          <th>Sản phẩm / Dịch vụ</th>
                          <th>Số lượng</th>
                          <th style={{ textAlign: 'right' }}>Đơn giá</th>
                          <th style={{ textAlign: 'right' }}>Thành tiền</th>
                        </tr>
                      </thead>
                      <tbody>
                        {payment.orderItems.map((item, idx) => (
                          <tr key={idx}>
                            <td>
                              <strong>{item.ProductName || `Sản phẩm #${item.ProductId}`}</strong>
                              <span style={{ fontSize: '11px', color: '#64748b', display: 'block' }}>Loại: {item.ProductType}</span>
                            </td>
                            <td>{item.Quantity}</td>
                            <td style={{ textAlign: 'right' }}>{formatPrice(item.UnitPrice)}</td>
                            <td style={{ textAlign: 'right', fontWeight: 600 }}>{formatPrice(item.UnitPrice * item.Quantity)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </>
          ) : null}
        </div>

        {/* Footer */}
        <div className="order-modal-footer">
          <button className="admin-btn secondary" onClick={() => window.print()}>
            <Printer size={15} /> In biên lai
          </button>

          <div className="order-modal-footer-actions">
            {payment?.PaymentStatus !== 'Success' && payment?.PaymentStatus !== 'Refunded' && (
              <button 
                className="admin-btn"
                style={{ background: '#10b981', color: '#fff' }}
                onClick={() => handleStatusChange('Success')}
                disabled={updating}
              >
                <CheckCircle size={15} /> Xác nhận Đã thu tiền
              </button>
            )}

            {payment?.PaymentStatus === 'Success' && (
              <button 
                className="admin-btn"
                style={{ background: '#f59e0b', color: '#fff' }}
                onClick={handleRefund}
                disabled={updating}
              >
                <RotateCcw size={15} /> Hoàn tiền (Refund)
              </button>
            )}

            <button className="admin-btn secondary" onClick={onClose}>
              Đóng
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPaymentDetailModal;
