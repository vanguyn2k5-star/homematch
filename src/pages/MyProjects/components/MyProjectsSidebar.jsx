import React from 'react';
import { Home, FolderOpen, Briefcase, UserCircle, MessageSquare, Heart, Clock, ShoppingBag, ShoppingCart, CreditCard, User, Users, Settings, HelpCircle, ArrowRight, Star, LayoutDashboard } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './MyProjectsSidebar.css';

const topMenuItems = [
  { icon: LayoutDashboard, label: 'Tổng quan', path: '/dashboard' },
  { icon: Home, label: 'My Home', path: '/my-home' },
  { icon: FolderOpen, label: 'Dự án của tôi', path: '/my-projects' },
  { icon: UserCircle, label: 'Yêu cầu tư vấn', badge: 3, path: '/quan-ly-tu-van' },
  { icon: MessageSquare, label: 'Tin nhắn', badge: 2, path: '/dashboard/tin-nhan' },
  { icon: Heart, label: 'Yêu thích', path: '/dashboard/yeu-thich' },
  { icon: Clock, label: 'Đã xem gần đây', path: '/dashboard/da-xem-gan-day' },
];

const bottomMenuItems = [
  { icon: ShoppingBag, label: 'Đơn mua & Dịch vụ', path: '/dashboard/don-mua-dich-vu' },
  { icon: ShoppingCart, label: 'Giỏ hàng & Thanh toán', path: '/gio-hang' },
  { icon: CreditCard, label: 'Ví giao dịch', path: '/dashboard/vi-giao-dich' },
  { icon: User, label: 'Hồ sơ của tôi', path: '/dashboard/ho-so' },
  { icon: Users, label: 'Kiến trúc sư đã theo dõi', path: '/dashboard/kts-theo-doi' },
  { icon: Settings, label: 'Cài đặt', path: '/dashboard/cai-dat' },
  { icon: HelpCircle, label: 'Trung tâm hỗ trợ', path: '/dashboard/tro-giup' },
];

const MyProjectsSidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <aside className="mp-sidebar">
      <nav className="mp-sidebar-nav">
        <div className="mp-sidebar-group">
          {topMenuItems.map((item, idx) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link key={idx} to={item.path} className={`mp-sidebar-item ${isActive ? 'active' : ''}`}>
                <Icon size={18} strokeWidth={isActive ? 2.5 : 1.5} />
                <span>{item.label}</span>
                {item.badge && <span className="mp-sidebar-badge">{item.badge}</span>}
                <div className="sidebar-sparkle"></div>
              </Link>
            );
          })}
        </div>
        
        <div className="mp-sidebar-divider"></div>

        <div className="mp-sidebar-group">
          {bottomMenuItems.map((item, idx) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link key={idx} to={item.path} className={`mp-sidebar-item ${isActive ? 'active' : ''}`}>
                <Icon size={18} strokeWidth={isActive ? 2.5 : 1.5} />
                <span>{item.label}</span>
                <div className="sidebar-sparkle"></div>
              </Link>
            );
          })}
        </div>
      </nav>

      <div className="mp-sidebar-premium">
        <p className="mp-premium-title">Nâng cấp <span className="premium-text">Premium</span> <Star size={14} fill="#F59E0B" color="#F59E0B" className="premium-star" /></p>
        <p className="mp-premium-desc">Mở khóa tất cả tính năng cao cấp và ưu đãi độc quyền.</p>
        <button className="mp-premium-btn" onClick={() => navigate('/cai-dat')}>Nâng cấp ngay <ArrowRight size={14} /></button>
      </div>
    </aside>
  );
};

export default MyProjectsSidebar;
