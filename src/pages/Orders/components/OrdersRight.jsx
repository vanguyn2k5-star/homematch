import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, DollarSign, Clock, LayoutTemplate, Activity, CheckCircle, XCircle, Star, PlusSquare, UserCircle, Search, ShoppingCart, ArrowRight } from 'lucide-react';
import { useAppContext } from '../../../context/AppContext';
import './OrdersRight.css';

const mockOrders = [
  {
    id: 'HM240831015',
    date: '2024-08-31T10:30:00Z',
    status: 'completed',
    items: [{ name: 'Thiết kế kiến trúc nhà phố 3 tầng hiện đại', image: '/images/thiet-ke/design-1.jpg' }],
    total: 75000000,
    archName: 'KTS. Nguyễn Hoàng Nam',
    archAvatar: '/images/avatar/architect-nam.png'
  },
  {
    id: 'HM240828097',
    date: '2024-08-28T14:20:00Z',
    status: 'designing',
    progress: 60,
    items: [{ name: 'Thiết kế nội thất biệt thự vườn nghỉ dưỡng', image: '/images/thiet-ke/design-2.jpg' }],
    total: 40000000,
    archName: 'KTS. Trần Minh Đức',
    archAvatar: '/images/avatar/architect_duc.png'
  },
  {
    id: 'HM240825063',
    date: '2024-08-25T09:15:00Z',
    status: 'deploying',
    progress: 30,
    items: [{ name: 'Hồ sơ triển khai & bản vẽ kỹ thuật', image: '/images/thiet-ke/design-3.jpg' }],
    total: 15000000,
    archName: 'KTS. Phạm Gia Hưng',
    archAvatar: '/images/avatar/architect_hung.png'
  },
];

const OrdersRight = () => {
  const navigate = useNavigate();
  const { orders: contextOrders } = useAppContext();
  const allOrders = [...contextOrders, ...mockOrders];

  const stats = {
    total: allOrders.length,
    spending: allOrders.reduce((sum, order) => sum + (order.total || 0), 0),
    processing: allOrders.filter(o => o.status === 'pending' || o.status === 'processing').length,
    designing: allOrders.filter(o => o.status === 'designing').length,
    deploying: allOrders.filter(o => o.status === 'deploying').length,
    completed: allOrders.filter(o => o.status === 'completed').length,
    cancelled: allOrders.filter(o => o.status === 'cancelled').length,
    pendingReview: allOrders.filter(o => o.status === 'completed').length, // assume completed needs review
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  return (

    <div className="or-container">
      
      {/* Tổng quan đơn hàng */}
      <div className="or-block">
        <div className="or-block-header">
          <h3>Tổng quan đơn hàng</h3>
          <a href="#" onClick={(e) => { e.preventDefault(); navigate('/dashboard/bao-cao'); }} className="or-link">Xem báo cáo</a>
        </div>
        <div className="or-stats-grid">
          
          <div className="or-stat-card full-width">
            <div className="or-sc-icon blue"><FileText size={16} /></div>
            <div className="or-sc-info">
              <span className="or-sc-title">Tất cả đơn hàng</span>
              <span className="or-sc-value">{stats.total}</span>
              <span className="or-sc-desc">Đơn hàng</span>
            </div>
          </div>

          <div className="or-stat-card full-width">
            <div className="or-sc-icon green"><DollarSign size={16} /></div>
            <div className="or-sc-info">
              <span className="or-sc-title">Tổng chi tiêu</span>
              <span className="or-sc-value">{formatPrice(stats.spending)}</span>
              <span className="or-sc-desc">Tổng giá trị</span>
            </div>
          </div>

          <div className="or-stat-card">
            <div className="or-sc-icon orange"><Clock size={16} /></div>
            <div className="or-sc-info">
              <span className="or-sc-title">Đang xử lý</span>
              <span className="or-sc-value">{stats.processing}</span>
              <span className="or-sc-desc">Đơn hàng</span>
            </div>
          </div>

          <div className="or-stat-card">
            <div className="or-sc-icon purple"><LayoutTemplate size={16} /></div>
            <div className="or-sc-info">
              <span className="or-sc-title">Đang thiết kế</span>
              <span className="or-sc-value">{stats.designing}</span>
              <span className="or-sc-desc">Đơn hàng</span>
            </div>
          </div>

          <div className="or-stat-card">
            <div className="or-sc-icon orange"><Activity size={16} /></div>
            <div className="or-sc-info">
              <span className="or-sc-title">Đang triển khai</span>
              <span className="or-sc-value">{stats.deploying}</span>
              <span className="or-sc-desc">Đơn hàng</span>
            </div>
          </div>

          <div className="or-stat-card">
            <div className="or-sc-icon green"><CheckCircle size={16} /></div>
            <div className="or-sc-info">
              <span className="or-sc-title">Đã hoàn thành</span>
              <span className="or-sc-value">{stats.completed}</span>
              <span className="or-sc-desc">Đơn hàng</span>
            </div>
          </div>

          <div className="or-stat-card">
            <div className="or-sc-icon red"><XCircle size={16} /></div>
            <div className="or-sc-info">
              <span className="or-sc-title">Đã hủy / Hoàn tiền</span>
              <span className="or-sc-value">{stats.cancelled}</span>
              <span className="or-sc-desc">Đơn hàng</span>
            </div>
          </div>

          <div className="or-stat-card">
            <div className="or-sc-icon gray"><Star size={16} /></div>
            <div className="or-sc-info">
              <span className="or-sc-title">Chờ đánh giá</span>
              <span className="or-sc-value">{stats.pendingReview}</span>
              <span className="or-sc-desc">Đơn hàng</span>
            </div>
          </div>

        </div>
      </div>

      {/* Thao tác nhanh */}
      <div className="or-block">
        <h3 className="or-block-title">Thao tác nhanh</h3>
        <div className="or-actions-grid">
          
          <div className="or-action-card" onClick={() => navigate('/dashboard/quan-ly-du-an')} style={{cursor: 'pointer'}}>
            <div className="or-ac-icon blue"><PlusSquare size={20} /></div>
            <div className="or-ac-title">Tạo dự án<br/>mới</div>
          </div>

          <div className="or-action-card" onClick={() => navigate('/yeu-cau-tu-van')} style={{cursor: 'pointer'}}>
            <div className="or-ac-icon green"><UserCircle size={20} /></div>
            <div className="or-ac-title">Yêu cầu tư<br/>vấn</div>
          </div>

          <div className="or-action-card" onClick={() => navigate('/kien-truc-su')} style={{cursor: 'pointer'}}>
            <div className="or-ac-icon blue"><Search size={20} /></div>
            <div className="or-ac-title">Tìm kiến<br/>trúc sư</div>
          </div>

          <div className="or-action-card" onClick={() => navigate('/gio-hang')} style={{cursor: 'pointer'}}>
            <div className="or-ac-icon orange"><ShoppingCart size={20} /></div>
            <div className="or-ac-title">Giỏ hàng<br/>của tôi</div>
          </div>

        </div>
      </div>

      {/* Cần hỗ trợ */}
      <div className="or-support">
        <div className="or-support-content">
          <h3 className="or-support-title">Bạn cần tư vấn?</h3>
          <p className="or-support-desc">Đội ngũ HomeMatch luôn sẵn sàng hỗ trợ bạn 24/7.</p>
          <button className="or-support-btn" onClick={() => navigate('/dashboard/tro-giup')}>Liên hệ ngay <ArrowRight size={14} /></button>
        </div>
        <img src="/images/support-robot.png" alt="Robot Support" className="or-support-img" />
      </div>

    </div>
  );
};

export default OrdersRight;
