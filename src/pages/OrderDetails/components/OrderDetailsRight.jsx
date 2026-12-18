import React, { useState } from 'react';
import { 
  BadgeCheck, Star, Edit3, History, Calendar, XCircle, 
  ShieldAlert, ChevronRight, ArrowRight, X, CreditCard, Clock, RefreshCw, CheckCircle2 
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cancelOrder, payOrder } from '../../../services/orderService';
import './OrderDetailsRight.css';

const OrderDetailsRight = ({ order, onUpdate }) => {
  const navigate = useNavigate();
  const [toast, setToast] = useState(null);
  const [activeModal, setActiveModal] = useState(null);
  const [modalInput, setModalInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const calculatedTotal = Number(order.TotalAmount) || 0;
  const isPaid = order.OrderStatus === 'Paid' || order.OrderStatus === 'Completed';
  const isPending = order.OrderStatus === 'PendingPayment';
  const isCancelled = order.OrderStatus === 'Cancelled';

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price || 0);
  };

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleModalSubmit = async () => {
    if (activeModal === 'cancel') {
      if (!modalInput.trim()) {
        showToast('Vui lòng nhập lý do hủy đơn hàng', 'error');
        return;
      }
      try {
        setIsProcessing(true);
        const updatedOrder = await cancelOrder(order.OrderId, modalInput);
        onUpdate(updatedOrder);
        showToast('Đã hủy đơn hàng thành công');
      } catch (error) {
        showToast(error.message || 'Lỗi khi hủy đơn hàng', 'error');
      } finally {
        setIsProcessing(false);
      }
    } else {
      if (activeModal === 'edit') showToast('Đã ghi nhận yêu cầu chỉnh sửa phương án thiết kế!');
      if (activeModal === 'extend') showToast('Đã gửi yêu cầu gia hạn thời gian bàn giao!');
      if (activeModal === 'refund') showToast('Yêu cầu hoàn tiền đã được chuyển đến bộ phận kế toán.');
    }
    setActiveModal(null);
    setModalInput('');
  };

  const handlePayOrder = async () => {
    try {
      setIsProcessing(true);
      const updatedOrder = await payOrder(order.OrderId);
      onUpdate(updatedOrder);
      showToast('Xác nhận thanh toán thành công!');
    } catch (error) {
      showToast(error.message || 'Thanh toán thất bại', 'error');
    } finally {
      setIsProcessing(false);
    }
  };

  // Get primary architect info from items if available
  const primaryItem = order.items && order.items.length > 0 ? order.items[0] : null;
  const architectName = primaryItem?.ArchitectName || 'KTS. Nguyễn Hoàng Nam';
  const architectAvatar = primaryItem?.ArchitectAvatar || '/images/avatar/architect-nam.png';

  return (
    <>
      <aside className="odr-container">
        
        {/* Kiến trúc sư phụ trách */}
        <div className="odr-block">
          <h3 className="odr-block-title">Kiến trúc sư phụ trách</h3>
          <div className="odr-architect">
            <div className="odr-arch-top">
              <img src={architectAvatar} alt="KTS" className="odr-arch-avatar" />
              <div className="odr-arch-info">
                <span className="odr-arch-name">
                  {architectName} <BadgeCheck size={14} color="#3B82F6" className="ml-1" />
                </span>
                <span className="odr-arch-role">Kiến trúc sư chủ trì thiết kế</span>
                <span className="odr-arch-rating"><Star size={12} fill="#F59E0B" color="#F59E0B" /> 4.9 <span className="light">(150+ dự án)</span></span>
                <span className="odr-arch-exp">Kinh nghiệm: 8+ năm</span>
              </div>
            </div>
            
            <div className="odr-arch-actions">
              <button 
                type="button" 
                className="odr-btn-outline" 
                onClick={() => navigate('/kien-truc-su')}
              >
                Xem hồ sơ
              </button>
              <button 
                type="button" 
                className="odr-btn-primary" 
                onClick={() => navigate('/dashboard/tin-nhan')}
              >
                Nhắn tin
              </button>
            </div>
            
            <div className="odr-arch-stats">
              <div className="odr-stat-item">
                <span className="odr-stat-icon"><History size={14} /></span>
                <span className="odr-stat-text"><strong>189+</strong> Dự án thiết kế hoàn thành</span>
              </div>
              <div className="odr-stat-item">
                <span className="odr-stat-icon"><Star size={14} /></span>
                <span className="odr-stat-text"><strong>98%</strong> Khách hàng đánh giá hài lòng</span>
              </div>
              <div className="odr-stat-item">
                <span className="odr-stat-icon"><Clock size={14} /></span>
                <span className="odr-stat-text">Thời gian phản hồi: <strong>~ 15 phút</strong></span>
              </div>
            </div>
          </div>
        </div>

        {/* Thao tác đơn hàng */}
        <div className="odr-block">
          <h3 className="odr-block-title">Thao tác đơn hàng</h3>
          <div className="odr-actions-list">
            {isPending && (
              <button 
                type="button" 
                className="odr-action-btn" 
                onClick={() => navigate(`/thanh-toan-thanh-cong?orderId=${order.OrderId}`)}
                style={{ background: '#FFF7ED', border: '1px solid #FED7AA' }}
              >
                <div className="odr-ab-left" style={{ color: '#EA580C', fontWeight: 700 }}>
                  <CreditCard size={16} /> Thanh toán qua VietQR
                </div>
                <ChevronRight size={16} />
              </button>
            )}

            {isPaid && (
              <button type="button" className="odr-action-btn" onClick={() => setActiveModal('edit')}>
                <div className="odr-ab-left"><Edit3 size={16} /> Yêu cầu chỉnh sửa bản vẽ</div>
                <ChevronRight size={16} />
              </button>
            )}

            <button type="button" className="odr-action-btn" onClick={() => setActiveModal('extend')}>
              <div className="odr-ab-left"><Calendar size={16} /> Gia hạn thời gian bàn giao</div>
              <ChevronRight size={16} />
            </button>
            
            {order.OrderStatus !== 'Cancelled' && order.OrderStatus !== 'Completed' && (
              <button 
                type="button" 
                className="odr-action-btn" 
                onClick={() => setActiveModal('cancel')}
                style={{ color: '#DC2626' }}
              >
                <div className="odr-ab-left"><XCircle size={16} /> Hủy đơn hàng</div>
                <ChevronRight size={16} />
              </button>
            )}

            {isPaid && (
              <button type="button" className="odr-action-btn" onClick={() => setActiveModal('refund')}>
                <div className="odr-ab-left"><ShieldAlert size={16} /> Yêu cầu hoàn tiền</div>
                <ChevronRight size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Tóm tắt tài chính đơn hàng */}
        <div className="odr-block">
          <h3 className="odr-block-title">Tóm tắt tài chính</h3>
          <div className="odr-summary">
            <div className="odr-sum-item">
              <span className="odr-sum-label">Tạm tính ({order.items?.length || 1} sản phẩm)</span>
              <span className="odr-sum-value">{formatPrice(calculatedTotal)}</span>
            </div>
            <div className="odr-sum-item">
              <span className="odr-sum-label">Chiết khấu / Ưu đãi</span>
              <span className="odr-sum-value" style={{ color: '#059669' }}>0đ</span>
            </div>
            <div className="odr-sum-item">
              <span className="odr-sum-label">Thuế VAT & Phí nền tảng</span>
              <span className="odr-sum-value">Đã bao gồm</span>
            </div>
            
            <div className="odr-sum-total border-top">
              <span className="odr-sum-label bold">Tổng phải trả</span>
              <div className="odr-sum-total-val">
                <span className="val">{formatPrice(calculatedTotal)}</span>
              </div>
            </div>

            <div className="odr-sum-item" style={{ marginTop: '8px', paddingTop: '8px', borderTop: '1px dashed #E2E8F0' }}>
              <span className="odr-sum-label">Đã thanh toán:</span>
              <strong style={{ color: isPaid ? '#059669' : '#64748B' }}>
                {isPaid ? formatPrice(calculatedTotal) : '0đ'}
              </strong>
            </div>

            <div className="odr-sum-item">
              <span className="odr-sum-label">Còn lại:</span>
              <strong style={{ color: isPaid ? '#64748B' : '#EA580C' }}>
                {isPaid ? '0đ' : formatPrice(calculatedTotal)}
              </strong>
            </div>
          </div>
        </div>

        {/* Hỗ trợ 24/7 */}
        <div className="odr-banner odr-support-banner mt-24">
          <div className="odr-banner-content">
            <h3 className="odr-banner-title">Cần trợ giúp chuyên môn?</h3>
            <p className="odr-banner-desc">Đội ngũ kỹ sư HomeMatch luôn sẵn sàng giải đáp thắc mắc bản vẽ và thi công.</p>
            <button 
              type="button" 
              className="odr-banner-btn-outline" 
              onClick={() => navigate('/dashboard/tro-giup')}
            >
              Liên hệ CSKH <ArrowRight size={14} />
            </button>
          </div>
        </div>

      </aside>
        
      {toast && (
        <div className={`hm-toast hm-toast-${toast.type}`} style={{ zIndex: 10000 }}>
          {toast.message}
          <X size={16} style={{ marginLeft: 12, cursor: 'pointer', flexShrink: 0 }} onClick={() => setToast(null)} />
        </div>
      )}

      {/* MODAL ACTION HANDLER */}
      {activeModal && (
        <div className="odr-modal-overlay" onClick={() => setActiveModal(null)}>
          <div className="odr-modal" onClick={e => e.stopPropagation()}>
            <div className="odr-modal-header">
              <h3>
                {activeModal === 'edit' && 'Yêu cầu chỉnh sửa bản vẽ'}
                {activeModal === 'extend' && 'Gia hạn thời gian bàn giao'}
                {activeModal === 'cancel' && 'Xác nhận hủy đơn hàng'}
                {activeModal === 'refund' && 'Yêu cầu hoàn tiền'}
              </h3>
              <X size={20} className="odr-modal-close" onClick={() => setActiveModal(null)} />
            </div>
            <div className="odr-modal-body">
              <p className="odr-modal-desc">
                {activeModal === 'edit' && 'Vui lòng mô tả chi tiết các phần bạn muốn KTS điều chỉnh trong bản vẽ kiến trúc.'}
                {activeModal === 'extend' && 'Bạn muốn gia hạn thêm bao nhiêu ngày làm việc để hoàn thiện hồ sơ?'}
                {activeModal === 'cancel' && 'Bạn có chắc chắn muốn hủy đơn hàng này? Vui lòng nhập lý do cụ thể. Thao tác hủy sẽ được ghi lại trong lịch sử đối soát.'}
                {activeModal === 'refund' && 'Vui lòng cung cấp lý do bạn yêu cầu hoàn tiền cho đơn hàng này.'}
              </p>
              
              <textarea 
                className="odr-modal-input" 
                placeholder={activeModal === 'cancel' ? 'Nhập lý do hủy đơn hàng...' : 'Nhập nội dung chi tiết...'}
                value={modalInput}
                onChange={e => setModalInput(e.target.value)}
              />
            </div>
            <div className="odr-modal-footer">
              <button type="button" className="odr-btn-outline" onClick={() => setActiveModal(null)}>Hủy bỏ</button>
              <button 
                type="button" 
                className={`odr-btn-primary ${activeModal === 'cancel' ? 'danger' : ''}`}
                onClick={handleModalSubmit}
                disabled={isProcessing}
              >
                {isProcessing ? 'Đang xử lý...' : 'Xác nhận gửi'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default OrderDetailsRight;
