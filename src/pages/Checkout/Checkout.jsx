import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import CartSidebar from '../Cart/components/CartSidebar';
import CheckoutMain from './components/CheckoutMain';
import CheckoutRight from './components/CheckoutRight';
import DashboardHeader from '../../components/DashboardHeader/DashboardHeader';
import { useAppContext } from '../../context/AppContext';
import * as orderService from '../../services/orderService';
import './Checkout.css';

const Checkout = () => {
  const { cart, isCartLoaded, clearCart, selectedCartItemIds, setSelectedCartItemIds, user, addNotification } = useAppContext();
  const navigate = useNavigate();
  const location = useLocation();

  const [paymentMethod, setPaymentMethod] = useState(location.state?.preferredPaymentMethod || 'bank_transfer');
  const [isProcessing, setIsProcessing] = useState(false);
  const initialCartCheck = useRef(false);

  // Active checkout items:
  // If selectedCartItemIds is provided, filter by id or cartItemId.
  // If filtered result is empty but cart has items (e.g. stale selected IDs), safely fallback to entire cart.
  const checkoutItems = (() => {
    if (!cart || cart.length === 0) return [];
    if (!selectedCartItemIds || selectedCartItemIds.length === 0) return cart;
    const filtered = cart.filter(item => 
      selectedCartItemIds.some(id => 
        String(id) === String(item.id) || 
        String(id) === String(item.productId) || 
        String(id) === String(item.cartItemId)
      )
    );
    return filtered.length > 0 ? filtered : cart;
  })();

  // Guard: Only on INITIAL mount when user navigates to checkout directly without products.
  // NEVER redirect during or after checkout processing!
  useEffect(() => {
    if (isCartLoaded && !initialCartCheck.current && !isProcessing) {
      initialCartCheck.current = true;
      if (!cart || cart.length === 0) {
        navigate('/gio-hang', { replace: true });
      }
    }
  }, [isCartLoaded, cart, isProcessing, navigate]);

  const [billingInfo, setBillingInfo] = useState({
    fullName: user?.name || user?.FullName || '',
    phone: user?.phone || user?.Phone || '',
    email: user?.email || user?.Email || '',
    address: user?.address || '123 Nguyễn Huệ',
    ward: 'Phường Bến Nghé',
    district: 'Quận 1',
    city: 'Thành phố Hồ Chí Minh',
    note: ''
  });

  // Keep billingInfo in sync if user profile loads
  useEffect(() => {
    if (user) {
      setBillingInfo(prev => ({
        ...prev,
        fullName: prev.fullName || user.FullName || user.name || '',
        phone: prev.phone || user.Phone || user.phone || '',
        email: prev.email || user.Email || user.email || ''
      }));
    }
  }, [user]);


  const [invoiceEnabled, setInvoiceEnabled] = useState(false);
  const [invoiceData, setInvoiceData] = useState({ companyName: '', taxId: '', address: '' });
  
  // Voucher state
  const [voucherInput, setVoucherInput] = useState('');
  const [appliedVoucher, setAppliedVoucher] = useState(null);
  const [voucherError, setVoucherError] = useState(null);
  const [voucherLoading, setVoucherLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const calculateSubtotal = () => {
    return checkoutItems.reduce((sum, item) => sum + (Number(item.price) * (Number(item.quantity) || 1)), 0);
  };

  const subtotal = calculateSubtotal();
  const discountAmount = appliedVoucher ? appliedVoucher.discountAmount : 0;
  const totalAmount = Math.max(0, subtotal - discountAmount);

  const handleApplyVoucher = async (codeToApply) => {
    const code = (codeToApply || voucherInput).trim();
    if (!code) {
      setVoucherError('Vui lòng nhập mã giảm giá');
      return;
    }
    setVoucherLoading(true);
    setVoucherError(null);
    try {
      const res = await orderService.validateVoucher(code, subtotal);
      if (res && res.valid) {
        setAppliedVoucher(res);
        setVoucherError(null);
        showToast(res.message || `Đã áp dụng mã giảm giá ${res.code}!`);
      } else {
        setVoucherError(res.message || 'Mã giảm giá không hợp lệ');
      }
    } catch (err) {
      setVoucherError(err.message || 'Mã giảm giá không hợp lệ hoặc đã hết hạn');
      setAppliedVoucher(null);
    } finally {
      setVoucherLoading(false);
    }
  };

  const handleRemoveVoucher = () => {
    setAppliedVoucher(null);
    setVoucherInput('');
    setVoucherError(null);
    showToast('Đã hủy áp dụng mã giảm giá', 'info');
  };

  const handleCheckout = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (isProcessing) return;

    if (checkoutItems.length === 0) {
      alert('Giỏ hàng thanh toán của bạn đang trống! Vui lòng chọn sản phẩm trước khi thanh toán.');
      navigate('/gio-hang');
      return;
    }

    if (!billingInfo.fullName.trim()) {
      alert('Vui lòng nhập họ và tên người nhận.');
      return;
    }
    if (!billingInfo.phone.trim()) {
      alert('Vui lòng nhập số điện thoại liên hệ.');
      return;
    }

    const token = localStorage.getItem('hm_token');
    if (!token) {
      alert('Vui lòng đăng nhập tài khoản để thực hiện thanh toán.');
      navigate('/dang-nhap', { state: { returnUrl: '/thanh-toan' } });
      return;
    }

    setIsProcessing(true);

    try {
      const checkoutPayload = {
        shippingAddress: `${billingInfo.address}${billingInfo.ward ? ', ' + billingInfo.ward : ''}${billingInfo.district ? ', ' + billingInfo.district : ''}${billingInfo.city ? ', ' + billingInfo.city : ''}`,
        paymentMethod: paymentMethod,
        voucherCode: appliedVoucher ? appliedVoucher.code : undefined,
        selectedItemIds: checkoutItems.map(it => it.id || it.productId || it.cartItemId),
        fullName: billingInfo.fullName,
        phone: billingInfo.phone,
        email: billingInfo.email,
        notes: billingInfo.note + (invoiceEnabled ? ` | Yêu cầu hóa đơn: ${invoiceData.companyName} - MST: ${invoiceData.taxId}` : ''),
        // Include items so backend can process even if DB cart is empty
        items: checkoutItems.map(it => ({
          productId: it.id || it.productId,
          productType: it.type || it.productType || 'Design',
          quantity: it.quantity || 1,
          price: it.price
        }))
      };

      // 1. Create order strictly in Backend + SQL Server
      const createdOrder = await orderService.checkoutOrder(checkoutPayload);

      // 2. Clear frontend cart since backend cleared it in DB
      clearCart();
      setSelectedCartItemIds([]);

      // 3. Create Notification
      addNotification({
        type: 'payment',
        title: 'Đơn hàng mới đã được khởi tạo',
        message: `Đơn hàng #${createdOrder.OrderId} trị giá ${new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(createdOrder.TotalAmount)} đang chờ xác nhận thanh toán.`,
        badgeType: 'amber',
        link: `/dashboard/don-mua-dich-vu/${createdOrder.OrderId}`
      });

      // 4. Handle Payment Flow based on payment method
      if (paymentMethod === 'sandbox_card') {
        // In sandbox test card mode, simulate gateway pay
        try {
          const paidOrder = await orderService.payOrder(createdOrder.OrderId);
          navigate(`/thanh-toan-thanh-cong?orderId=${createdOrder.OrderId}`, { 
            state: { order: paidOrder, isNewCheckout: true }, 
            replace: true 
          });
        } catch (payErr) {
          navigate(`/thanh-toan-that-bai?orderId=${createdOrder.OrderId}`, { 
            state: { order: createdOrder, error: payErr.message }, 
            replace: true 
          });
        }
      } else {
        // Standard VietQR Bank Transfer:
        // Navigate to payment status/success page with orderId.
        // The success page will fetch order, inspect OrderStatus, and display the VietQR transfer box with real-time verify status.
        navigate(`/thanh-toan-thanh-cong?orderId=${createdOrder.OrderId}`, { 
          state: { order: createdOrder, isNewCheckout: true }, 
          replace: true 
        });
      }

    } catch (err) {
      setIsProcessing(false);
      showToast(err.message || 'Lỗi khi tạo đơn hàng. Vui lòng thử lại.', 'error');
    }
  };

  return (
    <div className="co-page">
      <DashboardHeader />

      {toast && (
        <div style={{
          position: 'fixed',
          top: '80px',
          right: '24px',
          background: toast.type === 'error' ? '#EF4444' : toast.type === 'info' ? '#3B82F6' : '#10B981',
          color: '#fff',
          padding: '12px 20px',
          borderRadius: '8px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          zIndex: 9999,
          fontWeight: '500',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          {toast.message}
        </div>
      )}

      {/* Body Layout */}
      <div className="co-body">
        <CartSidebar />
        <CheckoutMain 
          billingInfo={billingInfo}
          setBillingInfo={setBillingInfo}
          paymentMethod={paymentMethod}
          setPaymentMethod={setPaymentMethod}
          invoiceEnabled={invoiceEnabled}
          setInvoiceEnabled={setInvoiceEnabled}
          invoiceData={invoiceData}
          setInvoiceData={setInvoiceData}
          totalAmount={totalAmount}
          subtotal={subtotal}
          discountAmount={discountAmount}
          isProcessing={isProcessing}
          handleCheckout={handleCheckout}
          checkoutItemsCount={checkoutItems.length}
        />
        <CheckoutRight 
          checkoutItems={checkoutItems}
          subtotal={subtotal}
          discountAmount={discountAmount}
          totalAmount={totalAmount}
          voucherInput={voucherInput}
          setVoucherInput={setVoucherInput}
          appliedVoucher={appliedVoucher}
          voucherError={voucherError}
          voucherLoading={voucherLoading}
          handleApplyVoucher={handleApplyVoucher}
          handleRemoveVoucher={handleRemoveVoucher}
        />
      </div>
    </div>
  );
};

export default Checkout;
