import React from 'react';
import { 
  Home, Building, Map, PenTool, TrendingUp, Users, FileText, Info,
  MapPin, Search, Grid, Compass, LayoutTemplate, MessageSquare, 
  Bell, Heart, User, Settings, HelpCircle, ShoppingBag, ArrowRight, Target
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useAppContext } from '../../../context/AppContext';
import { ShoppingCart } from 'lucide-react';
import './ExploreSidebar.css';

const topLinks = [
  { icon: Home, label: 'Trang chủ', path: '/' },
  { icon: Building, label: 'Mua nhà', path: '/mua-nha' },
  { icon: Map, label: 'Mua đất', path: '/mua-dat' },
  { icon: PenTool, label: 'Thiết kế', path: '/thiet-ke' },
  { icon: TrendingUp, label: 'Dự đoán', path: '/du-doan' },
  { icon: Users, label: 'Kiến trúc sư', path: '/kien-truc-su' },
  { icon: FileText, label: 'Tin tức', path: '/tin-tuc' },
  { icon: Info, label: 'Về chúng tôi', path: '/ve-chung-toi' },
];

const middleLinks = [
  { icon: MapPin, label: 'Hành trình của tôi', path: '/hanh-trinh-cua-toi', isSpecial: false },
  { icon: MapPin, label: 'Khám phá khu vực', path: '/kham-pha-khu-vuc', isSpecial: true },
  { icon: Search, label: 'Find My Home', path: '/find-my-home' },
  { icon: Target, label: 'Kết quả gợi ý', path: '/ket-qua-goi-y' },
  { icon: Grid, label: 'So sánh thiết kế', path: '/so-sanh-thiet-ke' },
  { icon: LayoutTemplate, label: 'Customize thiết kế', path: '/thiet-ke' },
];

const ExploreSidebar = () => {
  const location = useLocation();
  const { cart } = useAppContext();

  const bottomLinks = [
    { icon: ShoppingCart, label: 'Giỏ hàng', path: '/gio-hang', badge: cart?.length > 0 ? cart.length : null },
    { icon: ShoppingBag, label: 'Đơn mua & Dịch vụ', path: '/dashboard/don-mua-dich-vu' },
    { icon: MessageSquare, label: 'Tin nhắn', path: '/dashboard/tin-nhan', badge: 2 },
    { icon: Bell, label: 'Thông báo', path: '/dashboard/thong-bao', badge: 5 },
    { icon: Heart, label: 'Yêu thích', path: '/dashboard/yeu-thich' },
    { icon: User, label: 'Hồ sơ cá nhân', path: '/dashboard/ho-so' },
    { icon: Settings, label: 'Cài đặt', path: '/dashboard/cai-dat' },
    { icon: HelpCircle, label: 'Trung tâm hỗ trợ', path: '/dashboard/tro-giup' },
  ];

  return (
    <aside className="explore-sidebar">
      <div className="explore-sidebar-scroll">
        <nav className="explore-sidebar-nav">
          
          {/* Top Links */}
          <div className="explore-sidebar-group">
            {topLinks.map((item, idx) => {
              const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
              return (
                <Link key={idx} to={item.path} className={`explore-sidebar-item ${isActive ? 'active' : ''}`}>
                  <item.icon size={18} strokeWidth={1.5} className="sidebar-icon" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="explore-sidebar-divider"></div>

          {/* Middle Links */}
          <div className="explore-sidebar-group">
            {middleLinks.map((item, idx) => {
              const isActive = location.pathname === item.path;
              return (
                <Link key={idx} to={item.path} className={`explore-sidebar-item ${isActive ? 'active ' + (item.isSpecial ? 'special-active' : '') : ''}`}>
                  <item.icon size={18} strokeWidth={isActive ? 2.5 : 1.5} className={`sidebar-icon ${item.isSpecial && isActive ? 'text-red' : ''}`} />
                  <span className={item.isSpecial && isActive ? 'text-red font-bold' : ''}>{item.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="explore-sidebar-divider"></div>

          {/* Bottom Links */}
          <div className="explore-sidebar-group">
            {bottomLinks.map((item, idx) => (
              <Link key={idx} to={item.path} className="explore-sidebar-item">
                <item.icon size={18} strokeWidth={1.5} className="sidebar-icon" />
                <span>{item.label}</span>
                {item.badge && <span className="explore-sidebar-badge">{item.badge}</span>}
              </Link>
            ))}
          </div>
        </nav>

        {/* Promo Card */}
        <div className="explore-sidebar-promo">
          <div className="explore-promo-bg">
            <img src="/images/trang-chu/modern-house.png" alt="House" />
            <div className="explore-promo-overlay"></div>
          </div>
          <div className="explore-promo-content">
            <h4 className="explore-promo-title">Tìm đúng khu vực<br/>Kiến tạo tổ ấm lý tưởng</h4>
            <p className="explore-promo-desc">HomeMatch giúp bạn khám phá những khu vực tiềm năng nhất để đầu tư và an cư.</p>
            <button className="explore-promo-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>Khám phá ngay <ArrowRight size={14} /></button>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default ExploreSidebar;
