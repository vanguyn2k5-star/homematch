import React from 'react';
import { Info, Check, ShieldCheck, HeadphonesIcon, RefreshCcw, ShoppingBag, Tag, X, Loader2 } from 'lucide-react';
import './CheckoutRight.css';

const CheckoutRight = ({
  checkoutItems = [],
  subtotal = 0,
  discountAmount = 0,
  totalAmount = 0,
  voucherInput = '',
  setVoucherInput,
  appliedVoucher = null,
  voucherError = null,
  voucherLoading = false,
  handleApplyVoucher,
  handleRemoveVoucher
}) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price || 0);
  };

  return (
    <aside className="co-right">
      <div className="co-right-widget">
        <h3 className="co-widget-title">
          Tóm tắt đơn hàng ({checkoutItems.length} sản phẩm)
        </h3>
        
        {checkoutItems.length > 0 ? (
          <div className="co-mini-cart">
            {checkoutItems.map((item, idx) => (
              <div key={item.id || item.cartItemId || idx} className="co-mc-item">
                <img 
                  src={item.image || '/images/thiet-ke/design-1.jpg'} 
                  alt={item.name} 
                  onError={(e) => { e.target.src = '/images/thiet-ke/design-1.jpg'; }}
                />
                <div className="co-mc-info">
                  <h4>{item.name}</h4>
                  <span className="co-mc-cat">{item.category || 'Thiết kế kiến trúc'}</span>
                  <div className="co-mc-qty-price">
                    <span className="qty">SL: {item.quantity || 1}</span>
                    <span className="unit-price">x {formatPrice(item.price)}</span>
                  </div>
                </div>
                <div className="co-mc-price">
                  {formatPrice((item.price || 0) * (item.quantity || 1))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '24px 16px', color: '#6B7280' }}>
            <ShoppingBag size={28} style={{ marginBottom: '8px', color: '#9CA3AF' }} />
            <p style={{ fontSize: '14px', margin: 0 }}>Không có sản phẩm nào được chọn.</p>
          </div>
        )}

        {/* Voucher coupon box */}
        <div className="co-voucher-container">
          {appliedVoucher ? (
            <div className="co-voucher-applied">
              <div className="co-va-left">
                <Tag size={16} color="#059669" />
                <div>
                  <strong>{appliedVoucher.code}</strong>
                  <span>Giảm {formatPrice(appliedVoucher.discountAmount)}</span>
                </div>
              </div>
              <button 
                type="button" 
                className="co-va-remove" 
                onClick={handleRemoveVoucher}
                title="Gỡ mã giảm giá"
              >
                <X size={15} />
              </button>
            </div>
          ) : (
            <div className="co-coupon-box">
              <input 
                type="text" 
                placeholder="Nhập mã ưu đãi (HOMEMATCH10)"
                value={voucherInput}
                onChange={(e) => setVoucherInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleApplyVoucher()}
              />
              <button 
                type="button" 
                onClick={() => handleApplyVoucher()}
                disabled={voucherLoading}
              >
                {voucherLoading ? <Loader2 size={14} className="animate-spin" /> : 'Áp dụng'}
              </button>
            </div>
          )}

          {voucherError && (
            <div className="co-voucher-error">
              {voucherError}
            </div>
          )}

          {!appliedVoucher && (
            <div className="co-voucher-suggestions">
              <span>Gợi ý: </span>
              <button type="button" onClick={() => handleApplyVoucher('HOMEMATCH10')}>HOMEMATCH10 (-10%)</button>
              <button type="button" onClick={() => handleApplyVoucher('WELCOME2026')}>WELCOME2026 (-1tr)</button>
            </div>
          )}
        </div>

        {/* Summary Breakdown */}
        <div className="co-summary-row">
          <span className="co-sum-label">Tạm tính ({checkoutItems.length} mục)</span>
          <span className="co-sum-val">{formatPrice(subtotal)}</span>
        </div>
        
        <div className="co-summary-row">
          <span className="co-sum-label">Mã giảm giá ưu đãi</span>
          <span className={`co-sum-val ${discountAmount > 0 ? 'discount' : ''}`}>
            {discountAmount > 0 ? `-${formatPrice(discountAmount)}` : '0đ'}
          </span>
        </div>
        
        <div className="co-summary-row">
          <span className="co-sum-label flex-label">
            Phí dịch vụ nền tảng & Giám sát <Info size={14} color="#94A3B8" />
          </span>
          <span className="co-sum-val free">Miễn phí</span>
        </div>
        
        <div className="co-summary-divider"></div>
        
        <div className="co-summary-total">
          <div className="co-total-left">
            <span className="co-total-label">Tổng thanh toán</span>
            <span className="co-total-sub">(Đã gồm thuế và phí bảo hành thiết kế)</span>
          </div>
          <span className="co-total-val">{formatPrice(totalAmount)}</span>
        </div>
        
        {/* Trust badges */}
        <div className="co-trust-badges">
          <div className="co-tb-item">
            <ShieldCheck size={18} className="tb-icon" color="#10B981" />
            <div className="tb-text">
              <strong>Thanh toán bảo mật</strong>
              <span>Đối soát mã hóa SSL</span>
            </div>
          </div>
          <div className="co-tb-item">
            <HeadphonesIcon size={18} className="tb-icon" color="#3B82F6" />
            <div className="tb-text">
              <strong>Hỗ trợ KTS 24/7</strong>
              <span>Tư vấn trực tiếp</span>
            </div>
          </div>
          <div className="co-tb-item">
            <RefreshCcw size={18} className="tb-icon" color="#EA580C" />
            <div className="tb-text">
              <strong>Chỉnh sửa 3 lần</strong>
              <span>Cam kết hài lòng</span>
            </div>
          </div>
        </div>
      </div>

      <div className="co-right-widget">
        <h3 className="co-widget-title">Cam kết dịch vụ từ HomeMatch</h3>
        <ul className="co-commitment-list">
          <li><Check size={14} className="check-icon" /> Bản vẽ kiến trúc đạt chuẩn pháp lý xin phép xây dựng</li>
          <li><Check size={14} className="check-icon" /> Không phát sinh bất kỳ phụ phí ẩn ngoài hợp đồng</li>
          <li><Check size={14} className="check-icon" /> KTS hỗ trợ giải đáp kỹ thuật trong suốt quá trình thi công</li>
          <li><Check size={14} className="check-icon" /> Hỗ trợ xuất hóa đơn VAT điện tử hợp lệ cho doanh nghiệp</li>
        </ul>
      </div>
    </aside>
  );
};

export default CheckoutRight;
