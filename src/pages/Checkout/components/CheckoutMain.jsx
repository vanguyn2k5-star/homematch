import React, { useState } from 'react';
import { ChevronRight, Lock, Copy, Building2, CreditCard, QrCode, Loader2, Check, AlertTriangle, ShieldCheck, User, Phone, Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import './CheckoutMain.css';

const CheckoutMain = ({
  billingInfo,
  setBillingInfo,
  paymentMethod,
  setPaymentMethod,
  invoiceEnabled,
  setInvoiceEnabled,
  invoiceData,
  setInvoiceData,
  totalAmount,
  isProcessing,
  handleCheckout,
  checkoutItemsCount
}) => {
  const [copiedField, setCopiedField] = useState(null);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price || 0);
  };

  const handleCopy = (text, fieldName) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const handleBillingChange = (field, value) => {
    setBillingInfo(prev => ({ ...prev, [field]: value }));
  };

  const handleInvoiceChange = (field, value) => {
    setInvoiceData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <main className="co-main">
      <div className="co-main-scroll">
        {/* Breadcrumb */}
        <div className="co-breadcrumb">
          <Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>Trang chủ</Link> 
          <ChevronRight size={14} /> 
          <Link to="/gio-hang" style={{ color: 'inherit', textDecoration: 'none' }}>Giỏ hàng & Đơn mua</Link> 
          <ChevronRight size={14} /> 
          <span className="active">Thanh toán</span>
        </div>

        {/* Main Header */}
        <div className="co-main-header">
          <h1>Thanh toán đơn hàng</h1>
          <p className="co-secure-badge">
            <ShieldCheck size={16} color="#10B981" /> 
            Hệ thống thanh toán bảo mật với mã hóa SSL 256-bit & Đối soát giao dịch tự động
          </p>
        </div>

        {/* Progress Bar */}
        <div className="co-progress-bar">
          <div className="co-prog-step active">
            <div className="co-prog-circle">1</div>
            <span>Thông tin & Thanh toán</span>
          </div>
          <div className="co-prog-line"></div>
          <div className="co-prog-step">
            <div className="co-prog-circle">2</div>
            <span>Xác nhận & Chuyển khoản</span>
          </div>
          <div className="co-prog-line"></div>
          <div className="co-prog-step">
            <div className="co-prog-circle">3</div>
            <span>Hoàn tất & Triển khai</span>
          </div>
        </div>

        {/* Section 1: Customer Contact Information */}
        <section className="co-section">
          <h2>1. Thông tin khách hàng & Bàn giao hồ sơ</h2>
          <div className="co-billing-box">
            <div className="co-form-row">
              <div className="co-form-group">
                <label><User size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }} /> Họ và tên khách hàng *</label>
                <input 
                  type="text" 
                  placeholder="Nhập họ và tên đầy đủ"
                  value={billingInfo.fullName}
                  onChange={(e) => handleBillingChange('fullName', e.target.value)}
                />
              </div>
              <div className="co-form-group">
                <label><Phone size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }} /> Số điện thoại liên hệ *</label>
                <input 
                  type="tel" 
                  placeholder="Số điện thoại nhận bàn giao"
                  value={billingInfo.phone}
                  onChange={(e) => handleBillingChange('phone', e.target.value)}
                />
              </div>
            </div>

            <div className="co-form-row">
              <div className="co-form-group">
                <label><Mail size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }} /> Email nhận tài liệu thiết kế *</label>
                <input 
                  type="email" 
                  placeholder="email@example.com"
                  value={billingInfo.email}
                  onChange={(e) => handleBillingChange('email', e.target.value)}
                />
              </div>
              <div className="co-form-group">
                <label><MapPin size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }} /> Địa chỉ nhận bản vẽ in (nếu có)</label>
                <input 
                  type="text" 
                  placeholder="Số nhà, tên đường, khu vực"
                  value={billingInfo.address}
                  onChange={(e) => handleBillingChange('address', e.target.value)}
                />
              </div>
            </div>

            <div className="co-form-group" style={{ marginTop: '8px' }}>
              <label>Ghi chú cho Kiến trúc sư / Đội ngũ kỹ thuật</label>
              <textarea 
                rows="2" 
                placeholder="Yêu cầu riêng về tiến độ, lưu ý phong thủy, thời gian gọi tư vấn..."
                value={billingInfo.note}
                onChange={(e) => handleBillingChange('note', e.target.value)}
                style={{
                  padding: '12px 16px',
                  border: '1px solid #E2E8F0',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontFamily: 'inherit',
                  resize: 'vertical',
                  outline: 'none'
                }}
              />
            </div>
          </div>
        </section>

        {/* Section 2: Real Verified Payment Methods */}
        <section className="co-section">
          <h2>2. Chọn phương thức thanh toán</h2>
          
          <div className="co-payment-list">
            
            {/* Method 1: VietQR Bank Transfer (Active & Primary) */}
            <div className={`co-pay-method-wrap ${paymentMethod === 'bank_transfer' ? 'active' : ''}`}>
              <label className="co-pay-label">
                <input 
                  type="radio" 
                  name="payment" 
                  checked={paymentMethod === 'bank_transfer'} 
                  onChange={() => setPaymentMethod('bank_transfer')} 
                />
                <span className="co-radio"></span>
                <div className="co-pay-icon co-icon-bg"><Building2 size={20} color="#EA580C" /></div>
                <div className="co-pay-text">
                  <strong>
                    Chuyển khoản ngân hàng qua VietQR (Napas 24/7)
                    <span className="co-pay-badge green">Khả dụng ngay</span>
                  </strong>
                  <span>Quét mã QR bằng mọi app ngân hàng (Techcombank, VCB, MB, BIDV, MoMo...). Xử lý đối soát nhanh.</span>
                </div>
                <span className="co-pay-badge green">Miễn phí giao dịch</span>
              </label>

              {paymentMethod === 'bank_transfer' && (
                <div className="co-pay-details">
                  <div className="co-bank-info-grid">
                    <div className="co-bank-col">
                      <span className="co-b-label">Ngân hàng thụ hưởng</span>
                      <span className="co-b-val red-text">
                        <span className="co-bank-logo">
                          <svg viewBox="0 0 24 24" width="16" height="16"><path d="M12 2L2 7L12 12L22 7L12 2Z" fill="#E50020"/><path d="M2 17L12 22L22 17V9L12 14L2 9V17Z" fill="#E50020"/></svg>
                        </span>
                        Techcombank
                      </span>
                    </div>
                    <div className="co-bank-col">
                      <span className="co-b-label">Số tài khoản công ty</span>
                      <span className="co-b-val" style={{ letterSpacing: '0.5px' }}>
                        1903 1234 5678 90
                        <button 
                          type="button"
                          className="co-inline-copy" 
                          onClick={(e) => { e.preventDefault(); handleCopy('19031234567890', 'stk'); }}
                          title="Sao chép số tài khoản"
                        >
                          {copiedField === 'stk' ? <Check size={12} color="#10B981" /> : <Copy size={12} />}
                        </button>
                      </span>
                    </div>
                    <div className="co-bank-col">
                      <span className="co-b-label">Chủ tài khoản</span>
                      <span className="co-b-val" style={{ fontSize: '13px' }}>CÔNG TY CỔ PHẦN HOMEMATCH</span>
                    </div>
                  </div>

                  <div className="co-bank-transfer-msg">
                    <div className="co-msg-text">
                      <span className="co-b-label">Cú pháp chuyển khoản định danh</span>
                      <span className="co-b-val orange-text">
                        HM + [Mã đơn hàng được cấp tự động sau khi bấm xác nhận]
                      </span>
                    </div>
                    <div style={{ fontSize: '12px', color: '#64748B', maxWidth: '360px', textAlign: 'right' }}>
                      Mã VietQR động chứa số tiền <strong>{formatPrice(totalAmount)}</strong> sẽ hiển thị ngay ở bước tiếp theo để bạn quét mã thanh toán 1-chạm.
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Other Methods Group */}
            <div className="co-unselected-group">
              
              {/* Method 2: Sandbox Credit Card for Developer & QA testing */}
              <label className={`co-pay-label ${paymentMethod === 'sandbox_card' ? 'selected-radio' : ''}`}>
                <input 
                  type="radio" 
                  name="payment" 
                  checked={paymentMethod === 'sandbox_card'} 
                  onChange={() => setPaymentMethod('sandbox_card')} 
                />
                <span className="co-radio"></span>
                <div className="co-pay-icon co-icon-bg blue-text"><CreditCard size={18} /></div>
                <div className="co-pay-text">
                  <strong>
                    Thẻ tín dụng / Ghi nợ (Visa, Mastercard, JCB)
                    <span className="co-pay-badge amber">Môi trường Sandbox</span>
                  </strong>
                  <span>Chế độ thử nghiệm giao dịch thẻ trực tuyến (Dành cho kiểm thử hệ thống & báo cáo đồ án).</span>
                </div>
                <span className="co-pay-badge grey">Thử nghiệm 0đ phí</span>
              </label>

              {/* Method 3: MoMo Wallet (Notice: Under integration) */}
              <div className="co-pay-label disabled-method" style={{ opacity: 0.65, cursor: 'not-allowed', background: '#F8FAFC' }}>
                <input type="radio" name="payment" disabled />
                <span className="co-radio" style={{ borderColor: '#CBD5E1', background: '#F1F5F9' }}></span>
                <div className="co-pay-icon co-icon-bg">
                  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="22" height="22" rx="5" fill="#A50064"/><text x="11" y="10.5" textAnchor="middle" fill="white" fontSize="5.5" fontWeight="bold" fontFamily="sans-serif">mo</text><text x="11" y="16.5" textAnchor="middle" fill="white" fontSize="5.5" fontWeight="bold" fontFamily="sans-serif">mo</text></svg>
                </div>
                <div className="co-pay-text">
                  <strong>
                    Ví điện tử MoMo 
                    <span className="co-pay-badge grey">Đang kết nối cổng đối tác</span>
                  </strong>
                  <span>Cổng thanh toán MoMo đang được kiểm duyệt. Quý khách vui lòng chọn Chuyển khoản VietQR để thanh toán ngay.</span>
                </div>
                <span className="co-pay-badge grey">Chưa khả dụng</span>
              </div>

              {/* Method 4: ZaloPay (Notice: Under integration) */}
              <div className="co-pay-label disabled-method" style={{ opacity: 0.65, cursor: 'not-allowed', background: '#F8FAFC' }}>
                <input type="radio" name="payment" disabled />
                <span className="co-radio" style={{ borderColor: '#CBD5E1', background: '#F1F5F9' }}></span>
                <div className="co-pay-icon co-icon-bg"><QrCode size={18} color="#94A3B8" /></div>
                <div className="co-pay-text">
                  <strong>
                    Ví ZaloPay / ShopeePay
                    <span className="co-pay-badge grey">Đang kết nối cổng đối tác</span>
                  </strong>
                  <span>Hệ thống đang tích hợp API v2 của đối tác ví điện tử. Vui lòng sử dụng Chuyển khoản VietQR.</span>
                </div>
                <span className="co-pay-badge grey">Chưa khả dụng</span>
              </div>

            </div>
          </div>
        </section>

        {/* Section 3: VAT Invoice (Optional) */}
        <section className="co-section co-invoice-section">
          <div className="co-section-header">
            <h2>3. Thông tin xuất hóa đơn VAT điện tử <span>(Tùy chọn)</span></h2>
            <div 
              className={`co-toggle-wrap ${invoiceEnabled ? 'active' : ''}`} 
              onClick={() => setInvoiceEnabled(!invoiceEnabled)} 
              style={{ cursor: 'pointer' }}
            >
              <span>{invoiceEnabled ? 'Bật xuất hóa đơn' : 'Không xuất hóa đơn'}</span>
              <div 
                className="co-toggle" 
                style={{ 
                  background: invoiceEnabled ? '#EA580C' : '#CBD5E1', 
                  display: 'flex', 
                  alignItems: 'center', 
                  padding: '2px',
                  justifyContent: invoiceEnabled ? 'flex-end' : 'flex-start' 
                }}
              >
                <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: '#fff' }}></div>
              </div>
            </div>
          </div>
          
          {invoiceEnabled && (
            <div className="co-invoice-form active-form">
              <div className="co-form-row">
                <div className="co-form-group">
                  <label>Tên cơ quan / Công ty xuất hóa đơn *</label>
                  <input 
                    type="text" 
                    placeholder="Công ty TNHH Kiến trúc và Xây dựng..." 
                    value={invoiceData.companyName}
                    onChange={(e) => handleInvoiceChange('companyName', e.target.value)}
                  />
                </div>
                <div className="co-form-group">
                  <label>Mã số thuế doanh nghiệp (MST) *</label>
                  <input 
                    type="text" 
                    placeholder="Nhập mã số thuế 10 hoặc 13 chữ số" 
                    value={invoiceData.taxId}
                    onChange={(e) => handleInvoiceChange('taxId', e.target.value)}
                  />
                </div>
              </div>
              <div className="co-form-group">
                <label>Địa chỉ đăng ký kinh doanh theo giấy phép</label>
                <input 
                  type="text" 
                  placeholder="Địa chỉ trụ sở ghi trên hóa đơn tài chính" 
                  value={invoiceData.address}
                  onChange={(e) => handleInvoiceChange('address', e.target.value)}
                />
              </div>
            </div>
          )}
        </section>

      </div>

      {/* Floating Bottom Action Bar */}
      <div className="co-bottom-bar">
        <div className="co-bb-left">
          <span>Tổng thanh toán:</span>
          <strong>{formatPrice(totalAmount)}</strong>
        </div>
        <div className="co-bb-center">
          <Lock size={14} />
          <span>Bằng việc xác nhận thanh toán, bạn đồng ý với <br/>Điều khoản dịch vụ và Quy định thanh toán HomeMatch</span>
        </div>
        <div className="co-bb-right">
          <button 
            type="button"
            className="co-checkout-submit" 
            onClick={handleCheckout} 
            disabled={isProcessing || checkoutItemsCount === 0} 
            style={{ 
              opacity: (isProcessing || checkoutItemsCount === 0) ? 0.65 : 1, 
              cursor: (isProcessing || checkoutItemsCount === 0) ? 'not-allowed' : 'pointer' 
            }}
          >
            {isProcessing ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                <span>Đang xử lý đơn hàng...</span>
              </>
            ) : (
              <>
                <Lock size={16} />
                <span>Xác nhận & Thanh toán</span>
              </>
            )}
          </button>
        </div>
      </div>
    </main>
  );
};

export default CheckoutMain;
