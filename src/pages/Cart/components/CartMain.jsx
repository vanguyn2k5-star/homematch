import React, { useState } from 'react';
import { ChevronRight, Minus, Plus, Trash2, ArrowLeft, ArrowRight, Star, Lock, ShoppingBag } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../../../context/AppContext';
import './CartMain.css';

const CartMain = () => {
  const { cart, removeFromCart, updateCartQuantity, clearCart, selectedCartItemIds, setSelectedCartItemIds, user } = useAppContext();
  const navigate = useNavigate();

  // Auto-select newly added items or handle initial state
  React.useEffect(() => {
    if (cart.length > 0 && selectedCartItemIds.length === 0) {
      setSelectedCartItemIds(cart.map(item => item.id));
    }
  }, [cart]);

  const [billingInfo, setBillingInfo] = useState({
    fullName: user?.FullName || user?.name || '',
    phone: user?.Phone || user?.phone || '',
    email: user?.Email || user?.email || ''
  });

  React.useEffect(() => {
    if (user) {
      setBillingInfo(prev => ({
        ...prev,
        fullName: prev.fullName || user.FullName || user.name || '',
        phone: prev.phone || user.Phone || user.phone || '',
        email: prev.email || user.Email || user.email || ''
      }));
    }
  }, [user]);
  
  const [paymentMethod, setPaymentMethod] = useState('bank_transfer');
  const [isNavigating, setIsNavigating] = useState(false);

  const handleQtyChange = (id, currentQty, delta) => {
    const newQty = currentQty + delta;
    if (newQty > 0 && newQty <= 99) { // Added max quantity limit
      updateCartQuantity(id, newQty);
    }
  };

  const calculateTotal = () => {
    return cart
      .filter(item => selectedCartItemIds.includes(item.id))
      .reduce((total, item) => total + ((item.price || 0) * (item.quantity || 1)), 0);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  const handleProceedToCheckout = (e) => {
    e.preventDefault();
    if (isNavigating || cart.length === 0) return;
    
    if (selectedCartItemIds.length === 0) {
      alert("Vui lòng chọn ít nhất một sản phẩm để thanh toán.");
      return;
    }

    // Basic validation
    if (!billingInfo.fullName || !billingInfo.phone || !billingInfo.email) {
      alert("Vui lòng điền đầy đủ thông tin khách hàng.");
      return;
    }

    setIsNavigating(true);
    // Use real navigation without fake timeout
    navigate('/thanh-toan', { 
      state: { 
        billingInfo, 
        preferredPaymentMethod: paymentMethod 
      } 
    });
    // State cleanup won't happen since component unmounts, but good practice
    setIsNavigating(false);
  };

  return (
    <main className="c-main">
      <div className="c-breadcrumb">
        <Link to="/" style={{ textDecoration: 'none', color: '#6B7280' }}>Trang chủ</Link> <ChevronRight size={14} /> <span className="active">Giỏ hàng & Thanh toán</span>
      </div>

      <div className="c-main-header">
        <h1>Giỏ hàng của bạn <span className="c-count">({cart.length})</span></h1>
        {cart.length > 0 && (
          <label className="c-select-all">
            <input 
              type="checkbox" 
              checked={cart.length > 0 && selectedCartItemIds.length === cart.length}
              onChange={(e) => {
                if (e.target.checked) setSelectedCartItemIds(cart.map(item => item.id));
                else setSelectedCartItemIds([]);
              }}
            />
            <span className="c-checkbox"></span>
            Chọn tất cả
          </label>
        )}
      </div>

      {cart.length > 0 ? (
        <div className="c-cart-list">
          {cart.map(item => (
            <div key={item.id} className="c-cart-item">
              <label className="c-item-checkbox">
                <input 
                  type="checkbox" 
                  checked={selectedCartItemIds.includes(item.id)}
                  onChange={(e) => {
                    if (e.target.checked) setSelectedCartItemIds(prev => [...prev, item.id]);
                    else setSelectedCartItemIds(prev => prev.filter(id => id !== item.id));
                  }}
                />
                <span className="c-checkbox"></span>
              </label>
              <img src={item.image || '/images/thiet-ke/design-1.jpg'} alt={item.name} className="c-item-img" />
              
              <div className="c-item-info">
                <h3 className="c-item-title">{item.name}</h3>
                <p className="c-item-meta">{item.category}</p>
                <div className="c-item-arch">
                  <span className="c-arch-rating" style={{color: '#4B5563', fontSize: '13px'}}>{item.price ? formatPrice(item.price) : 'Liên hệ'}</span>
                </div>
              </div>

              <div className="c-item-right">
                <div className="c-item-price">{formatPrice((item.price || 0) * (item.quantity || 1))}</div>
                <div className="c-item-actions">
                  <div className="c-qty-control">
                    <button onClick={() => handleQtyChange(item.id, item.quantity, -1)} disabled={item.quantity <= 1}><Minus size={14} /></button>
                    <span>{item.quantity}</span>
                    <button onClick={() => handleQtyChange(item.id, item.quantity, 1)} disabled={item.quantity >= 99}><Plus size={14} /></button>
                  </div>
                  <button className="c-delete-btn" onClick={() => removeFromCart(item.id)}><Trash2 size={18} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '60px 20px', background: '#fff', borderRadius: '16px', border: '1px solid #E5E7EB', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
          <div style={{ width: '80px', height: '80px', background: '#F3F4F6', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ShoppingBag size={32} color="#9CA3AF" />
          </div>
          <h3 style={{ fontSize: '20px', color: '#111827', margin: 0 }}>Giỏ hàng của bạn đang trống</h3>
          <p style={{ color: '#6B7280', fontSize: '15px', maxWidth: '400px', margin: 0 }}>Hãy khám phá các thiết kế đẹp mắt và thêm vào giỏ hàng nhé!</p>
          <Link to="/thiet-ke" style={{ marginTop: '8px', padding: '10px 24px', background: '#111827', color: '#fff', textDecoration: 'none', borderRadius: '8px', fontWeight: '500', transition: 'background 0.2s' }}>Khám phá thiết kế</Link>
        </div>
      )}

      {cart.length > 0 && (
        <div className="c-cart-actions">
          <Link to="/thiet-ke" className="c-back-link" style={{ textDecoration: 'none' }}><ArrowLeft size={16} /> Tiếp tục mua sắm</Link>
          <button className="c-delete-selected" onClick={clearCart}><Trash2 size={16} /> Xóa tất cả</button>
        </div>
      )}

      {cart.length > 0 && (
        <div className="c-billing-info">
          <h2 className="c-billing-title">Thông tin thanh toán</h2>
          
          <div className="c-billing-grid">
            <div className="c-billing-col">
              <h3 className="c-billing-sub">Thông tin khách hàng</h3>
              <div className="c-form-group">
                <label>Họ và tên</label>
                <input type="text" value={billingInfo.fullName} onChange={e => setBillingInfo({...billingInfo, fullName: e.target.value})} />
              </div>
              <div className="c-form-group">
                <label>Số điện thoại</label>
                <input type="text" value={billingInfo.phone} onChange={e => setBillingInfo({...billingInfo, phone: e.target.value})} />
              </div>
              <div className="c-form-group">
                <label>Email</label>
                <input type="email" value={billingInfo.email} onChange={e => setBillingInfo({...billingInfo, email: e.target.value})} />
              </div>
            </div>

            <div className="c-billing-col">
              <h3 className="c-billing-sub">Phương thức thanh toán</h3>
              <div className="c-payment-methods">
                <label className={`c-pay-method ${paymentMethod === 'bank_transfer' ? 'active' : ''}`}>
                  <input type="radio" name="payment" checked={paymentMethod === 'bank_transfer'} onChange={() => setPaymentMethod('bank_transfer')} />
                  <span className="c-radio"></span>
                  <div className="c-pay-text">
                    <strong>Chuyển khoản ngân hàng</strong>
                    <span>Thanh toán qua chuyển khoản nội địa</span>
                  </div>
                </label>
                <label className={`c-pay-method ${paymentMethod === 'credit_card' ? 'active' : ''}`}>
                  <input type="radio" name="payment" checked={paymentMethod === 'credit_card'} onChange={() => setPaymentMethod('credit_card')} />
                  <span className="c-radio"></span>
                  <div className="c-pay-text">
                    <strong>Thẻ tín dụng / Ghi nợ</strong>
                    <span>Visa, Mastercard, JCB,...</span>
                  </div>
                </label>
                <label className={`c-pay-method ${paymentMethod === 'e_wallet' ? 'active' : ''}`}>
                  <input type="radio" name="payment" checked={paymentMethod === 'e_wallet'} onChange={() => setPaymentMethod('e_wallet')} />
                  <span className="c-radio"></span>
                  <div className="c-pay-text">
                    <strong>Ví điện tử</strong>
                    <span>MoMo, ZaloPay, ShopeePay,...</span>
                  </div>
                </label>
              </div>
            </div>
          </div>

          <button onClick={handleProceedToCheckout} className="c-checkout-btn" style={{ border: 'none', width: '100%', textDecoration: 'none', opacity: (isNavigating || selectedCartItemIds.length === 0) ? 0.7 : 1, pointerEvents: (isNavigating || selectedCartItemIds.length === 0) ? 'none' : 'auto' }}>
            <span className="c-checkout-text">{isNavigating ? 'Đang xử lý...' : 'Thanh toán'}</span>
            <span className="c-checkout-price">{formatPrice(calculateTotal())}</span>
            <ArrowRight size={18} />
          </button>
          <p className="c-checkout-note">
            <Lock size={12} /> Bằng việc thanh toán, bạn đồng ý với <span style={{color: '#3B82F6', cursor: 'pointer', textDecoration: 'underline'}}>Điều khoản sử dụng</span> và <span style={{color: '#3B82F6', cursor: 'pointer', textDecoration: 'underline'}}>Chính sách bảo mật</span> của HomeMatch.
          </p>
        </div>
      )}
    </main>
  );
};

export default CartMain;
