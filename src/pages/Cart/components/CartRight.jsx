import React from 'react';
import { Info, ShieldCheck, Check, Sparkles } from 'lucide-react';
import { useAppContext } from '../../../context/AppContext';
import './CartRight.css';

const CartRight = () => {
  const { cart, selectedCartItemIds } = useAppContext();

  const calculateTotal = () => {
    return cart
      .filter(item => selectedCartItemIds.includes(item.id))
      .reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  const total = calculateTotal();

  return (
    <aside className="c-right">
      {/* Order Summary */}
      <div className="c-right-widget c-summary-widget">
        <h3 className="c-widget-title">Tóm tắt đơn hàng</h3>
        
        <div className="c-summary-rows">
          <div className="c-summary-row">
            <span className="c-sum-label">Tạm tính ({selectedCartItemIds.length} sản phẩm)</span>
            <span className="c-sum-val">{formatPrice(total)}</span>
          </div>
          
          <div className="c-summary-row">
            <span className="c-sum-label">Giảm giá</span>
            <span className="c-sum-val discount">0đ</span>
          </div>
        </div>
        
        <div className="c-coupon-box">
          <input type="text" placeholder="Nhập mã giảm giá" />
          <button>Áp dụng</button>
        </div>
        
        <div className="c-summary-row c-platform-row">
          <span className="c-sum-label flex-label">Phí nền tảng <Info size={14} color="#94A3B8" /></span>
          <span className="c-sum-val free">Miễn phí</span>
        </div>
        
        <div className="c-summary-divider"></div>
        
        <div className="c-summary-total">
          <span className="c-total-label">Tổng thanh toán</span>
          <span className="c-total-val">{formatPrice(total)}</span>
        </div>
        
        <div className="c-secure-alert">
          <div className="c-secure-icon-wrap">
            <ShieldCheck size={22} />
          </div>
          <div className="c-secure-text">
            <strong>Thanh toán an toàn & bảo mật tuyệt đối</strong>
            <span>Thông tin của bạn được mã hóa và bảo vệ theo tiêu chuẩn quốc tế.</span>
          </div>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="c-right-widget">
        <h3 className="c-widget-title">Chúng tôi chấp nhận</h3>
        <div className="c-payment-logos">
          <div className="pay-logo">
            <img src="https://cdn.jsdelivr.net/gh/nicepay-dev/nicepay-images@main/visa.svg" alt="Visa" onError={(e) => { e.target.style.display='none'; e.target.parentNode.innerHTML='<span class="pay-fallback visa-fb">VISA</span>'; }} />
          </div>
          <div className="pay-logo">
            <img src="https://cdn.jsdelivr.net/gh/nicepay-dev/nicepay-images@main/mastercard.svg" alt="Mastercard" onError={(e) => { e.target.style.display='none'; e.target.parentNode.innerHTML='<span class="pay-fallback mc-fb"><span class="mc-circle mc-red"></span><span class="mc-circle mc-yellow"></span></span>'; }} />
          </div>
          <div className="pay-logo pay-jcb-logo">
            <span className="jcb-j">J</span><span className="jcb-c">C</span><span className="jcb-b">B</span>
          </div>
          <div className="pay-logo pay-napas-logo">
            <span className="napas-n">napas</span><span className="napas-365">365</span>
          </div>
          <div className="pay-logo pay-momo-logo">
            <span className="momo-icon">
              <span className="momo-ring"></span>
              <span className="momo-ring"></span>
            </span>
            <span className="momo-label">MoMo</span>
          </div>
          <div className="pay-logo pay-zalo-logo">
            <span className="zalo-icon">Z</span>
            <span className="zalo-label">ZaloPay</span>
          </div>
          <div className="pay-logo pay-applepay-logo">
            <svg className="apple-svg" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.52-3.23 0-1.44.65-2.2.46-3.06-.4C3.79 16.17 4.36 9.53 8.69 9.3c1.27.06 2.15.72 2.9.76.96-.2 1.88-.89 2.97-.81 1.27.1 2.22.6 2.85 1.52-2.59 1.55-1.97 4.97.46 5.93-.56 1.33-.99 2.2-1.82 3.58zM12.03 9.22C11.88 7.15 13.57 5.45 15.5 5.3c.28 2.35-2.14 4.12-3.47 3.92z"/></svg>
            <span className="applepay-label">Pay</span>
          </div>
          <div className="pay-logo pay-gpay-logo">
            <svg className="gpay-svg" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12.24 10.28V14.16H18.6C18.36 15.54 16.86 18.18 12.24 18.18C8.28 18.18 5.1 14.94 5.1 11.04C5.1 7.14 8.28 3.9 12.24 3.9C14.46 3.9 15.96 4.86 16.8 5.64L19.56 3C17.64 1.2 15.18 0 12.24 0C5.52 0 0 5.4 0 12C0 18.6 5.52 24 12.24 24C19.32 24 23.4 19.56 23.4 12.24C23.4 11.4 23.28 10.8 23.16 10.2H12.24V10.28Z" fill="#4285F4"/></svg>
            <span className="gpay-label">Pay</span>
          </div>
        </div>
      </div>

      {/* Commitment */}
      <div className="c-right-widget c-commit-widget">
        <h3 className="c-widget-title">
          <Sparkles size={16} className="commit-sparkle" /> Cam kết từ HomeMatch
        </h3>
        <ul className="c-commitment-list">
          <li>
            <span className="c-check-wrap"><Check size={13} /></span>
            <span>Hoàn tiền 100% nếu không hài lòng</span>
          </li>
          <li>
            <span className="c-check-wrap"><Check size={13} /></span>
            <span>Hỗ trợ 24/7 trong suốt quá trình thực hiện</span>
          </li>
          <li>
            <span className="c-check-wrap"><Check size={13} /></span>
            <span>Kết nối với kiến trúc sư chuyên môn cao</span>
          </li>
          <li>
            <span className="c-check-wrap"><Check size={13} /></span>
            <span>Bảo mật thông tin tuyệt đối</span>
          </li>
        </ul>
      </div>
    </aside>
  );
};

export default CartRight;
