import React from 'react';
import { Search, Bell, Moon, Sun, ChevronDown, User, Settings, LogOut, Menu } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';
import './AdminHeader.css';

const AdminHeader = ({ onToggleSidebar }) => {
  const { user, logout, unreadNotifications } = useAppContext();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const searchInputRef = React.useRef(null);
  const [isDarkMode, setIsDarkMode] = React.useState(false);

  React.useEffect(() => {
    // Check initial dark mode state
    setIsDarkMode(document.body.classList.contains('dark-mode'));

    // Ctrl+K shortcut
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleDarkMode = () => {
    const newDarkMode = !isDarkMode;
    setIsDarkMode(newDarkMode);
    if (newDarkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getInitials = (name) => {
    if (!name) return 'A';
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  };

  return (
    <header className="admin-header">
      <div className="admin-header-left">
        <button 
          className="admin-mobile-toggle-btn" 
          onClick={onToggleSidebar}
          aria-label="Mở menu quản trị"
          title="Menu quản trị"
        >
          <Menu size={22} />
        </button>
        <div className="admin-header-search">
          <Search className="admin-search-icon" size={18} />
          <input 
            ref={searchInputRef}
            type="text" 
            placeholder="Tìm kiếm..." 
            className="admin-search-input"
          />
          <div className="admin-search-shortcut">Ctrl + K</div>
        </div>
      </div>
      
      <div className="admin-header-actions">
        <button className="admin-icon-btn admin-notification-btn" onClick={() => navigate('/admin/notifications')}>
          <Bell size={20} />
          {unreadNotifications > 0 && <span className="admin-notification-badge">{unreadNotifications}</span>}
        </button>
        
        <button className="admin-icon-btn" onClick={toggleDarkMode} title="Chuyển chế độ sáng/tối">
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        
        <div className="admin-header-profile-wrap">
          <div className="admin-header-profile" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {user?.Avatar ? (
              <img src={`http://localhost:5000${user.Avatar}`} alt={user?.FullName} className="admin-header-avatar" />
            ) : (
              <div className="admin-header-avatar-placeholder">
                {getInitials(user?.FullName || 'Admin')}
              </div>
            )}
            <div className="admin-header-user">
              <span className="admin-header-name">{user?.FullName || 'Quản trị viên'}</span>
              <span className="admin-header-role">Admin</span>
            </div>
            <ChevronDown size={16} className={`admin-header-chevron ${isMenuOpen ? 'rotate' : ''}`} />
          </div>

          {isMenuOpen && (
            <div className="admin-header-dropdown">
              <div className="admin-dropdown-header">
                <strong>{user?.FullName || 'Admin'}</strong>
                <span>{user?.Email || 'admin@homematch.com'}</span>
              </div>
              <div className="admin-dropdown-divider"></div>
              <div className="admin-dropdown-item">
                <User size={16} /> Hồ sơ cá nhân
              </div>
              <div className="admin-dropdown-item">
                <Settings size={16} /> Cài đặt hệ thống
              </div>
              <div className="admin-dropdown-divider"></div>
              <div className="admin-dropdown-item logout" onClick={handleLogout}>
                <LogOut size={16} /> Đăng xuất
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;
