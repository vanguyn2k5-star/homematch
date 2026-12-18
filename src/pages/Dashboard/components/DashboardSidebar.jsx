import React from 'react';
import { Home, FolderOpen, Briefcase, UserCircle, MessageSquare, Heart, Clock, ShoppingBag, ShoppingCart, CreditCard, User, Users, Settings, HelpCircle, ArrowRight, Bell, MapPin, Target, Wallet, ClipboardList } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useAppContext } from '../../../context/AppContext';
import { useTranslation } from '../../../context/TranslationContext';
import './DashboardSidebar.css';

const DashboardSidebar = () => {
  const location = useLocation();
  const { unreadNotifications, cart } = useAppContext();
  const { t } = useTranslation();

  const topMenuItems = [
    { icon: Target, label: t('Tổng quan'), path: '/dashboard' },
    { icon: Home, label: t('My Home'), path: '/my-home' },
    { icon: MapPin, label: t('Khám phá khu vực'), path: '/kham-pha-khu-vuc' },
    { icon: FolderOpen, label: t('Dự án của tôi'), path: '/my-projects' },
    { icon: UserCircle, label: t('Yêu cầu tư vấn'), badge: 3, path: '/quan-ly-tu-van' },
    { icon: MessageSquare, label: t('Tin nhắn'), badge: 2, path: '/dashboard/tin-nhan' },
    { icon: Bell, label: t('Thông báo'), badge: unreadNotifications > 0 ? unreadNotifications : null, path: '/dashboard/thong-bao' },
    { icon: Heart, label: t('Yêu thích'), path: '/dashboard/yeu-thich' },
    { icon: Clock, label: t('Đã xem gần đây'), path: '/dashboard/da-xem-gan-day' },
    { icon: UserCircle, label: t('KTS đang theo dõi'), path: '/dashboard/kts-theo-doi' },
    { icon: Target, label: t('Hành trình của tôi'), path: '/hanh-trinh-cua-toi' },
  ];

  const bottomMenuItems = [
    { icon: ShoppingCart, label: t('Giỏ hàng'), badge: cart.length > 0 ? cart.length : null, path: '/gio-hang' },
    { icon: ShoppingBag, label: t('Đơn mua & Dịch vụ'), path: '/dashboard/don-mua-dich-vu' },
    { icon: Wallet, label: t('Ví giao dịch'), path: '/dashboard/vi-giao-dich' },
    { icon: ClipboardList, label: t('Quản lý dự án'), path: '/dashboard/quan-ly-du-an' },
    { icon: User, label: t('Hồ sơ cá nhân'), path: '/dashboard/ho-so' },
    { icon: Settings, label: t('Cài đặt'), path: '/dashboard/cai-dat' },
    { icon: Users, label: t('Chia sẻ & Cộng tác dự án'), path: '/dashboard/cong-tac-du-an' },
    { icon: HelpCircle, label: t('Trung tâm hỗ trợ'), path: '/dashboard/tro-giup' },
  ];

  return (
    <aside className="db-sidebar">
      <nav className="db-sidebar-nav">
        <div className="db-sidebar-group">
          {topMenuItems.map((item, idx) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path || (item.path === '/dashboard' && location.pathname === '/dashboard');
            return (
              <Link key={idx} to={item.path} className={`db-sidebar-item ${isActive ? 'active' : ''}`}>
                <Icon size={18} strokeWidth={isActive ? 2.5 : 1.5} />
                <span>{item.label}</span>
                {item.badge && <span className="db-sidebar-badge">{item.badge}</span>}
                <div className="sidebar-sparkle"></div>
              </Link>
            );
          })}
        </div>
        
        <div className="db-sidebar-divider"></div>

        <div className="db-sidebar-group">
          {bottomMenuItems.map((item, idx) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path || location.pathname.startsWith(item.path + '/');
            return (
              <Link key={idx} to={item.path} className={`db-sidebar-item ${isActive ? 'active' : ''}`}>
                <Icon size={18} strokeWidth={isActive ? 2.5 : 1.5} />
                <span>{item.label}</span>
                {item.badge && <span className="db-sidebar-badge">{item.badge}</span>}
                <div className="sidebar-sparkle"></div>
              </Link>
            );
          })}
        </div>
      </nav>

      <div className="db-sidebar-support-promo" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=300')", backgroundSize: 'cover', backgroundPosition: 'center', padding: '20px 16px', borderRadius: '12px', margin: '20px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(to bottom, rgba(15, 23, 42, 0.4), rgba(15, 23, 42, 0.9))', zIndex: 1 }}></div>
        <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <h4 style={{ color: 'white', fontSize: '15px', fontWeight: '700', lineHeight: 1.4 }}>Cùng nhau xây dựng<br/>tổ ấm mơ ước</h4>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '12px', lineHeight: 1.5, marginBottom: '8px' }}>Mời người thân, bạn bè cùng tham gia hành trình sở hữu ngôi nhà của bạn.</p>
          <button style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(4px)', border: '1px solid rgba(255,255,255,0.2)', padding: '8px 12px', borderRadius: '8px', color: 'white', fontSize: '13px', fontWeight: '600', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', cursor: 'pointer' }} onClick={(e) => { e.preventDefault(); window.location.href = '/thiet-ke'; }}>
            Tạo dự án mới <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </aside>
  );
};

export default DashboardSidebar;
