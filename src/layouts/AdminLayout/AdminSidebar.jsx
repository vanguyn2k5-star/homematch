import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, Users, Home, Map, PenTool, HardHat, 
  ShoppingCart, CreditCard, Calendar, FolderOpen, FileText, 
  TrendingUp, Bot, MessageSquare, HelpCircle, Star, 
  Bell, BarChart2, ShieldAlert, Settings, ChevronDown, ChevronRight,
  LogOut, User as UserIcon, Lock, X
} from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import { dashboardService } from '../../services/dashboardService';
import './AdminSidebar.css';

const MENU_ITEMS = [
  { id: 'dashboard', path: '/admin', icon: LayoutDashboard, label: 'Tổng quan' },
  { 
    id: 'users', 
    icon: Users, 
    label: 'Người dùng',
    subItems: [
      { path: '/admin/users', label: 'Danh sách người dùng' },
      { path: '/admin/roles', label: 'Vai trò & Quyền' },
    ]
  },
  { 
    id: 'properties', 
    icon: Home, 
    label: 'Bất động sản',
    subItems: [
      { path: '/admin/properties', label: 'Danh sách BĐS' }
    ]
  },
  { 
    id: 'lands', 
    icon: Map, 
    label: 'Đất đai',
    subItems: [
      { path: '/admin/lands', label: 'Danh sách đất' }
    ]
  },
  { 
    id: 'designs', 
    icon: PenTool, 
    label: 'Thiết kế',
    subItems: [
      { path: '/admin/designs', label: 'Mẫu thiết kế' }
    ]
  },
  { id: 'architects', path: '/admin/architects', icon: HardHat, label: 'Kiến trúc sư' },
  { 
    id: 'orders', 
    icon: ShoppingCart, 
    label: 'Đơn hàng',
    subItems: [
      { path: '/admin/orders', label: 'Danh sách đơn hàng' },
    ]
  },
  { id: 'payments', path: '/admin/payments', icon: CreditCard, label: 'Thanh toán' },
  { 
    id: 'consultations', 
    icon: Calendar, 
    label: 'Tư vấn & Lịch hẹn',
    subItems: [
      { path: '/admin/consultations/requests', label: 'Yêu cầu tư vấn' },
      { path: '/admin/consultations/appointments', label: 'Lịch hẹn' },
    ]
  },
  { 
    id: 'projects', 
    icon: FolderOpen, 
    label: 'Dự án',
    subItems: [
      { path: '/admin/projects', label: 'Danh sách dự án' },
    ]
  },
  { 
    id: 'articles', 
    icon: FileText, 
    label: 'Bài viết & Tin tức',
    subItems: [
      { path: '/admin/articles', label: 'Danh sách bài viết' }
    ]
  },
  { 
    id: 'predictions', 
    icon: TrendingUp, 
    label: 'Dự đoán',
    subItems: [
      { path: '/admin/predictions', label: 'Quản lý dự đoán' },
    ]
  },
  { id: 'ai', path: '/admin/ai', icon: Bot, label: 'AI' },
  { id: 'messages', path: '/admin/messages', icon: MessageSquare, label: 'Tin nhắn', badge: 12 },
  { id: 'support', path: '/admin/support', icon: HelpCircle, label: 'Hỗ trợ', badge: 5 },
  { id: 'reviews', path: '/admin/reviews', icon: Star, label: 'Đánh giá' },
  { id: 'notifications', path: '/admin/notifications', icon: Bell, label: 'Thông báo' },
  { id: 'reports', path: '/admin/reports', icon: BarChart2, label: 'Báo cáo' },
  { id: 'audit-logs', path: '/admin/audit-logs', icon: ShieldAlert, label: 'Nhật ký hệ thống' },
  { id: 'settings', path: '/admin/settings', icon: Settings, label: 'Cài đặt' },
];

const AdminSidebar = ({ isOpen, onClose }) => {
  const [expandedMenus, setExpandedMenus] = useState({});
  const [badges, setBadges] = useState({ messages: 0, support: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await dashboardService.getDashboardStats();
        if (data && data.stats) {
          setBadges({
            messages: data.stats.unreadMessages || 0,
            support: data.stats.supportPending || 0
          });
        }
      } catch (err) {
        console.error('Error fetching sidebar badges:', err);
      }
    };
    fetchStats();
    
    // Refresh badges every 60 seconds
    const interval = setInterval(fetchStats, 60000);
    return () => clearInterval(interval);
  }, []);

  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { user, logout } = useAppContext();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const getInitials = (name) => {
    if (!name) return 'A';
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  };

  const toggleMenu = (id) => {
    setExpandedMenus(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <aside className={`admin-sidebar ${isOpen ? 'open' : ''}`}>
      <div className="admin-sidebar-header">
        <Link to="/admin" className="admin-logo-section" onClick={onClose}>
          <div className="admin-logo-icon-wrap">
            <Home size={32} color="#F97316" strokeWidth={2} />
            <div className="admin-logo-sparkle"></div>
          </div>
          <div className="admin-logo-text-wrap">
            <div className="admin-logo-title">
              HOME<span className="admin-logo-match-text">MATCH</span>
            </div>
            <span className="admin-logo-tagline">Quản trị Hệ thống</span>
          </div>
        </Link>
        <button 
          className="admin-sidebar-close-btn" 
          onClick={onClose}
          aria-label="Đóng menu"
        >
          <X size={20} />
        </button>
      </div>

      <div className="admin-sidebar-scroll">
        <ul className="admin-menu">
          {MENU_ITEMS.map((item) => {
            const Icon = item.icon;
            const hasSub = item.subItems && item.subItems.length > 0;
            const isExpanded = expandedMenus[item.id];

            if (hasSub) {
              return (
                <li key={item.id} className="admin-menu-item has-sub">
                    <div 
                      className={`admin-menu-link ${isExpanded ? 'expanded' : ''}`}
                      onClick={() => toggleMenu(item.id)}
                    >
                      <Icon className="admin-menu-icon" size={20} />
                      <span className="admin-menu-label">{item.label}</span>
                      {isExpanded ? <ChevronDown size={16} className="admin-menu-arrow" /> : <ChevronRight size={16} className="admin-menu-arrow" />}
                      <div className="sidebar-sparkle"></div>
                    </div>
                  {isExpanded && (
                    <ul className="admin-submenu">
                      {item.subItems.map((sub, idx) => (
                        <li key={idx} className="admin-submenu-item">
                          <NavLink 
                            to={sub.path}
                            className={({isActive}) => `admin-submenu-link ${isActive ? 'active' : ''}`}
                            end={sub.path === '/admin'}
                          >
                            {sub.label}
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            }

            return (
              <li key={item.id} className="admin-menu-item">
                <NavLink 
                  to={item.path} 
                  className={({isActive}) => `admin-menu-link ${isActive ? 'active' : ''}`}
                  end={item.path === '/admin'}
                >
                  <Icon className="admin-menu-icon" size={20} />
                  <span className="admin-menu-label">{item.label}</span>
                  {(() => {
                    let badgeCount = 0;
                    if (item.id === 'messages') badgeCount = badges.messages;
                    else if (item.id === 'support') badgeCount = badges.support;
                    else badgeCount = item.badge || 0;
                    
                    if (badgeCount > 0) {
                      return <span className="admin-menu-badge">{badgeCount}</span>;
                    }
                    return null;
                  })()}
                  <div className="sidebar-sparkle"></div>
                </NavLink>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="admin-sidebar-footer">
        <div className="admin-user-profile-wrap">
          <div 
            className={`admin-user-profile ${isProfileMenuOpen ? 'active' : ''}`}
            onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
          >
            <div className="admin-avatar-wrap">
              {user?.Avatar ? (
                <img src={`http://localhost:5000${user.Avatar}`} alt={user?.FullName} className="admin-avatar" />
              ) : (
                <div style={{
                  width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#F97316', 
                  color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', 
                  fontWeight: 'bold', fontSize: '16px'
                }}>
                  {getInitials(user?.FullName || 'Admin')}
                </div>
              )}
              <div className="admin-status-dot"></div>
            </div>
            <div className="admin-user-info">
              <h4 className="admin-user-name">{user?.FullName || 'Quản trị viên'}</h4>
              <span className="admin-user-role">Quản trị viên hệ thống</span>
            </div>
            <ChevronRight size={18} className={`admin-settings-icon ${isProfileMenuOpen ? 'rotate' : ''}`} />
          </div>

          {isProfileMenuOpen && (
            <div className="admin-profile-menu">
              <div className="admin-profile-menu-header">
                <strong>Tài khoản của tôi</strong>
              </div>
              <div className="admin-profile-menu-item" onClick={() => {navigate('/admin/settings'); setIsProfileMenuOpen(false);}}>
                <UserIcon size={16} /> Hồ sơ cá nhân
              </div>
              <div className="admin-profile-menu-item" onClick={() => {navigate('/admin/settings'); setIsProfileMenuOpen(false);}}>
                <Lock size={16} /> Đổi mật khẩu
              </div>
              <div className="admin-profile-menu-divider"></div>
              <div className="admin-profile-menu-item logout" onClick={handleLogout}>
                <LogOut size={16} /> Đăng xuất
              </div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default AdminSidebar;
