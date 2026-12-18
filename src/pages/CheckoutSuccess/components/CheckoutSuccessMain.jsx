import React, { useState, useEffect } from 'react';
import { 
  Check, Copy, FileText, Download, Monitor, User, Home, ArrowRight, 
  Gift, Layers, Box, Banknote, CreditCard, Clock, Image as ImageIcon, 
  Users, PlusCircle, RefreshCw, AlertCircle, Building2, CheckCircle2, ShieldCheck, QrCode, Loader2
} from 'lucide-react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import * as orderService from '../../../services/orderService';
import './CheckoutSuccessMain.css';

const CheckoutSuccessMain = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // 1. Strictly extract OrderId from URL search param or location state
  const searchParams = new URLSearchParams(location.search);
  const paramOrderId = searchParams.get('orderId');
  const stateOrderId = location.state?.order?.OrderId || location.state?.order?.id;
  const targetOrderId = paramOrderId || stateOrderId;

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [verifying, setVerifying] = useState(false);
  const [error, setError] = useState(null);
  const [toast, setToast] = useState(null);
  const [showReceiptModal, setShowReceiptModal] = useState(false);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price || 0);
  };

  const formatDate = (isoString) => {
    if (!isoString) return '—';
    const date = new Date(isoString);
    return date.toLocaleDateString('vi-VN') + ' - ' + date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
  };

  const handleCopy = (text, label = 'mã') => {
    navigator.clipboard.writeText(text);
    showToast(`Đã sao chép ${label}!`);
  };

  // Fetch verified order from Backend SQL Server
  const fetchOrderData = async (silent = false) => {
    if (!targetOrderId) {
      setLoading(false);
      setError('Không tìm thấy mã đơn hàng cần xác thực. Vui lòng kiểm tra lại đường dẫn.');
      return;
    }

    if (!silent) setLoading(true);
    try {
      const orderData = await orderService.getOrderById(targetOrderId);
      setOrder(orderData);
      setError(null);
    } catch (err) {
      setError(err.message || 'Lỗi khi tải thông tin đơn hàng từ hệ thống');
    } finally {
      if (!silent) setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrderData();
  }, [targetOrderId]);

  // Handle re-verification of payment status
  const handleVerifyPayment = async () => {
    if (!targetOrderId) return;
    setVerifying(true);
    try {
      const res = await orderService.verifyPayment(targetOrderId);
      if (res && res.isPaid) {
        showToast('Xác nhận thành công! Đơn hàng đã được thanh toán.', 'success');
        // Refresh full order
        await fetchOrderData(true);
      } else {
        showToast('Giao dịch vẫn đang chờ xử lý từ ngân hàng. Vui lòng đợi trong giây lát.', 'info');
        await fetchOrderData(true);
      }
    } catch (err) {
      showToast(err.message || 'Không thể kiểm tra giao dịch vào lúc này', 'error');
    } finally {
      setVerifying(false);
    }
  };

  // Test sandbox pay simulation for dev/testing
  const handleSandboxSimulatePay = async () => {
    if (!order) return;
    setVerifying(true);
    try {
      const updated = await orderService.payOrder(order.OrderId);
      setOrder(updated);
      showToast('Đã xác nhận thanh toán thử nghiệm thành công!', 'success');
    } catch (err) {
      showToast(err.message || 'Lỗi thanh toán thử nghiệm', 'error');
    } finally {
      setVerifying(false);
    }
  };

  if (loading) {
    return (
      <div className="csm-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <Loader2 size={36} className="animate-spin" style={{ color: '#EA580C', margin: '0 auto 16px' }} />
          <h3 style={{ fontSize: '18px', color: '#1E293B', margin: '0 0 8px' }}>Đang xác thực thông tin đơn hàng...</h3>
          <p style={{ fontSize: '14px', color: '#64748B', margin: 0 }}>Vui lòng đợi trong giây lát để hệ thống truy vấn cơ sở dữ liệu.</p>
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="csm-container">
        <div className="csm-content">
          <div className="csm-top-banner" style={{ borderTop: '4px solid #EF4444' }}>
            <div className="csm-failure-icon" style={{ background: '#FEE2E2', color: '#DC2626', width: 64, height: 64, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
              <AlertCircle size={36} />
            </div>
            <h1 style={{ color: '#991B1B' }}>Không thể xác thực đơn hàng</h1>
            <p style={{ maxWidth: 500, margin: '0 auto 24px' }}>
              {error || 'Đơn hàng không tồn tại hoặc bạn không có quyền truy cập vào thông tin này.'}
            </p>
            <div style={{ display: 'flex', gap: 12 }}>
              <button className="csm-btn-primary" onClick={() => navigate('/dashboard/don-mua-dich-vu')}>
                Quản lý đơn hàng
              </button>
              <button className="csm-btn-outline" onClick={() => navigate('/')}>
                Về trang chủ
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Determine actual verified status from Backend
  const isPaid = order.OrderStatus === 'Paid' || order.OrderStatus === 'Completed' || (order.payment && order.payment.PaymentStatus === 'Success');
  const isPending = order.OrderStatus === 'PendingPayment';
  const isCancelled = order.OrderStatus === 'Cancelled';

  const paymentInstructions = order.paymentInstructions || {
    bankName: 'Techcombank',
    bankAccount: '19031234567890',
    accountHolder: 'CÔNG TY CỔ PHẦN HOMEMATCH',
    transferContent: `HM${order.OrderId}`,
    amount: order.TotalAmount,
    qrCodeUrl: `https://img.vietqr.io/image/TCB-19031234567890-compact2.png?amount=${order.TotalAmount}&addInfo=HM${order.OrderId}&accountName=CONG%20TY%20CP%20HOMEMATCH`
  };

  return (
    <div className="csm-container" style={{ position: 'relative' }}>
      {toast && (
        <div style={{ 
          position: 'fixed', 
          top: '80px', 
          right: '20px', 
          background: toast.type === 'error' ? '#EF4444' : toast.type === 'info' ? '#3B82F6' : '#10B981', 
          color: 'white', 
          padding: '12px 24px', 
          borderRadius: '8px', 
          boxShadow: '0 4px 12px rgba(0,0,0,0.15)', 
          zIndex: 9999, 
          display: 'flex', 
          alignItems: 'center', 
          gap: '8px', 
          fontWeight: '500' 
        }}>
          {toast.type === 'error' ? <AlertCircle size={18} /> : <Check size={18} />} 
          {toast.message}
        </div>
      )}

      <div className="csm-content">
        
        {/* BANNER 1: VERIFIED PAYMENT SUCCESS */}
        {isPaid && (
          <div className="csm-top-banner">
            <div className="csm-success-icon-wrap">
              <div className="csm-confetti-dot dot-1"></div>
              <div className="csm-confetti-dot dot-2"></div>
              <div className="csm-confetti-dot dot-3"></div>
              <div className="csm-confetti-dot dot-4"></div>
              <div className="csm-confetti-dot dot-5"></div>
              <div className="csm-success-icon">
                <Check size={40} strokeWidth={3} />
              </div>
            </div>
            <h1>Thanh toán thành công!</h1>
            <p>Giao dịch của bạn đã được hệ thống xác nhận và lưu trữ an toàn trong SQL Server.</p>
            <div className="csm-order-id">
              <span>Mã đơn hàng: <strong>#HM{order.OrderId}</strong></span>
              <button 
                type="button" 
                className="csm-copy-btn" 
                onClick={(e) => { e.preventDefault(); handleCopy(`HM${order.OrderId}`, 'mã đơn'); }}
                title="Sao chép mã đơn hàng"
              >
                <Copy size={16} />
              </button>
            </div>
          </div>
        )}

        {/* BANNER 2: PENDING PAYMENT VERIFICATION */}
        {isPending && (
          <div className="csm-top-banner" style={{ background: '#FFFBEB', border: '1px solid #FDE68A' }}>
            <div className="csm-success-icon-wrap">
              <div className="csm-success-icon" style={{ background: '#D97706', boxShadow: '0 12px 24px -8px rgba(217, 119, 6, 0.4)' }}>
                <Clock size={38} strokeWidth={2.5} />
              </div>
            </div>
            <h1 style={{ color: '#92400E' }}>Đơn hàng đã khởi tạo — Chờ xác nhận thanh toán</h1>
            <p style={{ color: '#78350F', maxWidth: '620px' }}>
              Hệ thống đã tạo đơn hàng <strong>#HM{order.OrderId}</strong>. Quý khách vui lòng chuyển khoản theo mã VietQR hoặc thông tin tài khoản bên dưới để hoàn tất giao dịch.
            </p>
            
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
              <div className="csm-order-id" style={{ background: '#FEF3C7', border: '1px solid #FCD34D' }}>
                <span>Mã đơn hàng: <strong>#HM{order.OrderId}</strong></span>
                <button 
                  type="button" 
                  className="csm-copy-btn" 
                  onClick={() => handleCopy(`HM${order.OrderId}`, 'mã đơn')}
                  title="Sao chép mã đơn"
                >
                  <Copy size={16} />
                </button>
              </div>

              <button 
                type="button"
                className="csm-btn-refresh"
                onClick={handleVerifyPayment}
                disabled={verifying}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: '#D97706',
                  color: '#fff',
                  border: 'none',
                  padding: '10px 18px',
                  borderRadius: '8px',
                  fontSize: '13px',
                  fontWeight: '700',
                  cursor: verifying ? 'not-allowed' : 'pointer'
                }}
              >
                <RefreshCw size={15} className={verifying ? 'animate-spin' : ''} />
                {verifying ? 'Đang đối soát...' : 'Kiểm tra trạng thái'}
              </button>
            </div>
          </div>
        )}

        {/* BANNER 3: CANCELLED */}
        {isCancelled && (
          <div className="csm-top-banner" style={{ background: '#FEF2F2', border: '1px solid #FECACA' }}>
            <div className="csm-success-icon-wrap">
              <div className="csm-success-icon" style={{ background: '#DC2626', boxShadow: '0 12px 24px -8px rgba(220, 38, 38, 0.4)' }}>
                <AlertCircle size={38} strokeWidth={2.5} />
              </div>
            </div>
            <h1 style={{ color: '#991B1B' }}>Đơn hàng đã bị hủy</h1>
            <p style={{ color: '#7F1D1D' }}>
              Đơn hàng <strong>#HM{order.OrderId}</strong> đang ở trạng thái đã hủy.
            </p>
            <div style={{ display: 'flex', gap: 12 }}>
              <button className="csm-btn-primary" onClick={() => navigate('/gio-hang')}>
                Quay lại giỏ hàng
              </button>
              <button className="csm-btn-outline" onClick={() => navigate('/dashboard/don-mua-dich-vu')}>
                Quản lý đơn hàng
              </button>
            </div>
          </div>
        )}

        {/* VIETQR PAYMENT INSTRUCTIONS BOX (Show when Pending) */}
        {isPending && (
          <div className="csm-block">
            <h3 className="csm-block-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Building2 size={18} color="#EA580C" /> 
              Hướng dẫn chuyển khoản qua VietQR Napas 24/7
            </h3>
            <div className="csm-card" style={{ padding: '24px', background: '#FFF' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '28px', alignItems: 'center' }}>
                
                {/* Dynamic VietQR code */}
                <div style={{ textAlign: 'center', background: '#F8FAFC', padding: '16px', borderRadius: '12px', border: '1px solid #E2E8F0' }}>
                  <img 
                    src={paymentInstructions.qrCodeUrl} 
                    alt="VietQR Code" 
                    style={{ width: '180px', height: '180px', objectFit: 'contain', display: 'block', margin: '0 auto' }}
                  />
                  <span style={{ fontSize: '11px', color: '#64748B', display: 'block', marginTop: '8px', fontWeight: '600' }}>
                    Quét bằng mọi App Ngân hàng
                  </span>
                </div>

                {/* Account breakdown */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 12px', background: '#F8FAFC', borderRadius: '8px' }}>
                    <span style={{ color: '#64748B', fontSize: '13px' }}>Ngân hàng:</span>
                    <strong style={{ color: '#0F172A', fontSize: '14px' }}>{paymentInstructions.bankName}</strong>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', background: '#F8FAFC', borderRadius: '8px' }}>
                    <span style={{ color: '#64748B', fontSize: '13px' }}>Số tài khoản:</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <strong style={{ color: '#0F172A', fontSize: '15px', fontFamily: 'monospace' }}>{paymentInstructions.bankAccount}</strong>
                      <button 
                        type="button" 
                        onClick={() => handleCopy(paymentInstructions.bankAccount, 'số tài khoản')}
                        style={{ background: '#fff', border: '1px solid #CBD5E1', padding: '2px 6px', borderRadius: '4px', cursor: 'pointer' }}
                        title="Sao chép số TK"
                      >
                        <Copy size={12} />
                      </button>
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 12px', background: '#F8FAFC', borderRadius: '8px' }}>
                    <span style={{ color: '#64748B', fontSize: '13px' }}>Chủ tài khoản:</span>
                    <strong style={{ color: '#0F172A', fontSize: '13px' }}>{paymentInstructions.accountHolder}</strong>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', background: '#FFF7ED', border: '1px solid #FED7AA', borderRadius: '8px' }}>
                    <span style={{ color: '#9A3412', fontSize: '13px', fontWeight: '600' }}>Số tiền cần thanh toán:</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <strong style={{ color: '#EA580C', fontSize: '16px' }}>{formatPrice(paymentInstructions.amount)}</strong>
                      <button 
                        type="button" 
                        onClick={() => handleCopy(paymentInstructions.amount.toString(), 'số tiền')}
                        style={{ background: '#fff', border: '1px solid #FED7AA', padding: '2px 6px', borderRadius: '4px', cursor: 'pointer' }}
                        title="Sao chép số tiền"
                      >
                        <Copy size={12} />
                      </button>
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', background: '#EFF6FF', border: '1px solid #BFDBFE', borderRadius: '8px' }}>
                    <span style={{ color: '#1E40AF', fontSize: '13px', fontWeight: '600' }}>Nội dung chuyển khoản:</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <strong style={{ color: '#2563EB', fontSize: '16px', fontFamily: 'monospace' }}>{paymentInstructions.transferContent}</strong>
                      <button 
                        type="button" 
                        onClick={() => handleCopy(paymentInstructions.transferContent, 'nội dung chuyển khoản')}
                        style={{ background: '#fff', border: '1px solid #BFDBFE', padding: '2px 6px', borderRadius: '4px', cursor: 'pointer' }}
                        title="Sao chép nội dung"
                      >
                        <Copy size={12} />
                      </button>
                    </div>
                  </div>

                  {/* Sandbox test button */}
                  <div style={{ marginTop: '6px', display: 'flex', gap: '10px' }}>
                    <button 
                      type="button"
                      onClick={handleSandboxSimulatePay}
                      disabled={verifying}
                      style={{
                        padding: '8px 14px',
                        background: '#1E293B',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '6px',
                        fontSize: '12px',
                        fontWeight: '600',
                        cursor: verifying ? 'not-allowed' : 'pointer'
                      }}
                      title="Mô phỏng thanh toán thành công trong môi trường kiểm thử"
                    >
                      {verifying ? 'Đang xử lý...' : '✓ Xác nhận chuyển khoản (Mô phỏng Sandbox)'}
                    </button>
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

        {/* ORDER DETAILS CARD (All Real Data from DB) */}
        <div className="csm-block">
          <h3 className="csm-block-title">Chi tiết đơn hàng đã xác thực</h3>
          <div className="csm-card csm-order-card">
            <div className="csm-order-img-wrap">
              <img 
                src={order?.items?.[0]?.ProductImage || "/images/thiet-ke/design-1.jpg"} 
                alt="Product"
                onError={(e) => { e.target.src = '/images/thiet-ke/design-1.jpg'; }}
              />
            </div>
            <div className="csm-order-info">
              <div className="csm-info-row">
                <div className="csm-info-label">
                  <FileText size={16} /> Tên đơn hàng
                </div>
                <div className="csm-info-value fw-600">
                  {order.items && order.items.length > 1 
                    ? `${order.items[0].ProductName} (+${order.items.length - 1} mục khác)`
                    : (order.items?.[0]?.ProductName || `Đơn hàng #${order.OrderId}`)}
                </div>
              </div>
              
              <div className="csm-info-row">
                <div className="csm-info-label">
                  <Layers size={16} /> Phân loại
                </div>
                <div className="csm-info-value fw-600">
                  {order.items?.[0]?.ProductCategory || 'Thiết kế kiến trúc'}
                </div>
              </div>

              <div className="csm-info-row align-start">
                <div className="csm-info-label mt-2">
                  <Box size={16} /> Danh sách sản phẩm
                </div>
                <div className="csm-info-value">
                  <ul className="csm-product-list">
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

              <div className="csm-info-row">
                <div className="csm-info-label">
                  <User size={16} /> KTS phụ trách
                </div>
                <div className="csm-info-value csm-architect">
                  <img src={order.items?.[0]?.ArchitectAvatar || "/images/avatar/architect-nam.png"} alt="KTS" />
                  <span>{order.items?.[0]?.ArchitectName || 'KTS. Nguyễn Hoàng Nam'}</span>
                </div>
              </div>

              <div className="csm-info-row">
                <div className="csm-info-label">
                  <Banknote size={16} /> Tổng thanh toán
                </div>
                <div className="csm-info-value csm-price">{formatPrice(order.TotalAmount)}</div>
              </div>

              <div className="csm-info-row">
                <div className="csm-info-label">
                  <CreditCard size={16} /> Phương thức thanh toán
                </div>
                <div className="csm-info-value">
                  {order.PaymentMethod === 'bank_transfer' ? 'Chuyển khoản VietQR (Techcombank)' : 
                   order.PaymentMethod === 'sandbox_card' ? 'Thẻ tín dụng / Ghi nợ (Sandbox)' : order.PaymentMethod}
                </div>
              </div>

              <div className="csm-info-row">
                <div className="csm-info-label">
                  <Clock size={16} /> Thời gian giao dịch
                </div>
                <div className="csm-info-value">
                  {formatDate(order.payment?.PaymentDate || order.CreatedAt)}
                </div>
              </div>

              <div className="csm-info-row">
                <div className="csm-info-label">
                  <ShieldCheck size={16} /> Trạng thái đơn hàng
                </div>
                <div className="csm-info-value">
                  <span style={{ 
                    padding: '4px 10px', 
                    borderRadius: '20px', 
                    fontSize: '12px', 
                    fontWeight: '700',
                    background: isPaid ? '#ECFDF5' : isPending ? '#FFFBEB' : '#FEF2F2',
                    color: isPaid ? '#059669' : isPending ? '#D97706' : '#DC2626'
                  }}>
                    {isPaid ? '● Đã thanh toán thành công' : isPending ? '● Chờ thanh toán' : '● Đã hủy'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ORDER PROGRESS TIMELINE */}
        <div className="csm-block">
          <h3 className="csm-block-title">Tiến trình triển khai</h3>
          <div className="csm-card csm-progress-card">
            <div className="csm-progress-track">
              
              <div className={`csm-progress-step ${isPaid ? 'completed' : 'active'}`}>
                <div className="csm-step-icon">
                  {isPaid ? <Check size={16} strokeWidth={3} /> : '1'}
                </div>
                <div className="csm-step-text">
                  <div className="csm-step-title">{isPaid ? 'Đã thanh toán' : 'Chờ thanh toán'}</div>
                  <div className="csm-step-desc">{new Date(order.CreatedAt).toLocaleDateString('vi-VN')}</div>
                </div>
              </div>

              <div className={`csm-progress-line ${isPaid ? 'active' : ''}`}></div>

              <div className={`csm-progress-step ${order.OrderStatus === 'Completed' ? 'completed' : isPaid ? 'active' : ''}`}>
                <div className="csm-step-icon">2</div>
                <div className="csm-step-text">
                  <div className="csm-step-title">KTS tiếp nhận</div>
                  <div className="csm-step-desc">{isPaid ? 'Đang thực hiện' : 'Chờ duyệt'}</div>
                </div>
              </div>

              <div className="csm-progress-line"></div>

              <div className="csm-progress-step">
                <div className="csm-step-icon">3</div>
                <div className="csm-step-text">
                  <div className="csm-step-title">Hồ sơ kỹ thuật</div>
                  <div className="csm-step-desc">Dự kiến 3-5 ngày</div>
                </div>
              </div>

              <div className="csm-progress-line"></div>

              <div className={`csm-progress-step ${order.OrderStatus === 'Completed' ? 'completed' : ''}`}>
                <div className="csm-step-icon">4</div>
                <div className="csm-step-text">
                  <div className="csm-step-title">Bàn giao & Nghiệm thu</div>
                  <div className="csm-step-desc">Tải file CAD & 3D</div>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* NEXT ACTIONS */}
        <div className="csm-block">
          <h3 className="csm-block-title">Thao tác tiếp theo</h3>
          <div className="csm-action-grid">
            
            <Link to={`/dashboard/don-mua-dich-vu/${order.OrderId}`} className="csm-action-card" style={{ textDecoration: 'none' }}>
              <div className="csm-action-icon green">
                <FileText size={20} />
              </div>
              <div className="csm-action-title">Xem chi tiết đơn hàng</div>
              <div className="csm-action-desc">Theo dõi tiến độ, tải hồ sơ CAD/PDF và lịch sử trạng thái</div>
            </Link>

            <div className="csm-action-card" onClick={() => setShowReceiptModal(true)} style={{ cursor: 'pointer' }}>
              <div className="csm-action-icon green-light">
                <Download size={20} />
              </div>
              <div className="csm-action-title">Biên nhận thanh toán</div>
              <div className="csm-action-desc">Xem và in hóa đơn biên lai điện tử của đơn hàng</div>
            </div>

            <div className="csm-action-card" onClick={() => navigate('/dashboard/tin-nhan')} style={{ cursor: 'pointer' }}>
              <div className="csm-action-icon purple">
                <User size={20} />
              </div>
              <div className="csm-action-title">Liên hệ kiến trúc sư</div>
              <div className="csm-action-desc">Trao đổi trực tiếp với KTS qua tin nhắn hệ thống</div>
            </div>

            <Link to="/" className="csm-action-card highlight" style={{ textDecoration: 'none' }}>
              <div className="csm-action-icon orange">
                <Home size={20} />
              </div>
              <div className="csm-action-title">Khám phá HomeMatch</div>
              <div className="csm-action-desc">Tiếp tục tìm kiếm thiết kế và bất động sản</div>
            </Link>

          </div>
        </div>

        {/* Bottom banner */}
        <div className="csm-bottom-banner">
          <div className="csm-bb-icon">
            <Gift size={28} />
          </div>
          <div className="csm-bb-text">
            <h3>Cảm ơn quý khách đã tin tưởng HomeMatch!</h3>
            <p>Hồ sơ thiết kế và hợp đồng dịch vụ đã được ghi nhận vào tài khoản của bạn. Đội ngũ KTS sẽ chủ động liên hệ trong 24h.</p>
          </div>
        </div>
      </div>

      {/* RECEIPT MODAL */}
      {showReceiptModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.6)',
          zIndex: 10000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px'
        }} onClick={() => setShowReceiptModal(false)}>
          <div style={{
            background: '#fff',
            borderRadius: '12px',
            maxWidth: '560px',
            width: '100%',
            padding: '32px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.2)'
          }} onClick={e => e.stopPropagation()}>
            <div style={{ textAlign: 'center', borderBottom: '1px solid #E2E8F0', paddingBottom: '16px', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '20px', color: '#0F172A', margin: '0 0 6px' }}>BIÊN NHẬN THANH TOÁN ĐIỆN TỬ</h2>
              <span style={{ fontSize: '13px', color: '#64748B' }}>CÔNG TY CỔ PHẦN CÔNG NGHỆ BẤT ĐỘNG SẢN HOMEMATCH</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14px', marginBottom: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#64748B' }}>Mã đơn hàng:</span>
                <strong>#HM{order.OrderId}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#64748B' }}>Khách hàng:</span>
                <strong>{order.CustomerName || 'Quý khách'}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#64748B' }}>Thời gian lập:</span>
                <span>{formatDate(order.CreatedAt)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#64748B' }}>Phương thức:</span>
                <span>{order.PaymentMethod || 'Chuyển khoản VietQR'}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px dashed #CBD5E1', paddingTop: '10px', fontSize: '16px' }}>
                <span style={{ fontWeight: '700', color: '#0F172A' }}>Tổng số tiền:</span>
                <strong style={{ color: '#EA580C' }}>{formatPrice(order.TotalAmount)}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#64748B' }}>Trạng thái thanh toán:</span>
                <strong style={{ color: isPaid ? '#059669' : '#D97706' }}>
                  {isPaid ? 'ĐÃ XÁC NHẬN THANH TOÁN' : 'CHỜ XÁC NHẬN THANH TOÁN'}
                </strong>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
              <button 
                type="button" 
                onClick={() => window.print()}
                style={{ padding: '8px 16px', background: '#0F172A', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '600' }}
              >
                In biên nhận
              </button>
              <button 
                type="button" 
                onClick={() => setShowReceiptModal(false)}
                style={{ padding: '8px 16px', background: '#F1F5F9', border: '1px solid #CBD5E1', borderRadius: '6px', cursor: 'pointer', fontWeight: '600' }}
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CheckoutSuccessMain;
