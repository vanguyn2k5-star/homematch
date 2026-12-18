import React, { useState, useRef, useEffect } from 'react';
import { Search, Bell, MessageSquare, ChevronDown, Home, User, LogOut, Settings, CheckCircle2, ShoppingCart, Heart } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import './DashboardHeader.css';

const DashboardHeader = () => {
  const navigate = useNavigate();
  const { user, logout, notifications, unreadNotifications, markNotificationRead, cart } = useAppContext();
  
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifMenu, setShowNotifMenu] = useState(false);
  const [showMsgMenu, setShowMsgMenu] = useState(false);
  const [showFavMenu, setShowFavMenu] = useState(false);
  const [showCartMenu, setShowCartMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const userMenuRef = useRef(null);
  const notifMenuRef = useRef(null);
  const msgMenuRef = useRef(null);
  const favMenuRef = useRef(null);
  const cartMenuRef = useRef(null);
  const searchInputRef = useRef(null);

  // Derived state for messages
  const messageNotifications = notifications.filter(n => n.type === 'message');
  const unreadMessages = messageNotifications.filter(n => !n.read).length;

  const closeAllMenus = () => {
    setShowUserMenu(false);
    setShowNotifMenu(false);
    setShowMsgMenu(false);
    setShowFavMenu(false);
    setShowCartMenu(false);
  };

  // Handle click outside to close dropdowns
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) setShowUserMenu(false);
      if (notifMenuRef.current && !notifMenuRef.current.contains(event.target)) setShowNotifMenu(false);
      if (msgMenuRef.current && !msgMenuRef.current.contains(event.target)) setShowMsgMenu(false);
      if (favMenuRef.current && !favMenuRef.current.contains(event.target)) setShowFavMenu(false);
      if (cartMenuRef.current && !cartMenuRef.current.contains(event.target)) setShowCartMenu(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const getInitials = (name) => {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  };

  const formatRelativeTime = (isoString) => {
    try {
      const d = new Date(isoString);
      if (isNaN(d.getTime())) return isoString;
      const now = new Date();
      const diffMs = now - d;
      const diffMins = Math.floor(diffMs / 60000);
      const diffHrs = Math.floor(diffMins / 60);
      const diffDays = Math.floor(diffHrs / 24);
      if (diffMins < 1) return 'Vừa xong';
      if (diffMins < 60) return `${diffMins} phút trước`;
      if (diffHrs < 24) return `${diffHrs} giờ trước`;
      if (diffDays === 1) return 'Hôm qua';
      return `${diffDays} ngày trước`;
    } catch {
      return isoString;
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/dang-nhap');
  };

  const handleSearch = (e) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      navigate(`/tim-kiem?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <header className="dbh-header">
      <div className="dbh-header-left">
        <Link to="/" className="dbh-logo-section">
          <div className="dbh-logo-icon-wrap">
            <Home size={32} color="#F97316" strokeWidth={2} />
            <div className="dbh-logo-sparkle"></div>
          </div>
          <div className="dbh-logo-text-wrap">
            <div className="dbh-logo-title">
              HOME<span className="dbh-logo-match-text">MATCH</span>
            </div>
            <span className="dbh-logo-tagline">Kết nối - An cư - Hạnh phúc</span>
          </div>
        </Link>
      </div>

      <div className="dbh-search-bar" onClick={() => searchInputRef.current?.focus()}>
        <Search size={16} className="dbh-search-icon" />
        <input 
          ref={searchInputRef}
          type="text" 
          placeholder="Tìm kiếm dự án, kiến trúc sư, bài viết..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={handleSearch}
        />
        <span className="dbh-search-shortcut">⌘K</span>
      </div>

      <div className="dbh-header-right">
        {/* Yêu thích */}
        <div className="dbh-notif-dropdown-container" ref={favMenuRef}>
          <button 
            className={`dbh-notif-btn ${showFavMenu ? 'active' : ''}`} 
            onClick={() => { const s = showFavMenu; closeAllMenus(); setShowFavMenu(!s); }}
            style={{ display: 'flex', alignItems: 'center', gap: '8px', width: 'auto', padding: '0 12px' }}
          >
            <Heart size={20} strokeWidth={1.5} />
            <span style={{ fontSize: '14px', fontWeight: '500' }}>Yêu thích</span>
          </button>
          
          {showFavMenu && (
            <div className="dbh-notif-menu glass-menu">
              <div className="dbh-notif-header">
                <strong>Đã lưu gần đây</strong>
                <Link to="/dashboard/yeu-thich" onClick={() => setShowFavMenu(false)}>Xem tất cả</Link>
              </div>
              <div className="dbh-notif-list">
                <div className="dbh-empty-state">
                  <div className="dbh-empty-icon heart-icon">
                    <Heart size={36} strokeWidth={1.5} />
                  </div>
                  <p className="dbh-empty-title">Chưa có mục yêu thích</p>
                  <p className="dbh-empty-desc">Lưu lại những dự án và kiến trúc sư bạn quan tâm để dễ dàng xem lại sau.</p>
                  <Link to="/mua-nha" className="dbh-empty-btn" onClick={() => setShowFavMenu(false)}>Tìm dự án ngay</Link>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Giỏ hàng */}
        <div className="dbh-notif-dropdown-container" ref={cartMenuRef}>
          <button 
            className={`dbh-notif-btn ${showCartMenu ? 'active' : ''}`} 
            onClick={() => { const s = showCartMenu; closeAllMenus(); setShowCartMenu(!s); }}
            title="Giỏ hàng"
          >
            <ShoppingCart size={20} strokeWidth={1.5} />
            {cart && cart.length > 0 && <span className="dbh-badge">{cart.length}</span>}
          </button>
          
          {showCartMenu && (
            <div className="dbh-notif-menu glass-menu">
              <div className="dbh-notif-header">
                <strong>Giỏ hàng ({cart ? cart.length : 0})</strong>
                <Link to="/gio-hang" onClick={() => setShowCartMenu(false)}>Xem tất cả</Link>
              </div>
              <div className="dbh-notif-list">
                {cart && cart.length > 0 ? (
                  <div style={{ padding: '8px 12px' }}>
                    {cart.slice(0, 4).map(item => (
                      <Link 
                        to={item.category && item.category.toLowerCase().includes('thiết kế') ? `/thiet-ke/${item.id}` : `/mua-nha/${item.id}`} 
                        key={item.cartItemId || item.id} 
                        style={{ display: 'flex', gap: '10px', padding: '10px 0', borderBottom: '1px solid rgba(0,0,0,0.06)', textDecoration: 'none', alignItems: 'center' }}
                        onClick={() => setShowCartMenu(false)}
                      >
                        <img 
                          src={item.image || '/images/thiet-ke/design-1.jpg'} 
                          alt={item.name} 
                          style={{ width: '48px', height: '48px', borderRadius: '8px', objectFit: 'cover', flexShrink: 0 }} 
                        />
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <p style={{ margin: '0 0 4px', fontSize: '13px', fontWeight: '600', color: '#1E293B', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            {item.name}
                          </p>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px' }}>
                            <span style={{ color: '#64748B' }}>SL: {item.quantity || 1}</span>
                            <span style={{ color: '#F59E0B', fontWeight: '700' }}>
                              {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format((item.price || 0) * (item.quantity || 1))}
                            </span>
                          </div>
                        </div>
                      </Link>
                    ))}
                    {cart.length > 4 && (
                      <div style={{ textAlign: 'center', fontSize: '12px', color: '#64748B', padding: '8px 0 4px' }}>
                        + {cart.length - 4} sản phẩm khác
                      </div>
                    )}
                    <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                      <Link 
                        to="/gio-hang" 
                        style={{ flex: 1, textAlign: 'center', padding: '8px', background: '#F1F5F9', color: '#334155', borderRadius: '8px', fontSize: '13px', fontWeight: '600', textDecoration: 'none' }}
                        onClick={() => setShowCartMenu(false)}
                      >
                        Vào giỏ hàng
                      </Link>
                      <Link 
                        to="/thanh-toan" 
                        style={{ flex: 1, textAlign: 'center', padding: '8px', background: '#3B82F6', color: '#fff', borderRadius: '8px', fontSize: '13px', fontWeight: '600', textDecoration: 'none' }}
                        onClick={() => setShowCartMenu(false)}
                      >
                        Thanh toán
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div className="dbh-empty-state">
                    <div className="dbh-empty-icon cart-icon">
                      <ShoppingCart size={36} strokeWidth={1.5} />
                    </div>
                    <p className="dbh-empty-title">Giỏ hàng trống</p>
                    <p className="dbh-empty-desc">Bạn chưa thêm sản phẩm hay dịch vụ nào vào giỏ hàng.</p>
                    <Link to="/thiet-ke" className="dbh-empty-btn" onClick={() => setShowCartMenu(false)}>Khám phá thiết kế</Link>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Messages Dropdown */}
        <div className="dbh-notif-dropdown-container" ref={msgMenuRef}>
          <button 
            className={`dbh-notif-btn ${showMsgMenu ? 'active' : ''}`} 
            onClick={() => { const s = showMsgMenu; closeAllMenus(); setShowMsgMenu(!s); }}
          >
            <MessageSquare size={20} strokeWidth={1.5} />
            {unreadMessages > 0 && <span className="dbh-badge">{unreadMessages}</span>}
          </button>

          {showMsgMenu && (
            <div className="dbh-notif-menu glass-menu">
              <div className="dbh-notif-header">
                <strong>Tin nhắn</strong>
                <Link to="/dashboard/tin-nhan" onClick={() => setShowMsgMenu(false)}>Xem tất cả</Link>
              </div>
              <div className="dbh-notif-list">
                {messageNotifications.length > 0 ? (
                  messageNotifications.slice(0, 4).map(msg => (
                    <div 
                      key={msg.id} 
                      className={`dbh-notif-item ${!msg.read ? 'unread' : ''}`}
                      onClick={() => {
                        markNotificationRead(msg.id);
                        setShowMsgMenu(false);
                        navigate('/dashboard/tin-nhan');
                      }}
                    >
                      <div className="dbh-notif-icon purple">
                        <MessageSquare size={14} />
                      </div>
                      <div className="dbh-notif-content">
                        <p>{msg.message}</p>
                        <span>{formatRelativeTime(msg.time)}</span>
                      </div>
                      {!msg.read && <div className="dbh-notif-dot"></div>}
                    </div>
                  ))
                ) : (
                  <div className="dbh-empty-state" style={{padding: '30px 20px'}}>
                    <div className="dbh-empty-icon" style={{background: '#F3E8FF', color: '#9333EA', marginBottom: '12px', width: '48px', height: '48px'}}>
                      <MessageSquare size={24} strokeWidth={1.5} />
                    </div>
                    <p className="dbh-empty-title" style={{fontSize: '14px', marginBottom: '4px'}}>Chưa có tin nhắn</p>
                    <p className="dbh-empty-desc" style={{margin: '0'}}>Hộp thư của bạn đang trống.</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Notifications Dropdown */}
        <div className="dbh-notif-dropdown-container" ref={notifMenuRef}>
          <button 
            className={`dbh-notif-btn ${showNotifMenu ? 'active' : ''}`} 
            onClick={() => { const s = showNotifMenu; closeAllMenus(); setShowNotifMenu(!s); }}
          >
            <Bell size={20} strokeWidth={1.5} />
            {unreadNotifications > 0 && <span className="dbh-badge">{unreadNotifications}</span>}
          </button>

          {showNotifMenu && (
            <div className="dbh-notif-menu glass-menu">
              <div className="dbh-notif-header">
                <strong>Thông báo</strong>
                <Link to="/dashboard/thong-bao" onClick={() => setShowNotifMenu(false)}>Xem tất cả</Link>
              </div>
              <div className="dbh-notif-list">
                {notifications.length > 0 ? (
                  notifications.slice(0, 4).map(notif => (
                    <div 
                      key={notif.id} 
                      className={`dbh-notif-item ${!notif.read ? 'unread' : ''}`}
                      onClick={() => {
                        markNotificationRead(notif.id);
                        setShowNotifMenu(false);
                      }}
                    >
                      <div className={`dbh-notif-icon ${notif.type === 'message' ? 'purple' : 'blue'}`}>
                        {notif.type === 'message' ? <MessageSquare size={14} /> : <CheckCircle2 size={14} />}
                      </div>
                      <div className="dbh-notif-content">
                        <p>{notif.message}</p>
                        <span>{formatRelativeTime(notif.time)}</span>
                      </div>
                      {!notif.read && <div className="dbh-notif-dot"></div>}
                    </div>
                  ))
                ) : (
                  <div className="dbh-empty-state" style={{padding: '30px 20px'}}>
                    <div className="dbh-empty-icon" style={{background: '#DBEAFE', color: '#2563EB', marginBottom: '12px', width: '48px', height: '48px'}}>
                      <Bell size={24} strokeWidth={1.5} />
                    </div>
                    <p className="dbh-empty-title" style={{fontSize: '14px', marginBottom: '4px'}}>Không có thông báo</p>
                    <p className="dbh-empty-desc" style={{margin: '0'}}>Bạn đã xem hết các thông báo mới nhất.</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
        
        <div className="dbh-divider"></div>
        
        {/* User Dropdown */}
        <div className="dbh-user-dropdown-container" ref={userMenuRef}>
          <div 
            className={`dbh-user-info ${showUserMenu ? 'active' : ''}`} 
            onClick={() => { const s = showUserMenu; closeAllMenus(); setShowUserMenu(!s); }}
            style={{ cursor: 'pointer' }}
          >
            <img 
              src={user?.avatar || `https://ui-avatars.com/api/?name=${getInitials(user?.name)}&background=EA580C&color=fff&size=36`} 
              alt={user?.name || 'User'} 
              className="dbh-user-avatar" 
            />
            <div className="dbh-user-text">
              <span className="dbh-user-name">{user?.name || 'Guest'}</span>
              <span className="dbh-user-role">Premium</span>
            </div>
            <ChevronDown size={14} className="dbh-user-chevron" style={{ transform: showUserMenu ? 'rotate(180deg)' : 'none', transition: '0.2s' }} />
          </div>

          {showUserMenu && (
            <div className="dbh-dropdown-menu glass-menu">
              <div className="dbh-dropdown-header">
                <strong>{user?.name}</strong>
                <span>{user?.email}</span>
              </div>
              <div className="dbh-dropdown-divider"></div>
              <Link to="/dashboard/ho-so" className="dbh-dropdown-item" onClick={() => setShowUserMenu(false)}>
                <User size={16} /> Hồ sơ cá nhân
              </Link>
              <Link to="/dashboard/cai-dat" className="dbh-dropdown-item" onClick={() => setShowUserMenu(false)}>
                <Settings size={16} /> Cài đặt
              </Link>
              <div className="dbh-dropdown-divider"></div>
              <button className="dbh-dropdown-item text-red" onClick={handleLogout}>
                <LogOut size={16} /> Đăng xuất
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;
