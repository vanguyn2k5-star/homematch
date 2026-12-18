import React from 'react';
import { Home, FolderOpen, Briefcase, UserCircle, MessageSquare, Heart, Clock, ShoppingBag, CreditCard, User, Users, Settings, HelpCircle, ArrowRight, Star, ShoppingCart } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import './CartSidebar.css';

const topMenuItems = [
  { icon: Home, label: 'Tổng quan', path: '/dashboard' },
  { icon: Home, label: 'My Home', path: '/my-home' },
  { icon: FolderOpen, label: 'Dự án của tôi', path: '/my-projects' },
  { icon: UserCircle, label: 'Yêu cầu tư vấn', badge: 3, path: '/quan-ly-tu-van' },
  { icon: MessageSquare, label: 'Tin nhắn', badge: 2, path: '/dashboard/tin-nhan' },
  { icon: Heart, label: 'Yêu thích', path: '/dashboard/yeu-thich' },
  { icon: Clock, label: 'Đã xem gần đây', path: '/dashboard/da-xem-gan-day' },
];

const bottomMenuItems = [
  { icon: ShoppingCart, label: 'Giỏ hàng', path: '/gio-hang' },
  { icon: ShoppingBag, label: 'Đơn mua & Dịch vụ', path: '/dashboard/don-mua-dich-vu' },
  { icon: User, label: 'Hồ sơ cá nhân', path: '/dashboard/ho-so' },
  { icon: Users, label: 'Chia sẻ & Cộng tác dự án', path: '/dashboard/cong-tac-du-an' },
  { icon: Settings, label: 'Cài đặt', path: '/dashboard/cai-dat' },
  { icon: HelpCircle, label: 'Trung tâm hỗ trợ', path: '/dashboard/tro-giup' },
];

const CartSidebar = () => {
  const location = useLocation();

  return (
    <aside className="c-sidebar">
      <nav className="c-sidebar-nav">
        <div className="c-sidebar-group">
          {topMenuItems.map((item, idx) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link key={idx} to={item.path} className={`c-sidebar-item ${isActive ? 'active' : ''}`}>
                <Icon size={18} strokeWidth={isActive ? 2.5 : 1.5} />
                <span>{item.label}</span>
                {item.badge && <span className="c-sidebar-badge">{item.badge}</span>}
                <div className="sidebar-sparkle"></div>
              </Link>
            );
          })}
        </div>
        
        <div className="c-sidebar-divider"></div>

        <div className="c-sidebar-group">
          {bottomMenuItems.map((item, idx) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path || (item.path === '/gio-hang' && location.pathname === '/thanh-toan');
            return (
              <Link key={idx} to={item.path} className={`c-sidebar-item ${isActive ? 'active' : ''}`}>
                <Icon size={18} strokeWidth={isActive ? 2.5 : 1.5} />
                <span>{item.label}</span>
                <div className="sidebar-sparkle"></div>
              </Link>
            );
          })}
        </div>
      </nav>

      <div className="c-sidebar-premium">
        <p className="c-premium-title">Nâng cấp <span className="premium-text">Premium</span> <Star size={14} fill="#F59E0B" color="#F59E0B" className="premium-star" /></p>
        <p className="c-premium-desc">Mở khóa tất cả tính năng cao cấp và ưu đãi độc quyền.</p>
        <button className="c-premium-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>Nâng cấp ngay <ArrowRight size={14} /></button>
      </div>
    </aside>
  );
};

export default CartSidebar;
