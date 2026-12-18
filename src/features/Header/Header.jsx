import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Heart, Bell, MessageSquare, ChevronDown, User, LogOut, Settings, FolderOpen, ShoppingBag, HelpCircle, Search, Home, Building2, Map, PenTool, LayoutDashboard, Bot, Users, Newspaper, Clock, TrendingUp, Building, LineChart, PieChart, MapPin, Layers, Layout, PaintBucket, ShoppingCart, BrainCircuit, Menu, X, ChevronRight } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { useMessagesContext } from '../../context/MessagesContext';
import './Header.css';

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout, favorites, cart, unreadNotifications, notifications } = useAppContext();
  const { getUnreadCount, conversations, currentUserId } = useMessagesContext();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifMenu, setShowNotifMenu] = useState(false);
  const [showFavMenu, setShowFavMenu] = useState(false);
  const [showCartMenu, setShowCartMenu] = useState(false);
  const [showMsgMenu, setShowMsgMenu] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [expandedMobileGroup, setExpandedMobileGroup] = useState(null);

  const favMenuRef = React.useRef(null);
  const cartMenuRef = React.useRef(null);
  const msgMenuRef = React.useRef(null);
  const notifMenuRef = React.useRef(null);
  const profileMenuRef = React.useRef(null);

  // Close mobile drawer on route change
  React.useEffect(() => {
    setIsMobileMenuOpen(false);
    closeAllMenus();
  }, [location.pathname]);

  // Lock body scroll when mobile menu is active
  React.useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const closeAllMenus = () => {
    setShowProfileMenu(false);
    setShowNotifMenu(false);
    setShowFavMenu(false);
    setShowCartMenu(false);
    setShowMsgMenu(false);
  };
  React.useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) setShowProfileMenu(false);
      if (notifMenuRef.current && !notifMenuRef.current.contains(event.target)) setShowNotifMenu(false);
      if (msgMenuRef.current && !msgMenuRef.current.contains(event.target)) setShowMsgMenu(false);
      if (favMenuRef.current && !favMenuRef.current.contains(event.target)) setShowFavMenu(false);
      if (cartMenuRef.current && !cartMenuRef.current.contains(event.target)) setShowCartMenu(false);
    };

    const handleKeyDown = (e) => {
      // Shortcut: Alt + C for Cart
      if (e.altKey && e.key.toLowerCase() === 'c') {
        e.preventDefault();
        navigate('/gio-hang');
        closeAllMenus();
      }
      // Shortcut: Alt + F for Favorites
      if (e.altKey && e.key.toLowerCase() === 'f') {
        e.preventDefault();
        navigate('/dashboard/yeu-thich');
        closeAllMenus();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [navigate]);

  const mockProducts = [
    { id: 1, type: 'house', title: 'Biệt thự ven sông Quận 2', price: '15 Tỷ', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=150&q=80', location: 'Quận 2, TP.HCM' },
    { id: 2, type: 'design', title: 'Thiết kế nhà ống Tân Cổ Điển', price: 'Từ 20Tr/m2', image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=150&q=80', location: 'Thiết kế nội thất' },
    { id: 3, type: 'land', title: 'Đất nền khu đô thị Sala', price: '120 Tỷ', image: 'https://images.unsplash.com/photo-1524813686514-a57563d77965?auto=format&fit=crop&w=150&q=80', location: 'Quận 2, TP.HCM' },
    { id: 4, type: 'house', title: 'Penthouse Landmark 81', price: '50 Tỷ', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=150&q=80', location: 'Bình Thạnh, TP.HCM' }
  ];

  const filteredProducts = searchQuery.trim() === '' 
    ? [] 
    : mockProducts.filter(p => p.title.toLowerCase().includes(searchQuery.toLowerCase()) || p.location.toLowerCase().includes(searchQuery.toLowerCase()));

  const handleLogout = () => {
    logout();
    setShowProfileMenu(false);
    navigate('/dang-nhap');
  };

  const isHomePage = location.pathname === '/';
  const isNewsPage = location.pathname === '/tin-tuc';
  const isAboutPage = location.pathname === '/ve-chung-toi';
  
  // Text should be white on home (transparent header) or news (dark header)

  return (
    <header className={`header ${isHomePage ? 'header-transparent' : ''} ${isNewsPage || isAboutPage ? 'header-dark' : ''}`}>
      {/* Top Tier */}
      <div className="header-top">
        <div className="header-container">
          <Link to="/" className="logo-section" style={{textDecoration: 'none'}} onClick={(e) => { if(isHomePage) { e.preventDefault(); window.scrollTo({top: 0, behavior: 'smooth'}); } }}>
            <div className="logo-icon-wrap">
              <Home size={28} color="#D97706" strokeWidth={2} />
              <div className="logo-sparkle"></div>
            </div>
            <div className="logo-text-wrap">
              <span className="logo-title"><span style={{color: '#fff'}}>HOME</span><span className="logo-match-text">MATCH</span></span>
              <span className="logo-tagline">Kết nối - An cư - Hạnh phúc</span>
            </div>
          </Link>

          <div className="header-search">
            <input 
              type="text" 
              placeholder="Tìm kiếm nhà, dự án, thiết kế..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  navigate('/tim-kiem?q=' + encodeURIComponent(searchQuery));
                  setIsSearchFocused(false);
                }
              }}
            />
            <button className="header-search-btn" onClick={() => {
              navigate('/tim-kiem?q=' + encodeURIComponent(searchQuery));
              setIsSearchFocused(false);
            }}><Search size={18} /></button>
            
            {isSearchFocused && (
              <div className="search-suggestions">
                {searchQuery.trim() === '' ? (
                  <>
                    <div className="suggestion-group">
                      <h4>Lịch sử tìm kiếm</h4>
                      <Link to="/tim-kiem?q=Biệt thự ven sông quận 2" className="suggestion-item"><Clock size={14} /> Biệt thự ven sông quận 2</Link>
                      <Link to="/tim-kiem?q=Thiết kế nhà ống 2 tầng" className="suggestion-item"><Clock size={14} /> Thiết kế nhà ống 2 tầng</Link>
                    </div>
                    <div className="suggestion-group">
                      <h4>Xu hướng tìm kiếm</h4>
                      <Link to="/du-doan/xay-nha" className="suggestion-item"><TrendingUp size={14} /> Dự toán xây nhà cấp 4</Link>
                      <Link to="/ai-home-advisor" className="suggestion-item"><TrendingUp size={14} /> Tư vấn phong thủy bằng AI</Link>
                    </div>
                  </>
                ) : (
                  <div className="suggestion-group">
                    <h4>Kết quả tìm kiếm cho "{searchQuery}"</h4>
                    {filteredProducts.length > 0 ? (
                      filteredProducts.map(product => (
                        <Link to={product.type === 'design' ? `/thiet-ke/${product.id}` : product.type === 'land' ? `/chi-tiet-dat/${product.id}` : `/chi-tiet-nha/${product.id}`} key={product.id} className="suggestion-product-item" onClick={() => setIsSearchFocused(false)}>
                          <img src={product.image} alt={product.title} className="suggestion-product-img" />
                          <div className="suggestion-product-info">
                            <h5 className="suggestion-product-title">{product.title}</h5>
                            <span className="suggestion-product-meta">{product.location}</span>
                            <span className="suggestion-product-price">{product.price}</span>
                          </div>
                        </Link>
                      ))
                    ) : (
                      <div className="suggestion-no-results">Không tìm thấy kết quả phù hợp.</div>
                    )}
                    <Link to={`/tim-kiem?q=${encodeURIComponent(searchQuery)}`} className="view-all-results-btn" onClick={() => setIsSearchFocused(false)}>
                      Xem tất cả kết quả cho "{searchQuery}"
                    </Link>
                  </div>
                )}
              </div>
            )}
          </div>
          
          <div className="actions-section">
            <div className="notification-wrapper header-desktop-only-action" ref={favMenuRef}>
              <div 
                className={`top-nav-link text-white icon-btn ${showFavMenu ? 'active' : ''}`} 
                style={{display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', padding: '6px 12px', borderRadius: '8px', background: showFavMenu ? 'rgba(255,255,255,0.1)' : 'transparent'}}
                onClick={() => { const s = showFavMenu; closeAllMenus(); setShowFavMenu(!s); }}
              >
                <div style={{position: 'relative', display: 'flex'}}>
                  <Heart size={20} strokeWidth={1.5} color={showFavMenu ? '#F59E0B' : '#fff'} />
                  {favorites.length > 0 && <span className="notification-dot">{favorites.length}</span>}
                </div>
                <span style={{ color: showFavMenu ? '#F59E0B' : '#fff' }}>Yêu thích</span>
              </div>
              
              {showFavMenu && (
                <div className="notification-dropdown glass-menu">
                  <div className="notification-dropdown-header" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                    <strong>Đã lưu gần đây</strong>
                    <Link to="/dashboard/yeu-thich" style={{fontSize: '12px', color: '#3B82F6', textDecoration: 'none'}} onClick={() => setShowFavMenu(false)}>Xem tất cả</Link>
                  </div>
                  <div className="notification-dropdown-divider"></div>
                  <div className="notification-list">
                    <div className="notification-empty-state">
                      <div className="empty-state-icon heart-icon">
                        <Heart size={36} strokeWidth={1.5} />
                      </div>
                      <p className="empty-state-title">Chưa có mục yêu thích</p>
                      <p className="empty-state-desc">Lưu lại những dự án và kiến trúc sư bạn quan tâm để dễ dàng xem lại sau.</p>
                      <Link to="/mua-nha" className="empty-state-btn" onClick={() => setShowFavMenu(false)}>Tìm dự án ngay</Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="notification-wrapper" ref={cartMenuRef}>
              <div 
                className={`top-nav-link text-white icon-btn ${showCartMenu ? 'active' : ''}`} 
                style={{display: 'flex', alignItems: 'center', gap: '8px', marginLeft: '12px', cursor: 'pointer', padding: '6px', borderRadius: '8px', background: showCartMenu ? 'rgba(255,255,255,0.1)' : 'transparent'}}
                onClick={() => { const s = showCartMenu; closeAllMenus(); setShowCartMenu(!s); }}
                title="Giỏ hàng (Alt + C)"
              >
                <div style={{position: 'relative', display: 'flex'}}>
                  <ShoppingCart size={20} strokeWidth={1.5} color={showCartMenu ? '#F59E0B' : '#fff'} />
                  {cart.length > 0 && <span className="notification-dot">{cart.length}</span>}
                </div>
              </div>

              {showCartMenu && (
                <div className="notification-dropdown glass-menu">
                  <div className="notification-dropdown-header" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                    <strong>Giỏ hàng</strong>
                    <Link to="/thanh-toan" style={{fontSize: '12px', color: '#3B82F6', textDecoration: 'none'}} onClick={() => setShowCartMenu(false)}>Thanh toán</Link>
                  </div>
                  <div className="notification-dropdown-divider"></div>
                  <div className="notification-list">
                    {cart.length > 0 ? (
                      <>
                        {cart.slice(0, 3).map(item => {
                          const isDesign = item.category?.toLowerCase().includes('thiết kế') || item.type === 'design';
                          const isLand = item.category?.toLowerCase().includes('đất') || item.type === 'land';
                          const targetUrl = isDesign ? `/thiet-ke/${item.id}` : isLand ? `/chi-tiet-dat/${item.id}` : `/chi-tiet-nha/${item.id}`;
                          return (
                            <Link to={targetUrl} key={item.id} style={{display: 'flex', gap: '12px', marginBottom: '12px', paddingBottom: '12px', borderBottom: '1px solid #f1f5f9', textDecoration: 'none'}} onClick={() => setShowCartMenu(false)}>
                              <img src={item.image || '/images/muanha/nha-1.jpg'} alt={item.name} style={{width: '60px', height: '60px', borderRadius: '8px', objectFit: 'cover'}} />
                              <div style={{flex: 1}}>
                                <h4 style={{fontSize: '14px', margin: '0 0 4px', color: '#1E293B', display: '-webkit-box', WebkitLineClamp: '2', WebkitBoxOrient: 'vertical', overflow: 'hidden', textDecoration: 'none'}}>{item.name}</h4>
                                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                  <span style={{fontSize: '12px', color: '#64748B'}}>SL: {item.quantity || 1}</span>
                                  <span style={{fontSize: '14px', fontWeight: '600', color: '#F59E0B'}}>{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.price || 0)}</span>
                                </div>
                              </div>
                            </Link>
                          );
                        })}
                        {cart.length > 3 && (
                          <div style={{textAlign: 'center', fontSize: '12px', color: '#64748B', marginBottom: '12px'}}>
                            Xem thêm {cart.length - 3} sản phẩm khác...
                          </div>
                        )}
                        <Link to="/gio-hang" className="empty-state-btn" style={{display: 'block', textAlign: 'center'}} onClick={() => setShowCartMenu(false)}>Xem giỏ hàng</Link>
                      </>
                    ) : (
                      <div className="notification-empty-state">
                        <div className="empty-state-icon cart-icon">
                          <ShoppingCart size={36} strokeWidth={1.5} />
                        </div>
                        <p className="empty-state-title">Giỏ hàng trống</p>
                        <p className="empty-state-desc">Bạn chưa thêm sản phẩm hay dịch vụ nào vào giỏ hàng.</p>
                        <Link to="/thiet-ke" className="empty-state-btn" onClick={() => setShowCartMenu(false)}>Khám phá thiết kế</Link>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
            
            {user ? (
              <>
                <div className="notification-wrapper header-desktop-only-action" ref={msgMenuRef}>
                  <div 
                    className={`icon-btn ${showMsgMenu ? 'active' : ''}`} 
                    style={{padding: '6px', borderRadius: '8px', background: showMsgMenu ? 'rgba(255,255,255,0.1)' : 'transparent'}}
                    onClick={() => { const s = showMsgMenu; closeAllMenus(); setShowMsgMenu(!s); }}
                  >
                    <MessageSquare size={20} strokeWidth={1.5} color={showMsgMenu ? '#F59E0B' : '#fff'} />
                    {getUnreadCount() > 0 && <span className="notification-dot">{getUnreadCount()}</span>}
                  </div>

                  {showMsgMenu && (
                    <div className="notification-dropdown glass-menu">
                      <div className="notification-dropdown-header" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                        <strong>Tin nhắn</strong>
                        <Link to="/dashboard/tin-nhan" style={{fontSize: '12px', color: '#3B82F6', textDecoration: 'none'}} onClick={() => setShowMsgMenu(false)}>Xem tất cả</Link>
                      </div>
                      <div className="notification-dropdown-divider"></div>
                      <div className="notification-list">
                        {conversations.length > 0 ? (
                          [...conversations].sort((a, b) => new Date(b.lastMessageAt).getTime() - new Date(a.lastMessageAt).getTime()).slice(0, 4).map(c => {
                            const unread = c.unreadCount?.[currentUserId] || 0;
                            const timeStr = new Date(c.lastMessageAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                            return (
                              <Link to="/dashboard/tin-nhan" key={c.id} className={`notification-item ${unread > 0 ? 'unread' : ''}`} onClick={() => setShowMsgMenu(false)}>
                                <div className="notification-content">
                                  <span className="notification-title" style={{fontWeight: unread > 0 ? '600' : '500', display: 'block', fontSize: '14px', marginBottom: '4px'}}>{c.title}</span>
                                  <span className="notification-message" style={{display: '-webkit-box', WebkitLineClamp: '2', WebkitBoxOrient: 'vertical', overflow: 'hidden'}}>{c.lastMessage}</span>
                                  <span className="notification-time">{timeStr}</span>
                                </div>
                              </Link>
                            );
                          })
                        ) : (
                          <div className="notification-empty-state" style={{padding: '30px 20px'}}>
                            <div className="empty-state-icon" style={{background: '#F3E8FF', color: '#9333EA', marginBottom: '12px', width: '48px', height: '48px'}}>
                              <MessageSquare size={24} strokeWidth={1.5} />
                            </div>
                            <p className="empty-state-title" style={{fontSize: '14px', marginBottom: '4px'}}>Chưa có tin nhắn</p>
                            <p className="empty-state-desc" style={{margin: '0'}}>Hộp thư của bạn đang trống.</p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <div className="notification-wrapper header-desktop-only-action" ref={notifMenuRef}>
                  <div 
                    className={`icon-btn ${showNotifMenu ? 'active' : ''}`} 
                    style={{padding: '6px', borderRadius: '8px', background: showNotifMenu ? 'rgba(255,255,255,0.1)' : 'transparent'}}
                    onClick={() => { const s = showNotifMenu; closeAllMenus(); setShowNotifMenu(!s); }}
                  >
                    <Bell size={20} strokeWidth={1.5} color={showNotifMenu ? '#F59E0B' : '#fff'} />
                    {unreadNotifications > 0 && <span className="notification-dot">{unreadNotifications}</span>}
                  </div>
                  
                  {showNotifMenu && (
                    <div className="notification-dropdown glass-menu">
                      <div className="notification-dropdown-header" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                        <strong>Thông báo mới</strong>
                        <Link to="/dashboard/thong-bao" style={{fontSize: '12px', color: '#3B82F6', textDecoration: 'none'}} onClick={() => setShowNotifMenu(false)}>Xem tất cả</Link>
                      </div>
                      <div className="notification-dropdown-divider"></div>
                      <div className="notification-list">
                        {notifications.filter(n => n.type !== 'message').length > 0 ? notifications.filter(n => n.type !== 'message').slice(0, 4).map(n => (
                          <Link to="/dashboard/thong-bao" key={n.id} className={`notification-item ${!n.read ? 'unread' : ''}`} onClick={() => setShowNotifMenu(false)}>
                            <div className="notification-content">
                              <span className="notification-title">{n.title}</span>
                              <span className="notification-message">{n.message}</span>
                              <span className="notification-time">{n.time}</span>
                            </div>
                          </Link>
                        )) : (
                          <div className="notification-empty-state" style={{padding: '30px 20px'}}>
                            <div className="empty-state-icon" style={{background: '#DBEAFE', color: '#2563EB', marginBottom: '12px', width: '48px', height: '48px'}}>
                              <Bell size={24} strokeWidth={1.5} />
                            </div>
                            <p className="empty-state-title" style={{fontSize: '14px', marginBottom: '4px'}}>Không có thông báo</p>
                            <p className="empty-state-desc" style={{margin: '0'}}>Bạn đã xem hết các thông báo mới nhất.</p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="header-divider header-desktop-only-action"></div>
                
                <div className="user-profile-menu header-desktop-only-action" ref={profileMenuRef} onClick={() => { const s = showProfileMenu; closeAllMenus(); setShowProfileMenu(!s); }} style={{ background: showProfileMenu ? 'rgba(255,255,255,0.1)' : 'transparent' }}>
                  <img src={user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name || 'User')}&background=F59E0B&color=fff&size=36`} alt="User" className="user-avatar" />
                  <div className="user-text">
                    <span className="user-name" style={{color: '#fff'}}>{user.name || 'Người dùng'}</span>
                    <span className="user-role">Premium</span>
                  </div>
                  <ChevronDown size={14} color="#fff" className="user-chevron" style={{ transform: showProfileMenu ? 'rotate(180deg)' : 'none' }} />
                  
                  {showProfileMenu && (
                    <div className="profile-dropdown glass-menu">
                      <div className="profile-dropdown-header">
                        <img src={user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name || 'User')}&background=F59E0B&color=fff&size=40`} alt="User" />
                        <div>
                          <strong>{user.name || 'Người dùng'}</strong>
                          <span>{user.email || 'user@example.com'}</span>
                        </div>
                      </div>
                      <div className="profile-dropdown-divider"></div>
                      <Link to="/dashboard" className="profile-dropdown-item" onClick={() => setShowProfileMenu(false)}>
                        <User size={16} /> Trang quản lý (Dashboard)
                      </Link>
                      <Link to="/my-projects" className="profile-dropdown-item" onClick={() => setShowProfileMenu(false)}>
                        <FolderOpen size={16} /> Quản lý dự án
                      </Link>
                      <Link to="/quan-ly-tu-van" className="profile-dropdown-item" onClick={() => setShowProfileMenu(false)}>
                        <MessageSquare size={16} /> Yêu cầu tư vấn
                      </Link>
                      <Link to="/dashboard/don-mua-dich-vu" className="profile-dropdown-item" onClick={() => setShowProfileMenu(false)}>
                        <ShoppingBag size={16} /> Đơn hàng & Dịch vụ
                      </Link>
                      <Link to="/dashboard/yeu-thich" className="profile-dropdown-item" onClick={() => setShowProfileMenu(false)}>
                        <Heart size={16} /> Dự án & KTS yêu thích
                      </Link>
                      <div className="profile-dropdown-divider"></div>
                      <Link to="/dashboard/cai-dat" className="profile-dropdown-item" onClick={() => setShowProfileMenu(false)}>
                        <Settings size={16} /> Cài đặt tài khoản
                      </Link>
                      <Link to="/dashboard/tro-giup" className="profile-dropdown-item" onClick={() => setShowProfileMenu(false)}>
                        <HelpCircle size={16} /> Trợ giúp & Hỗ trợ
                      </Link>
                      <div className="profile-dropdown-divider"></div>
                      <button onClick={handleLogout} className="profile-dropdown-item text-red-500">
                        <LogOut size={16} /> Đăng xuất
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <div className="header-divider header-desktop-only-action"></div>
                <Link to="/dang-nhap" className="auth-btn btn-register header-desktop-only-action">
                  Đăng ký
                </Link>
                <Link to="/dang-nhap" className="login-btn header-desktop-only-action">
                  Đăng nhập
                </Link>
              </>
            )}

            {/* Mobile Hamburger Button */}
            <button 
              className="mobile-hamburger-btn" 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "Đóng menu" : "Mở menu"}
              title="Menu điều hướng"
            >
              {isMobileMenuOpen ? <X size={24} color="#fff" /> : <Menu size={24} color="#fff" />}
            </button>
          </div>
        </div>
      </div>  

      {/* Bottom Tier (Desktop Navigation) */}
      <div className="header-bottom">
        <div className="header-container">
          <nav className="nav-menu">
            <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>
              <Home size={18} /> Trang chủ
            </Link>
            <div className="nav-item-has-dropdown">
              <Link to="/mua-nha" className={`nav-link ${location.pathname.startsWith('/mua-nha') || location.pathname.startsWith('/chi-tiet-nha') ? 'active' : ''}`}>
                <Building2 size={18} /> Mua nhà <ChevronDown size={14} className="nav-chevron" />
              </Link>
              <div className="nav-dropdown">
                <Link to="/mua-nha?type=Biệt thự" className="nav-dropdown-item">
                  <Home size={16} /> Biệt thự & Dinh thự
                </Link>
                <Link to="/mua-nha?type=Nhà phố" className="nav-dropdown-item">
                  <Building size={16} /> Nhà phố thương mại
                </Link>
                <Link to="/mua-nha?type=Căn hộ" className="nav-dropdown-item">
                  <Layers size={16} /> Căn hộ cao cấp
                </Link>
              </div>
            </div>

            <div className="nav-item-has-dropdown">
              <Link to="/mua-dat" className={`nav-link ${location.pathname.startsWith('/mua-dat') || location.pathname.startsWith('/chi-tiet-dat') ? 'active' : ''}`}>
                <Map size={18} /> Mua đất <ChevronDown size={14} className="nav-chevron" />
              </Link>
              <div className="nav-dropdown">
                <Link to="/mua-dat?type=Đất dự án phân lô" className="nav-dropdown-item">
                  <MapPin size={16} /> Đất nền dự án
                </Link>
                <Link to="/mua-dat?type=Đất thổ cư" className="nav-dropdown-item">
                  <Map size={16} /> Đất thổ cư
                </Link>
              </div>
            </div>

            <div className="nav-item-has-dropdown">
              <Link to="/thiet-ke" className={`nav-link ${location.pathname === '/thiet-ke' ? 'active' : ''}`}>
                <PenTool size={18} /> Thiết kế <ChevronDown size={14} className="nav-chevron" />
                <span className="badge-hot">Hot</span>
              </Link>
              <div className="nav-dropdown">
                <Link to="/thiet-ke?category=noi-that" className="nav-dropdown-item">
                  <Layout size={16} /> Thiết kế nội thất
                </Link>
                <Link to="/thiet-ke?category=kien-truc" className="nav-dropdown-item">
                  <PaintBucket size={16} /> Thiết kế kiến trúc
                </Link>
                <Link to="/yeu-cau-tu-van" className="nav-dropdown-item">
                  <PieChart size={16} /> Tư vấn phong thủy
                </Link>
              </div>
            </div>

            <div className="nav-item-has-dropdown">
              <Link to="/du-doan" className={`nav-link ${location.pathname.startsWith('/du-doan') ? 'active' : ''}`}>
                <LayoutDashboard size={18} /> Dự đoán <ChevronDown size={14} className="nav-chevron" />
              </Link>
              <div className="nav-dropdown">
                <Link to="/du-doan/xay-nha" className="nav-dropdown-item">
                  <LineChart size={16} /> Dự toán chi phí xây
                </Link>
                <Link to="/du-doan/thi-truong-bat-dong-san" className="nav-dropdown-item">
                  <TrendingUp size={16} /> Biến động giá khu vực
                </Link>
                <Link to="/ai-home-advisor" className="nav-dropdown-item">
                  <BrainCircuit size={16} /> AI Home Predictor
                </Link>
              </div>
            </div>
            <Link to="/ai-home-advisor" className={`nav-link ${location.pathname === '/ai-home-advisor' ? 'active' : ''}`}>
              <Bot size={18} /> AI Home Advisor
            </Link>
            <Link to="/kien-truc-su" className={`nav-link ${location.pathname === '/kien-truc-su' ? 'active' : ''}`}>
              <Users size={18} /> Kiến trúc sư
            </Link>
            <Link to="/tin-tuc" className={`nav-link ${location.pathname === '/tin-tuc' ? 'active' : ''}`}>
              <Newspaper size={18} /> Tin tức
            </Link>
          </nav>
        </div>
      </div>

      {/* Mobile Navigation Drawer & Backdrop */}
      {isMobileMenuOpen && (
        <div className="mobile-drawer-backdrop" onClick={() => setIsMobileMenuOpen(false)}>
          <div className="mobile-drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div className="mobile-drawer-header">
              <div className="logo-section">
                <div className="logo-icon-wrap">
                  <Home size={24} color="#D97706" />
                </div>
                <span className="logo-title" style={{fontSize: '18px'}}><span style={{color: '#fff'}}>HOME</span><span className="logo-match-text">MATCH</span></span>
              </div>
              <button 
                className="mobile-drawer-close" 
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Đóng menu"
              >
                <X size={24} color="#fff" />
              </button>
            </div>

            {/* Mobile Search */}
            <div className="mobile-drawer-search">
              <input 
                type="text" 
                placeholder="Tìm kiếm nhà, dự án, thiết kế..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    navigate('/tim-kiem?q=' + encodeURIComponent(searchQuery));
                    setIsMobileMenuOpen(false);
                  }
                }}
              />
              <button 
                className="mobile-search-submit"
                onClick={() => {
                  navigate('/tim-kiem?q=' + encodeURIComponent(searchQuery));
                  setIsMobileMenuOpen(false);
                }}
              >
                <Search size={18} color="#D97706" />
              </button>
            </div>

            {/* Mobile User Quick Status */}
            {user ? (
              <div className="mobile-user-card">
                <img src={user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name || 'User')}&background=F59E0B&color=fff&size=40`} alt="Avatar" className="mobile-user-avatar" />
                <div className="mobile-user-info">
                  <div className="mobile-user-name">{user.name || 'Người dùng'}</div>
                  <div className="mobile-user-email">{user.email || 'user@homematch.vn'}</div>
                </div>
                <Link to="/dashboard" className="mobile-user-dashboard-link" onClick={() => setIsMobileMenuOpen(false)}>
                  Dashboard
                </Link>
              </div>
            ) : (
              <div className="mobile-auth-buttons">
                <Link to="/dang-nhap" className="mobile-btn-login" onClick={() => setIsMobileMenuOpen(false)}>
                  Đăng nhập
                </Link>
                <Link to="/dang-nhap" className="mobile-btn-register" onClick={() => setIsMobileMenuOpen(false)}>
                  Đăng ký ngay
                </Link>
              </div>
            )}

            {/* Mobile Quick Action Buttons Bar */}
            <div className="mobile-quick-actions-bar">
              <Link to="/gio-hang" className="mobile-quick-btn" onClick={() => setIsMobileMenuOpen(false)}>
                <ShoppingCart size={20} color="#F59E0B" />
                <span>Giỏ hàng</span>
                {cart.length > 0 && <span className="mobile-badge">{cart.length}</span>}
              </Link>
              <Link to="/dashboard/yeu-thich" className="mobile-quick-btn" onClick={() => setIsMobileMenuOpen(false)}>
                <Heart size={20} color="#EC4899" />
                <span>Yêu thích</span>
                {favorites.length > 0 && <span className="mobile-badge">{favorites.length}</span>}
              </Link>
              <Link to="/dashboard/tin-nhan" className="mobile-quick-btn" onClick={() => setIsMobileMenuOpen(false)}>
                <MessageSquare size={20} color="#3B82F6" />
                <span>Tin nhắn</span>
                {getUnreadCount() > 0 && <span className="mobile-badge">{getUnreadCount()}</span>}
              </Link>
              <Link to="/dashboard/thong-bao" className="mobile-quick-btn" onClick={() => setIsMobileMenuOpen(false)}>
                <Bell size={20} color="#10B981" />
                <span>Thông báo</span>
                {unreadNotifications > 0 && <span className="mobile-badge">{unreadNotifications}</span>}
              </Link>
            </div>

            {/* Mobile Nav Links Accordion */}
            <nav className="mobile-nav-list">
              <Link to="/" className={`mobile-nav-item ${location.pathname === '/' ? 'active' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>
                <div className="mobile-nav-title"><Home size={20} /> Trang chủ</div>
              </Link>

              {/* Mua nhà accordion */}
              <div className="mobile-accordion-group">
                <div 
                  className={`mobile-accordion-trigger ${location.pathname.startsWith('/mua-nha') ? 'active' : ''}`}
                  onClick={() => setExpandedMobileGroup(expandedMobileGroup === 'house' ? null : 'house')}
                >
                  <div className="mobile-nav-title"><Building2 size={20} /> Mua nhà</div>
                  <ChevronRight size={18} className={`accordion-chevron ${expandedMobileGroup === 'house' ? 'rotate-down' : ''}`} />
                </div>
                {expandedMobileGroup === 'house' && (
                  <div className="mobile-accordion-content">
                    <Link to="/mua-nha" onClick={() => setIsMobileMenuOpen(false)}>Tất cả nhà bán</Link>
                    <Link to="/mua-nha?type=Biệt thự" onClick={() => setIsMobileMenuOpen(false)}>Biệt thự & Dinh thự</Link>
                    <Link to="/mua-nha?type=Nhà phố" onClick={() => setIsMobileMenuOpen(false)}>Nhà phố thương mại</Link>
                    <Link to="/mua-nha?type=Căn hộ" onClick={() => setIsMobileMenuOpen(false)}>Căn hộ cao cấp</Link>
                  </div>
                )}
              </div>

              {/* Mua đất accordion */}
              <div className="mobile-accordion-group">
                <div 
                  className={`mobile-accordion-trigger ${location.pathname.startsWith('/mua-dat') ? 'active' : ''}`}
                  onClick={() => setExpandedMobileGroup(expandedMobileGroup === 'land' ? null : 'land')}
                >
                  <div className="mobile-nav-title"><Map size={20} /> Mua đất</div>
                  <ChevronRight size={18} className={`accordion-chevron ${expandedMobileGroup === 'land' ? 'rotate-down' : ''}`} />
                </div>
                {expandedMobileGroup === 'land' && (
                  <div className="mobile-accordion-content">
                    <Link to="/mua-dat" onClick={() => setIsMobileMenuOpen(false)}>Tất cả đất bán</Link>
                    <Link to="/mua-dat?type=Đất dự án phân lô" onClick={() => setIsMobileMenuOpen(false)}>Đất nền dự án</Link>
                    <Link to="/mua-dat?type=Đất thổ cư" onClick={() => setIsMobileMenuOpen(false)}>Đất thổ cư</Link>
                  </div>
                )}
              </div>

              {/* Thiết kế accordion */}
              <div className="mobile-accordion-group">
                <div 
                  className={`mobile-accordion-trigger ${location.pathname.startsWith('/thiet-ke') ? 'active' : ''}`}
                  onClick={() => setExpandedMobileGroup(expandedMobileGroup === 'design' ? null : 'design')}
                >
                  <div className="mobile-nav-title"><PenTool size={20} /> Thiết kế & Kiến trúc <span className="badge-hot" style={{marginLeft: '8px'}}>Hot</span></div>
                  <ChevronRight size={18} className={`accordion-chevron ${expandedMobileGroup === 'design' ? 'rotate-down' : ''}`} />
                </div>
                {expandedMobileGroup === 'design' && (
                  <div className="mobile-accordion-content">
                    <Link to="/thiet-ke" onClick={() => setIsMobileMenuOpen(false)}>Thư viện thiết kế</Link>
                    <Link to="/thiet-ke?category=noi-that" onClick={() => setIsMobileMenuOpen(false)}>Thiết kế nội thất</Link>
                    <Link to="/thiet-ke?category=kien-truc" onClick={() => setIsMobileMenuOpen(false)}>Thiết kế kiến trúc</Link>
                    <Link to="/yeu-cau-tu-van" onClick={() => setIsMobileMenuOpen(false)}>Tư vấn phong thủy</Link>
                  </div>
                )}
              </div>

              {/* Dự đoán accordion */}
              <div className="mobile-accordion-group">
                <div 
                  className={`mobile-accordion-trigger ${location.pathname.startsWith('/du-doan') ? 'active' : ''}`}
                  onClick={() => setExpandedMobileGroup(expandedMobileGroup === 'prediction' ? null : 'prediction')}
                >
                  <div className="mobile-nav-title"><LayoutDashboard size={20} /> Dự đoán & Định giá</div>
                  <ChevronRight size={18} className={`accordion-chevron ${expandedMobileGroup === 'prediction' ? 'rotate-down' : ''}`} />
                </div>
                {expandedMobileGroup === 'prediction' && (
                  <div className="mobile-accordion-content">
                    <Link to="/du-doan/xay-nha" onClick={() => setIsMobileMenuOpen(false)}>Dự toán chi phí xây nhà</Link>
                    <Link to="/du-doan/thi-truong-bat-dong-san" onClick={() => setIsMobileMenuOpen(false)}>Biến động giá thị trường</Link>
                    <Link to="/ai-home-advisor" onClick={() => setIsMobileMenuOpen(false)}>AI Home Predictor</Link>
                  </div>
                )}
              </div>

              <Link to="/ai-home-advisor" className={`mobile-nav-item ${location.pathname === '/ai-home-advisor' ? 'active' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>
                <div className="mobile-nav-title"><Bot size={20} /> AI Home Advisor</div>
              </Link>
              <Link to="/kien-truc-su" className={`mobile-nav-item ${location.pathname === '/kien-truc-su' ? 'active' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>
                <div className="mobile-nav-title"><Users size={20} /> Kiến trúc sư</div>
              </Link>
              <Link to="/tin-tuc" className={`mobile-nav-item ${location.pathname === '/tin-tuc' ? 'active' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>
                <div className="mobile-nav-title"><Newspaper size={20} /> Tin tức</div>
              </Link>
              <Link to="/ban-do" className={`mobile-nav-item ${location.pathname === '/ban-do' ? 'active' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>
                <div className="mobile-nav-title"><MapPin size={20} /> Bản đồ quy hoạch</div>
              </Link>
              <Link to="/ve-chung-toi" className={`mobile-nav-item ${location.pathname === '/ve-chung-toi' ? 'active' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>
                <div className="mobile-nav-title"><HelpCircle size={20} /> Về chúng tôi</div>
              </Link>

              {user && (
                <button className="mobile-nav-logout-btn" onClick={() => { handleLogout(); setIsMobileMenuOpen(false); }}>
                  <LogOut size={18} /> Đăng xuất
                </button>
              )}
            </nav>
          </div>
        </div>
      )}
      {/* Sticky Mobile Bottom Navigation Bar */}
      <nav className="mobile-bottom-nav" aria-label="Điều hướng chính mobile">
        <Link to="/" className={`mobile-bottom-item ${location.pathname === '/' ? 'active' : ''}`}>
          <Home size={20} strokeWidth={location.pathname === '/' ? 2.4 : 1.8} />
          <span>Trang chủ</span>
        </Link>
        <Link to="/mua-nha" className={`mobile-bottom-item ${location.pathname.startsWith('/mua-nha') || location.pathname.startsWith('/chi-tiet-nha') ? 'active' : ''}`}>
          <Building2 size={20} strokeWidth={location.pathname.startsWith('/mua-nha') ? 2.4 : 1.8} />
          <span>Mua nhà</span>
        </Link>
        <Link to="/mua-dat" className={`mobile-bottom-item ${location.pathname.startsWith('/mua-dat') || location.pathname.startsWith('/chi-tiet-dat') ? 'active' : ''}`}>
          <Map size={20} strokeWidth={location.pathname.startsWith('/mua-dat') ? 2.4 : 1.8} />
          <span>Mua đất</span>
        </Link>
        <Link to="/thiet-ke" className={`mobile-bottom-item ${location.pathname.startsWith('/thiet-ke') ? 'active' : ''}`}>
          <Layout size={20} strokeWidth={location.pathname.startsWith('/thiet-ke') ? 2.4 : 1.8} />
          <span>Thiết kế</span>
        </Link>
        <button 
          type="button"
          className={`mobile-bottom-item ${isMobileMenuOpen ? 'active' : ''}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <Menu size={20} strokeWidth={isMobileMenuOpen ? 2.4 : 1.8} />
          <span>Danh mục</span>
        </button>
      </nav>
    </header>
  );
};

export default Header;
