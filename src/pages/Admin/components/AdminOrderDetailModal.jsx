import React, { useState, useEffect } from 'react';
import { 
  X, User, MapPin, CreditCard, Clock, Calendar, CheckCircle, 
  AlertCircle, XCircle, Printer, Send, Package, ExternalLink
} from 'lucide-react';
import * as orderService from '../../../services/orderService';
import '../AdminOrders.css';

const AdminOrderDetailModal = ({ orderId, onClose, onStatusUpdated }) => {
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [noteText, setNoteText] = useState('');
  const [submittingNote, setSubmittingNote] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  const fetchOrderDetail = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await orderService.getOrderByIdAdmin(orderId);
      setOrder(data);
    } catch (err) {
      setError(err.message || 'Không thể tải chi tiết đơn hàng');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (orderId) {
      fetchOrderDetail();
    }
  }, [orderId]);

  const handleStatusChange = async (newStatus) => {
    if (!window.confirm(`Xác nhận chuyển trạng thái đơn hàng sang: ${newStatus}?`)) return;
    setUpdatingStatus(true);
    try {
      await orderService.changeOrderStatusAdmin(orderId, newStatus);
      await fetchOrderDetail();
      if (onStatusUpdated) onStatusUpdated();
    } catch (err) {
      alert(err.message || 'Lỗi cập nhật trạng thái');
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!noteText.trim()) return;
    setSubmittingNote(true);
    try {
      await orderService.addOrderNote(orderId, noteText.trim());
      setNoteText('');
      await fetchOrderDetail();
    } catch (err) {
      alert(err.message || 'Lỗi thêm ghi chú');
    } finally {
      setSubmittingNote(false);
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
        return <span className="badge-order completed"><CheckCircle size={13} /> Hoàn thành</span>;
      case 'Paid':
        return <span className="badge-order paid"><CheckCircle size={13} /> Đã thanh toán</span>;
      case 'PendingPayment':
        return <span className="badge-order pending"><Clock size={13} /> Chờ thanh toán</span>;
      case 'Cancelled':
        return <span className="badge-order cancelled"><XCircle size={13} /> Đã hủy</span>;
      default:
        return <span className="badge-order pending">{status}</span>;
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="order-modal-overlay" onClick={onClose}>
      <div className="order-modal-container" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="order-modal-header">
          <div className="order-modal-title">
            <Package size={22} className="text-blue-600" />
            <div>
              <h2>Đơn hàng #{orderId}</h2>
              {order && <span style={{ fontSize: '12px', color: '#64748b' }}>Ngày đặt: {formatDate(order.CreatedAt)}</span>}
            </div>
            {order && getStatusBadge(order.OrderStatus)}
          </div>
          <button className="order-modal-close-btn" onClick={onClose} title="Đóng">
            <X size={18} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="order-modal-body">
          {loading ? (
            <div style={{ textAlign: 'center', padding: '40px 0', color: '#64748b' }}>
              <Clock className="animate-spin inline-block mb-2" size={24} />
              <p>Đang tải thông tin chi tiết đơn hàng...</p>
            </div>
          ) : error ? (
            <div style={{ textAlign: 'center', padding: '40px 0', color: '#ef4444' }}>
              <AlertCircle size={32} className="inline-block mb-2" />
              <p>{error}</p>
            </div>
          ) : order ? (
            <>
              {/* Info Cards Grid */}
              <div className="order-info-grid">
                {/* Customer Box */}
                <div className="order-info-box">
                  <div className="order-info-box-title">
                    <User size={15} /> Thông tin khách hàng
                  </div>
                  <div className="order-info-box-content">
                    <div><strong>Họ tên:</strong> {order.CustomerName || 'Chưa cập nhật'}</div>
                    <div><strong>Email:</strong> {order.Email || '—'}</div>
                    <div><strong>Số điện thoại:</strong> {order.CustomerPhone || '—'}</div>
                    <div><strong>Mã người dùng:</strong> #{order.UserId}</div>
                  </div>
                </div>

                {/* Shipping & Delivery Box */}
                <div className="order-info-box">
                  <div className="order-info-box-title">
                    <MapPin size={15} /> Địa chỉ giao nhận / Hồ sơ
                  </div>
                  <div className="order-info-box-content">
                    <div><strong>Địa chỉ:</strong> {order.ShippingAddress || 'Bản vẽ điện tử tải về qua tài khoản'}</div>
                    <div><strong>Ghi chú:</strong> Hồ sơ bản vẽ kiến trúc CAD/PDF</div>
                  </div>
                </div>

                {/* Payment Box */}
                <div className="order-info-box">
                  <div className="order-info-box-title">
                    <CreditCard size={15} /> Thông tin thanh toán
                  </div>
                  <div className="order-info-box-content">
                    <div><strong>Phương thức:</strong> {order.PaymentMethod || 'Chuyển khoản'}</div>
                    <div><strong>Trạng thái GD:</strong> {order.payment?.PaymentStatus ? (
                      <span className={`badge-order ${order.payment.PaymentStatus === 'Success' ? 'paid' : 'pending'}`}>
                        {order.payment.PaymentStatus === 'Success' ? 'Thành công' : order.payment.PaymentStatus}
                      </span>
                    ) : 'Chưa có dữ liệu'}</div>
                    <div><strong>Mã giao dịch:</strong> {order.payment?.TransactionId || '—'}</div>
                    <div><strong>Thời gian TT:</strong> {formatDate(order.payment?.PaymentDate)}</div>
                  </div>
                </div>
              </div>

              {/* Items Table */}
              <div>
                <h3 style={{ fontSize: '15px', fontWeight: 600, color: '#0f172a', marginBottom: '12px' }}>
                  Danh sách sản phẩm ({order.items?.length || 0})
                </h3>
                <div style={{ border: '1px solid #e2e8f0', borderRadius: '10px', overflow: 'hidden' }}>
                  <table className="order-items-table">
                    <thead>
                      <tr>
                        <th>Sản phẩm</th>
                        <th>Loại</th>
                        <th style={{ textAlign: 'center' }}>Số lượng</th>
                        <th style={{ textAlign: 'right' }}>Đơn giá</th>
                        <th style={{ textAlign: 'right' }}>Thành tiền</th>
                      </tr>
                    </thead>
                    <tbody>
                      {order.items && order.items.length > 0 ? (
                        order.items.map((item, idx) => (
                          <tr key={idx}>
                            <td>
                              <div className="order-item-product">
                                {item.ProductImage ? (
                                  <img 
                                    src={item.ProductImage} 
                                    alt={item.ProductName || 'Bản vẽ'} 
                                    className="order-item-img"
                                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=100'; }}
                                  />
                                ) : (
                                  <div className="order-item-img" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <Package size={20} color="#94a3b8" />
                                  </div>
                                )}
                                <div className="order-item-details">
                                  <span className="order-item-title">{item.ProductName || `Thiết kế #${item.ProductId}`}</span>
                                  {item.ProductStyle && <span className="order-item-sub">Phong cách: {item.ProductStyle}</span>}
                                  <span className="order-item-sub">ID: #{item.ProductId}</span>
                                </div>
                              </div>
                            </td>
                            <td>
                              <span style={{ fontSize: '12px', background: '#f1f5f9', padding: '2px 8px', borderRadius: '4px' }}>
                                {item.ProductType === 'Design' ? 'Bản vẽ thiết kế' : item.ProductType}
                              </span>
                            </td>
                            <td style={{ textAlign: 'center' }}>{item.Quantity}</td>
                            <td style={{ textAlign: 'right' }}>{formatPrice(item.UnitPrice)}</td>
                            <td style={{ textAlign: 'right', fontWeight: 600, color: '#0f172a' }}>
                              {formatPrice(item.UnitPrice * item.Quantity)}
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="5" style={{ textAlign: 'center', padding: '16px', color: '#64748b' }}>
                            Không có sản phẩm nào trong đơn hàng
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Order Summary Total */}
              <div className="order-summary-box">
                <div className="order-summary-row">
                  <span>Tạm tính:</span>
                  <span>{formatPrice(order.TotalAmount)}</span>
                </div>
                <div className="order-summary-row">
                  <span>Phí dịch vụ / Thuế:</span>
                  <span>0 ₫</span>
                </div>
                <div className="order-summary-row total">
                  <span>Tổng thanh toán:</span>
                  <span style={{ color: '#2563eb' }}>{formatPrice(order.TotalAmount)}</span>
                </div>
              </div>

              {/* Status History & Notes */}
              <div>
                <h3 style={{ fontSize: '15px', fontWeight: 600, color: '#0f172a', marginBottom: '12px' }}>
                  Lịch sử trạng thái & Ghi chú
                </h3>
                {order.history && order.history.length > 0 ? (
                  <div className="timeline-container">
                    {order.history.map((hist, idx) => (
                      <div key={idx} className="timeline-item">
                        <div className="timeline-header">
                          <span style={{ fontWeight: 600, color: '#0f172a' }}>Trạng thái: {hist.Status}</span>
                          <span>•</span>
                          <span>{formatDate(hist.CreatedAt)}</span>
                        </div>
                        {hist.Notes && <div className="timeline-notes">{hist.Notes}</div>}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p style={{ fontSize: '13px', color: '#94a3b8', fontStyle: 'italic', marginBottom: '12px' }}>
                    Chưa có lịch sử trạng thái được ghi lại.
                  </p>
                )}

                {/* Add Note Form */}
                <form onSubmit={handleAddNote} className="add-note-box">
                  <input 
                    type="text" 
                    placeholder="Nhập ghi chú hoặc cập nhật tiến độ đơn hàng..." 
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    className="add-note-input"
                    disabled={submittingNote}
                  />
                  <button 
                    type="submit" 
                    className="admin-btn primary"
                    disabled={submittingNote || !noteText.trim()}
                    style={{ whiteSpace: 'nowrap' }}
                  >
                    <Send size={14} /> {submittingNote ? 'Đang lưu...' : 'Thêm ghi chú'}
                  </button>
                </form>
              </div>
            </>
          ) : null}
        </div>

        {/* Modal Footer */}
        <div className="order-modal-footer">
          <button className="admin-btn secondary" onClick={handlePrint}>
            <Printer size={15} /> In phiếu đơn hàng
          </button>

          <div className="order-modal-footer-actions">
            {order?.OrderStatus === 'PendingPayment' && (
              <button 
                className="admin-btn" 
                style={{ background: '#10b981', color: '#fff' }}
                onClick={() => handleStatusChange('Paid')}
                disabled={updatingStatus}
              >
                <CheckCircle size={15} /> Xác nhận Đã thanh toán
              </button>
            )}

            {order?.OrderStatus === 'Paid' && (
              <button 
                className="admin-btn primary"
                onClick={() => handleStatusChange('Completed')}
                disabled={updatingStatus}
              >
                <CheckCircle size={15} /> Đánh dấu Hoàn thành
              </button>
            )}

            {order && order.OrderStatus !== 'Cancelled' && order.OrderStatus !== 'Completed' && (
              <button 
                className="admin-btn" 
                style={{ background: '#ef4444', color: '#fff' }}
                onClick={() => handleStatusChange('Cancelled')}
                disabled={updatingStatus}
              >
                <XCircle size={15} /> Hủy đơn hàng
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

export default AdminOrderDetailModal;
