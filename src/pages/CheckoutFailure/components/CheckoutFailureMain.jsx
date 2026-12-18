import React, { useState, useEffect } from 'react';
import { 
  XCircle, RefreshCw, FileText, Monitor, User, Home, ArrowRight, 
  Layers, Box, Banknote, CreditCard, Clock, Image as ImageIcon, 
  Users, PlusCircle, AlertTriangle, CheckCircle, HeadphonesIcon, ShoppingBag, Loader2
} from 'lucide-react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import * as orderService from '../../../services/orderService';
import { useAppContext } from '../../../context/AppContext';
import './CheckoutFailureMain.css';

const CheckoutFailureMain = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { addToCart } = useAppContext();

  // Extract orderId from search params or state
  const searchParams = new URLSearchParams(location.search);
  const paramOrderId = searchParams.get('orderId');
  const stateOrderId = location.state?.order?.OrderId || location.state?.order?.id;
  const targetOrderId = paramOrderId || stateOrderId;
  const passedReason = searchParams.get('reason') || location.state?.error;

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(Boolean(targetOrderId));
  const [verifying, setVerifying] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price || 0);
  };

  const formatDate = (isoString) => {
    if (!isoString) return '—';
    const date = new Date(isoString);
    return date.toLocaleDateString('vi-VN') + ' - ' + date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
  };

  useEffect(() => {
    const fetchOrder = async () => {
      if (!targetOrderId) {
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        const data = await orderService.getOrderById(targetOrderId);
        setOrder(data);
      } catch (err) {
        setErrorMsg(err.message || 'Không thể tìm thấy thông tin đơn hàng');
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [targetOrderId]);

  // Handle re-checking order status (in case user already transferred money)
  const handleVerifyStatus = async () => {
    if (!targetOrderId) return;
    setVerifying(true);
    try {
      const res = await orderService.verifyPayment(targetOrderId);
      if (res && res.isPaid) {
        navigate(`/thanh-toan-thanh-cong?orderId=${targetOrderId}`, { replace: true });
      } else {
        alert('Giao dịch vẫn đang ở trạng thái Chờ thanh toán. Bạn có thể tiếp tục thanh toán hoặc kiểm tra lại sau.');
        const updated = await orderService.getOrderById(targetOrderId);
        setOrder(updated);
      }
    } catch (err) {
      alert(err.message || 'Lỗi kiểm tra trạng thái');
    } finally {
      setVerifying(false);
    }
  };

  // Re-order if cancelled: add items back to cart
  const handleReorder = () => {
    if (order && order.items && order.items.length > 0) {
      order.items.forEach(item => {
        addToCart({
          id: item.ProductId,
          productId: item.ProductId,
          name: item.ProductName,
          image: item.ProductImage,
          category: item.ProductCategory,
          price: item.UnitPrice,
          quantity: item.Quantity,
          productType: item.ProductType
        });
      });
      navigate('/gio-hang');
    } else {
      navigate('/gio-hang');
    }
  };

  if (loading) {
    return (
      <div className="cfm-container" style={{ textAlign: 'center', padding: '60px 20px' }}>
        <Loader2 size={36} className="animate-spin" style={{ color: '#EF4444', margin: '0 auto 16px' }} />
        <h3>Đang kiểm tra trạng thái đơn hàng...</h3>
      </div>
    );
  }

  // Determine actual scenario
  const isPaid = order && (order.OrderStatus === 'Paid' || order.OrderStatus === 'Completed');
  const isCancelled = order && order.OrderStatus === 'Cancelled';
  const isPending = order && order.OrderStatus === 'PendingPayment';

  return (
    <div className="cfm-container">
      <div className="cfm-content">
        
        {/* SCENARIO 1: ORDER IS ALREADY PAID! (Do not allow re-payment) */}
        {isPaid && (
          <div className="cfm-top-banner" style={{ borderTop: '4px solid #10B981' }}>
            <div className="cfm-failure-icon" style={{ background: '#ECFDF5', color: '#10B981', boxShadow: '0 0 0 10px rgba(16, 185, 129, 0.1)' }}>
              <CheckCircle size={46} strokeWidth={2.5} />
            </div>
            <h1 style={{ color: '#065F46' }}>Đơn hàng này đã được thanh toán thành công!</h1>
            <p>Hệ thống ghi nhận đơn hàng <strong>#HM{order.OrderId}</strong> đã hoàn tất thanh toán. Quý khách không cần thanh toán lại.</p>
            <div className="cfm-retry-actions">
              <button 
                type="button"
                className="cfm-btn cfm-btn-primary" 
                style={{ background: '#10B981' }}
                onClick={() => navigate(`/thanh-toan-thanh-cong?orderId=${order.OrderId}`)}
              >
                Xem biên nhận thanh toán
              </button>
              <button 
                type="button"
                className="cfm-btn cfm-btn-outline" 
                onClick={() => navigate(`/dashboard/don-mua-dich-vu/${order.OrderId}`)}
              >
                Chi tiết đơn hàng
              </button>
            </div>
          </div>
        )}

        {/* SCENARIO 2: ORDER IS PENDING PAYMENT (Interrupted or waiting for transfer) */}
        {(!order || isPending) && !isPaid && !isCancelled && (
          <div className="cfm-top-banner" style={{ borderTop: '4px solid #F59E0B' }}>
            <div className="cfm-failure-icon" style={{ background: '#FFFBEB', color: '#D97706', boxShadow: '0 0 0 10px rgba(217, 119, 6, 0.1)' }}>
              <AlertTriangle size={46} strokeWidth={2.5} />
            </div>
            <h1 style={{ color: '#92400E' }}>Giao dịch thanh toán chưa hoàn tất</h1>
            <p>
              {passedReason || 'Phiên thanh toán đã bị gián đoạn hoặc chưa nhận được phản hồi xác nhận từ ngân hàng.'}
            </p>
            
            <div className="cfm-error-msg" style={{ background: '#FFFBEB', borderColor: '#FDE68A', color: '#B45309' }}>
              <span>
                <strong>Lưu ý an toàn:</strong> Nếu tài khoản ngân hàng của bạn đã bị trừ tiền, vui lòng bấm <strong>Kiểm tra lại giao dịch</strong> hoặc liên hệ CSKH. Đừng thực hiện thanh toán trùng lặp.
              </span>
            </div>

            <div className="cfm-retry-actions">
              {order ? (
                <>
                  <button 
                    type="button"
                    className="cfm-btn cfm-btn-primary" 
                    onClick={() => navigate(`/thanh-toan-thanh-cong?orderId=${order.OrderId}`)}
                  >
                    <RefreshCw size={16} /> Tiếp tục thanh toán đơn này
                  </button>
                  <button 
                    type="button"
                    className="cfm-btn cfm-btn-outline" 
                    onClick={handleVerifyStatus}
                    disabled={verifying}
                  >
                    <Clock size={16} /> {verifying ? 'Đang kiểm tra...' : 'Kiểm tra trạng thái'}
                  </button>
                </>
              ) : (
                <button 
                  type="button"
                  className="cfm-btn cfm-btn-primary" 
                  onClick={() => navigate('/thanh-toan')}
                >
                  <RefreshCw size={16} /> Quay lại trang thanh toán
                </button>
              )}
              <button 
                type="button"
                className="cfm-btn cfm-btn-outline" 
                onClick={() => navigate('/gio-hang')}
              >
                <ShoppingBag size={16} /> Xem giỏ hàng
              </button>
            </div>
          </div>
        )}

        {/* SCENARIO 3: ORDER CANCELLED */}
        {isCancelled && (
          <div className="cfm-top-banner">
            <div className="cfm-failure-icon">
              <XCircle size={46} strokeWidth={2.5} />
            </div>
            <h1>Đơn hàng đã bị hủy</h1>
            <p>Đơn hàng <strong>#HM{order.OrderId}</strong> đã bị hủy theo yêu cầu hoặc do hết thời gian chờ thanh toán.</p>
            
            {order.history && order.history.length > 0 && (
              <div className="cfm-error-msg">
                <span>{order.history[order.history.length - 1]?.Notes || 'Đơn hàng đã được đánh dấu hủy.'}</span>
              </div>
            )}

            <div className="cfm-retry-actions">
              <button 
                type="button"
                className="cfm-btn cfm-btn-primary" 
                onClick={handleReorder}
              >
                <RefreshCw size={16} /> Đặt lại đơn hàng này
              </button>
              <button 
                type="button"
                className="cfm-btn cfm-btn-outline" 
                onClick={() => navigate('/dashboard/don-mua-dich-vu')}
              >
                Quản lý đơn hàng
              </button>
            </div>
          </div>
        )}

        {/* CHI TIẾT ĐƠN HÀNG THỰC TẾ (If order exists) */}
        {order && (
          <div className="cfm-block">
            <h3 className="cfm-block-title">Chi tiết đơn hàng liên quan</h3>
            <div className="cfm-card cfm-order-card">
              <div className="cfm-order-img-wrap">
                <img 
                  src={order.items?.[0]?.ProductImage || "/images/thiet-ke/design-1.jpg"} 
                  alt="Order" 
                  onError={(e) => { e.target.src = '/images/thiet-ke/design-1.jpg'; }}
                />
              </div>
              <div className="cfm-order-info">
                <div className="cfm-info-row">
                  <div className="cfm-info-label">
                    <FileText size={16} /> Tên đơn hàng
                  </div>
                  <div className="cfm-info-value fw-600">
                    {order.items && order.items.length > 1 
                      ? `${order.items[0].ProductName} (+${order.items.length - 1} mục khác)`
                      : (order.items?.[0]?.ProductName || `Đơn hàng #${order.OrderId}`)}
                  </div>
                </div>
                
                <div className="cfm-info-row">
                  <div className="cfm-info-label">
                    <Layers size={16} /> Phân loại
                  </div>
                  <div className="cfm-info-value fw-600">
                    {order.items?.[0]?.ProductCategory || 'Thiết kế kiến trúc'}
                  </div>
                </div>

                <div className="cfm-info-row align-start">
                  <div className="cfm-info-label mt-2">
                    <Box size={16} /> Danh sách sản phẩm
                  </div>
                  <div className="cfm-info-value">
                    <ul className="cfm-product-list">
                      {order.items && order.items.length > 0 ? (
                        order.items.map((item, idx) => (
                          <li key={idx} style={{ display: 'flex', justifyContent: 'space-between', gap: '16px' }}>
                            <span>{item.ProductName} (x{item.Quantity})</span>
                            <strong>{formatPrice(item.UnitPrice * item.Quantity)}</strong>
                          </li>
                        ))
                      ) : (
                        <li>Bản vẽ thiết kế kiến trúc tiêu chuẩn</li>
                      )}
                    </ul>
                  </div>
                </div>

                <div className="cfm-info-row">
                  <div className="cfm-info-label">
                    <Banknote size={16} /> Tổng số tiền
                  </div>
                  <div className="cfm-info-value cfm-price">{formatPrice(order.TotalAmount)}</div>
                </div>

                <div className="cfm-info-row">
                  <div className="cfm-info-label">
                    <CreditCard size={16} /> Phương thức thanh toán
                  </div>
                  <div className="cfm-info-value">
                    {order.PaymentMethod === 'bank_transfer' ? 'Chuyển khoản VietQR' : order.PaymentMethod}
                  </div>
                </div>

                <div className="cfm-info-row">
                  <div className="cfm-info-label">
                    <Clock size={16} /> Thời điểm khởi tạo
                  </div>
                  <div className="cfm-info-value">{formatDate(order.CreatedAt)}</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SUPPORT BANNER */}
        <div style={{
          background: '#fff',
          borderRadius: '12px',
          border: '1px solid #E2E8F0',
          padding: '20px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '16px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: '#EFF6FF', color: '#2563EB', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <HeadphonesIcon size={24} />
            </div>
            <div>
              <h4 style={{ margin: '0 0 4px', fontSize: '15px', color: '#0F172A' }}>Cần hỗ trợ đối soát thanh toán?</h4>
              <span style={{ fontSize: '13px', color: '#64748B' }}>Tổng đài hỗ trợ HomeMatch trực 24/7: <strong>1900 8888</strong> hoặc nhắn tin trực tiếp với KTS.</span>
            </div>
          </div>
          <button 
            type="button"
            className="cfm-btn cfm-btn-outline" 
            onClick={() => navigate('/dashboard/tro-giup')}
          >
            Trung tâm hỗ trợ <ArrowRight size={14} />
          </button>
        </div>

      </div>
    </div>
  );
};

export default CheckoutFailureMain;
