import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ChevronRight, HeadphonesIcon, FileText, Check, 
  Map, Star, Download, Send, Image as ImageIcon,
  CheckCircle2, Clock, Receipt, X, ShieldCheck, Building2, Copy, AlertCircle, RefreshCw
} from 'lucide-react';
import './OrderDetailsMain.css';

const OrderDetailsMain = ({ order, onUpdate }) => {
  const [toast, setToast] = useState(null);
  const [chatMsg, setChatMsg] = useState('');
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [showQRModal, setShowQRModal] = useState(false);
  const chatEndRef = useRef(null);
  
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: order?.items?.[0]?.ArchitectName || 'KTS. Nguyễn Hoàng Nam',
      avatar: order?.items?.[0]?.ArchitectAvatar || '/images/avatar/architect-nam.png',
      content: `Xin chào quý khách! Tôi là kiến trúc sư phụ trách đơn hàng #HM${order?.OrderId}. Tôi đang tiến hành rà soát các tiêu chuẩn thiết kế và sẽ liên hệ trao đổi chi tiết phương án với bạn.`,
      time: order?.CreatedAt ? new Date(order.CreatedAt).toLocaleString('vi-VN', {hour: '2-digit', minute:'2-digit', day:'2-digit', month:'2-digit', year:'numeric'}) : 'Vừa xong',
      isMe: false
    }
  ]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleSendMessage = () => {
    if (!chatMsg.trim()) return;
    const newMsg = {
      id: Date.now(),
      sender: 'Bạn',
      avatar: 'https://ui-avatars.com/api/?name=User&background=EA580C&color=fff',
      content: chatMsg,
      time: new Date().toLocaleString('vi-VN', {hour: '2-digit', minute:'2-digit', day:'2-digit', month:'2-digit', year:'numeric'}),
      isMe: true,
      read: false
    };
    setMessages([...messages, newMsg]);
    setChatMsg('');
  };

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const validItems = order.items && order.items.length > 0 ? order.items : [];
  const calculatedTotal = Number(order.TotalAmount) || 0;

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price || 0);
  };

  const formatDate = (isoString) => {
    if (!isoString) return '—';
    const date = new Date(isoString);
    return date.toLocaleDateString('vi-VN') + ' - ' + date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
  };

  const isPaid = order.OrderStatus === 'Paid' || order.OrderStatus === 'Completed';
  const isPending = order.OrderStatus === 'PendingPayment';
  const isCancelled = order.OrderStatus === 'Cancelled';

  const paymentInstructions = order.paymentInstructions || {
    bankName: 'Techcombank',
    bankAccount: '19031234567890',
    accountHolder: 'CÔNG TY CỔ PHẦN HOMEMATCH',
    transferContent: `HM${order.OrderId}`,
    amount: calculatedTotal,
    qrCodeUrl: `https://img.vietqr.io/image/TCB-19031234567890-compact2.png?amount=${calculatedTotal}&addInfo=HM${order.OrderId}&accountName=CONG%20TY%20CP%20HOMEMATCH`
  };

  return (
    <div className="odm-container">
      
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
          <X size={16} style={{ cursor: 'pointer', marginLeft: 8 }} onClick={() => setToast(null)} />
        </div>
      )}
      
      {/* Breadcrumbs */}
      <div className="odm-breadcrumbs">
        <Link to="/">Trang chủ</Link>
        <ChevronRight size={14} />
        <Link to="/dashboard/don-mua-dich-vu">Đơn mua & Dịch vụ</Link>
        <ChevronRight size={14} />
        <span>Chi tiết đơn hàng #HM{order.OrderId}</span>
      </div>

      {/* Header */}
      <div className="odm-header">
        <div>
          <h1>Chi tiết đơn hàng #HM{order.OrderId}</h1>
          <p style={{ color: '#64748B', fontSize: '13px', margin: '4px 0 0' }}>
            Đặt ngày: {formatDate(order.CreatedAt)} • Tài khoản: {order.CustomerName || order.Email || 'Chính chủ'}
          </p>
        </div>
        <div className="odm-header-actions">
          {isPending && (
            <button 
              className="odm-btn-primary" 
              style={{ background: '#EA580C', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '8px', fontWeight: '700', cursor: 'pointer' }}
              onClick={() => setShowQRModal(true)}
            >
              <Building2 size={16} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 6 }} />
              Quét mã VietQR
            </button>
          )}
          <button className="odm-btn-outline" onClick={() => showToast('Yêu cầu hỗ trợ đã được chuyển tiếp đến bộ phận CSKH', 'info')}>
            <HeadphonesIcon size={16} /> Yêu cầu hỗ trợ
          </button>
        </div>
      </div>

      {/* Thông tin đơn hàng & Trạng thái thanh toán */}
      <div className="odm-block">
        <h3 className="odm-block-title">Thông tin đơn hàng & Thanh toán</h3>
        <div className="odm-info-grid">
          <div className="odm-info-item">
            <span className="odm-ii-label">Mã đơn hàng</span>
            <span className="odm-ii-value flex-align">
              #HM{order.OrderId}
              <FileText 
                size={14} 
                className="icon-copy" 
                onClick={() => { navigator.clipboard.writeText(`HM${order.OrderId}`); showToast('Đã sao chép mã đơn hàng'); }} 
                style={{ cursor: 'pointer', color: '#EA580C' }} 
                title="Sao chép mã"
              />
            </span>
          </div>

          <div className="odm-info-item">
            <span className="odm-ii-label">Ngày khởi tạo</span>
            <span className="odm-ii-value">{formatDate(order.CreatedAt)}</span>
          </div>

          <div className="odm-info-item">
            <span className="odm-ii-label">Trạng thái đơn hàng</span>
            <span className="odm-ii-value">
              <span className={`odm-badge badge-${isPaid ? 'success' : isCancelled ? 'red' : 'green'}`} style={{
                background: isPaid ? '#ECFDF5' : isCancelled ? '#FEF2F2' : '#FFFBEB',
                color: isPaid ? '#059669' : isCancelled ? '#DC2626' : '#D97706',
                border: `1px solid ${isPaid ? '#A7F3D0' : isCancelled ? '#FECACA' : '#FDE68A'}`
              }}>
                {order.OrderStatus === 'PendingPayment' ? 'Chờ thanh toán' : 
                 order.OrderStatus === 'Paid' ? 'Đã thanh toán' : 
                 order.OrderStatus === 'Cancelled' ? 'Đã hủy' : 'Hoàn thành'}
              </span>
            </span>
          </div>

          <div className="odm-info-item">
            <span className="odm-ii-label">Phương thức thanh toán</span>
            <span className="odm-ii-value">
              {order.PaymentMethod === 'bank_transfer' ? 'Chuyển khoản VietQR (Techcombank)' : 
               order.PaymentMethod === 'sandbox_card' ? 'Thẻ tín dụng / Ghi nợ (Sandbox)' : order.PaymentMethod}
            </span>
          </div>

          {order.ShippingAddress && (
            <div className="odm-info-item" style={{ gridColumn: 'span 2' }}>
              <span className="odm-ii-label">Địa chỉ & Ghi chú nhận hồ sơ</span>
              <span className="odm-ii-value">{order.ShippingAddress}</span>
            </div>
          )}

          {order.payment && (
            <div className="odm-info-item" style={{ gridColumn: 'span 2', background: '#F8FAFC', padding: '12px', borderRadius: '8px' }}>
              <span className="odm-ii-label">Thông tin giao dịch đối soát</span>
              <span className="odm-ii-value" style={{ fontSize: '13px', display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                <span>Mã GD: <strong>{order.payment.TransactionId || 'TXN-HM' + order.OrderId}</strong></span>
                <span>Trạng thái GD: <strong style={{ color: order.payment.PaymentStatus === 'Success' ? '#059669' : '#D97706' }}>{order.payment.PaymentStatus}</strong></span>
                <span>Thời điểm: {formatDate(order.payment.PaymentDate)}</span>
              </span>
            </div>
          )}
        </div>

        <div className="odm-info-total">
          <span className="odm-ii-label">Tổng tiền đơn hàng:</span>
          <span className="odm-total-val">
            {formatPrice(calculatedTotal)}
            <span className="odm-total-sub">
              ({isPaid ? 'Đã thanh toán đủ' : isCancelled ? 'Đơn đã hủy' : 'Chưa thanh toán'})
            </span>
          </span>
        </div>
      </div>

      {/* Sản phẩm / Dịch vụ đã mua (Real joined data) */}
      <div className="odm-block">
        <h3 className="odm-block-title">Danh sách sản phẩm ({validItems.length})</h3>
        {validItems.map((item, index) => (
          <div key={item.OrderItemId || index} className="odm-product-card" style={{ marginBottom: '16px' }}>
            <div className="odm-pc-img">
              <img 
                src={item.ProductImage || "/images/thiet-ke/design-1.jpg"} 
                alt={item.ProductName}
                onError={(e) => { e.target.src = '/images/thiet-ke/design-1.jpg'; }}
              />
            </div>
            <div className="odm-pc-content">
              <h4 className="odm-pc-title">{item.ProductName}</h4>
              <div className="odm-pc-tags">
                <span className="odm-pc-tag blue">Phân loại: <strong>{item.ProductCategory}</strong></span>
                <span className="odm-pc-tag gray">Số lượng: <strong>{item.Quantity}</strong></span>
                <span className="odm-pc-tag orange" style={{ background: '#FFF7ED', color: '#EA580C' }}>
                  Đơn giá: <strong>{formatPrice(item.UnitPrice)}</strong>
                </span>
              </div>
              
              <div className="odm-pc-split">
                <div className="odm-pc-left">
                  <div className="odm-pc-architect">
                    <span className="odm-pca-label">Kiến trúc sư phụ trách:</span>
                    <div className="odm-pca-info">
                      <img src={item.ArchitectAvatar || "/images/avatar/architect-nam.png"} alt="KTS" />
                      <div className="odm-pca-text">
                        <span className="odm-pca-name">{item.ArchitectName || 'KTS. Nguyễn Hoàng Nam'}</span>
                        <span className="odm-pca-rating"><Star size={12} fill="#F59E0B" color="#F59E0B" /> 4.9 <span className="light">(150+ dự án hoàn thành)</span></span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="odm-pc-includes">
                    <span className="odm-pci-label">Hồ sơ bao gồm:</span>
                    <ul>
                      <li><Check size={14} color="#10B981" /> Hồ sơ thiết kế kiến trúc kỹ thuật chuẩn xây dựng</li>
                      <li><Check size={14} color="#10B981" /> Bản vẽ chi tiết kết cấu móng, cột, dầm, sàn</li>
                      <li><Check size={14} color="#10B981" /> Bản vẽ điện, cấp thoát nước & thông gió (MEP)</li>
                      <li><Check size={14} color="#10B981" /> Phối cảnh 3D mặt tiền và các góc nhìn trực quan</li>
                    </ul>
                  </div>
                </div>
                
                <div className="odm-pc-right">
                  <div className="odm-pcr-item">
                    <span className="odm-pcr-label">Số lượng</span>
                    <span className="odm-pcr-value">{item.Quantity}</span>
                  </div>
                  <div className="odm-pcr-item">
                    <span className="odm-pcr-label">Đơn giá snapshot</span>
                    <span className="odm-pcr-value">{formatPrice(item.UnitPrice)}</span>
                  </div>
                  <div className="odm-pcr-item border-top">
                    <span className="odm-pcr-label">Thành tiền</span>
                    <span className="odm-pcr-value bold" style={{ color: '#EA580C', fontSize: '15px' }}>
                      {formatPrice(item.LineTotal || (item.UnitPrice * item.Quantity))}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tiến độ dự án & Lịch sử trạng thái */}
      <div className="odm-block">
        <h3 className="odm-block-title">Lịch sử trạng thái & Tiến độ</h3>
        <div className="odm-progress-section">
          
          <div className="odm-progress-steps">
            {order.history && order.history.length > 0 ? (
              order.history.map((hist, index) => (
                <div key={hist.HistoryId || index} className="odm-ps-step completed" style={{ marginBottom: 12 }}>
                  <div className="odm-ps-icon" style={{ background: hist.Status === 'Paid' ? '#10B981' : hist.Status === 'Cancelled' ? '#EF4444' : '#D97706' }}>
                    <CheckCircle2 size={16} />
                  </div>
                  <div className="odm-ps-text" style={{ fontWeight: 700 }}>
                    {hist.Status === 'PendingPayment' ? 'Chờ thanh toán' : 
                     hist.Status === 'Paid' ? 'Đã thanh toán' : 
                     hist.Status === 'Cancelled' ? 'Đã hủy' : hist.Status}
                  </div>
                  <div className="odm-ps-date">
                    {formatDate(hist.CreatedAt)}
                    {hist.Notes && (
                      <div style={{ fontSize: '12px', fontWeight: 'normal', color: '#475569', marginTop: '2px' }}>
                        {hist.Notes}
                      </div>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="odm-ps-step active">
                <div className="odm-ps-icon"><CheckCircle2 size={16} /></div>
                <div className="odm-ps-text">Khởi tạo đơn hàng</div>
                <div className="odm-ps-date">{formatDate(order.CreatedAt)}</div>
              </div>
            )}
          </div>

          <div className="odm-progress-overall">
            <div className="odm-po-top">
              <span className="odm-po-label">Tiến độ tổng thể</span>
              <span className="odm-po-percent">{order.OrderStatus === 'Completed' ? '100%' : isPaid ? '50%' : isCancelled ? '0%' : '15%'}</span>
            </div>
            <div className="odm-po-bar-bg">
              <div 
                className="odm-po-bar-fill" 
                style={{
                  width: order.OrderStatus === 'Completed' ? '100%' : isPaid ? '50%' : isCancelled ? '0%' : '15%',
                  background: isCancelled ? '#EF4444' : isPaid ? '#10B981' : '#EA580C'
                }}
              ></div>
            </div>
          </div>

        </div>
      </div>

      {/* Trao đổi trực tiếp về đơn hàng */}
      <div className="odm-block">
        <h3 className="odm-block-title">Trao đổi trực tiếp với Kiến trúc sư</h3>
        <div className="odm-chat-box">
          <div className="odm-chat-messages">
            {messages.map(msg => (
              <div key={msg.id} className={`odm-chat-msg ${msg.isMe ? 'right' : 'left'}`}>
                {!msg.isMe && <img src={msg.avatar} alt="Avatar" className="odm-chat-avatar" />}
                <div className="odm-chat-bubble-wrap">
                  {!msg.isMe && <span className="odm-chat-name">{msg.sender}</span>}
                  <div className="odm-chat-bubble">
                    {msg.content}
                  </div>
                  <span className="odm-chat-time">
                    {msg.time} {msg.isMe && <Check size={14} color={msg.read ? "#10B981" : "#94A3B8"} />}
                  </span>
                </div>
                {msg.isMe && <img src={msg.avatar} alt="User" className="odm-chat-avatar" />}
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          <div className="odm-chat-input-area">
            <input 
              type="text" 
              placeholder="Nhập nội dung trao đổi kỹ thuật với KTS..." 
              className="odm-chat-input" 
              value={chatMsg}
              onChange={e => setChatMsg(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSendMessage()}
            />
            <button className="odm-chat-send" onClick={handleSendMessage}><Send size={16} /></button>
          </div>
        </div>
      </div>

      {/* Đánh giá dịch vụ (Khi đã hoàn thành) */}
      {isPaid && (
        <div className="odm-block">
          <h3 className="odm-block-title">Đánh giá chất lượng thiết kế & dịch vụ</h3>
          <div className="odm-review-box">
            <span className="odm-review-text">Đóng góp ý kiến của quý khách giúp HomeMatch và Kiến trúc sư nâng cao chất lượng phục vụ:</span>
            <div className="odm-review-stars">
              {[1, 2, 3, 4, 5].map(star => (
                <Star 
                  key={star} 
                  size={26} 
                  fill={(hoverRating || rating) >= star ? "#F59E0B" : "transparent"} 
                  color={(hoverRating || rating) >= star ? "#F59E0B" : "#CBD5E1"} 
                  strokeWidth={1.5} 
                  style={{ cursor: 'pointer', transition: 'all 0.2s' }}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => setRating(star)}
                />
              ))}
            </div>
            <button 
              className={`odm-btn-disabled ${rating > 0 ? 'active' : ''}`} 
              style={rating > 0 ? { background: '#0F172A', color: '#fff', cursor: 'pointer' } : {}}
              onClick={() => rating > 0 && showToast(`Cảm ơn bạn đã gửi đánh giá ${rating} sao!`, 'success')}
            >
              Gửi đánh giá
            </button>
          </div>
        </div>
      )}

      {/* VIETQR PAYMENT MODAL */}
      {showQRModal && (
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
        }} onClick={() => setShowQRModal(false)}>
          <div style={{
            background: '#fff',
            borderRadius: '16px',
            maxWidth: '540px',
            width: '100%',
            padding: '28px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.2)'
          }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ margin: 0, fontSize: '18px', color: '#0F172A' }}>Thanh toán đơn hàng #HM{order.OrderId}</h3>
              <X size={20} style={{ cursor: 'pointer' }} onClick={() => setShowQRModal(false)} />
            </div>

            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
              <img 
                src={paymentInstructions.qrCodeUrl} 
                alt="VietQR" 
                style={{ width: '200px', height: '200px', margin: '0 auto', display: 'block' }} 
              />
              <span style={{ fontSize: '12px', color: '#64748B', display: 'block', marginTop: '8px' }}>
                Quét bằng mọi ứng dụng ngân hàng để chuyển khoản Napas 24/7
              </span>
            </div>

            <div style={{ background: '#F8FAFC', padding: '16px', borderRadius: '10px', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#64748B' }}>Ngân hàng:</span>
                <strong>{paymentInstructions.bankName}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#64748B' }}>Số tài khoản:</span>
                <strong style={{ fontFamily: 'monospace', fontSize: '14px' }}>{paymentInstructions.bankAccount}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#64748B' }}>Chủ tài khoản:</span>
                <strong>{paymentInstructions.accountHolder}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#64748B' }}>Số tiền:</span>
                <strong style={{ color: '#EA580C', fontSize: '15px' }}>{formatPrice(calculatedTotal)}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#64748B' }}>Nội dung chuyển khoản:</span>
                <strong style={{ color: '#2563EB', fontFamily: 'monospace', fontSize: '15px' }}>{paymentInstructions.transferContent}</strong>
              </div>
            </div>

            <div style={{ marginTop: '20px', display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
              <button 
                type="button" 
                onClick={() => setShowQRModal(false)} 
                style={{ padding: '10px 18px', background: '#F1F5F9', border: '1px solid #CBD5E1', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' }}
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

export default OrderDetailsMain;
