import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, Mail, Lock, Eye, EyeOff, LogIn, ArrowRight } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { authService } from '../../services/authService';
import './AdminLogin.css';

const AdminLogin = () => {
  const navigate = useNavigate();
  const { login } = useAppContext();
  
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const response = await authService.login(formData.email, formData.password);
      
      if (String(response.user.role || '').trim().toLowerCase() !== 'admin') {
        throw new Error('Tài khoản của bạn không có quyền truy cập trang quản trị!');
      }

      login(response.user, response.token);
      navigate('/admin');
    } catch (err) {
      setError(err.message || 'Email hoặc mật khẩu không chính xác');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="admin-login-container">
      <div className="admin-login-split">
        {/* Left Side: Form */}
        <div className="admin-login-form-side">
          <div className="admin-login-form-wrapper">
            <div className="admin-login-logo">
              <div className="admin-login-icon">
                <Home size={32} color="#F97316" strokeWidth={2} />
              </div>
              <div className="admin-login-brand">
                <h1>HOME<span>MATCH</span></h1>
                <p>Cổng thông tin dành cho Quản trị viên</p>
              </div>
            </div>

            <div className="admin-login-header">
              <h2>Đăng nhập Hệ thống</h2>
              <p>Vui lòng đăng nhập tài khoản quản trị để tiếp tục</p>
            </div>

            {error && <div className="admin-login-error">{error}</div>}

            <form onSubmit={handleSubmit} className="admin-login-form">
              <div className="admin-input-group">
                <label>Email quản trị</label>
                <div className="admin-input-wrapper">
                  <Mail size={20} className="admin-input-icon" />
                  <input
                    type="email"
                    placeholder="admin@homematch.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="admin-input-group">
                <label>Mật khẩu</label>
                <div className="admin-input-wrapper">
                  <Lock size={20} className="admin-input-icon" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Nhập mật khẩu..."
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                  />
                  <button
                    type="button"
                    className="admin-password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <div className="admin-login-options">
                <label className="admin-checkbox-label">
                  <input type="checkbox" />
                  <span>Ghi nhớ đăng nhập</span>
                </label>
                <a href="#" className="admin-forgot-password">Quên mật khẩu?</a>
              </div>

              <button type="submit" className="admin-submit-btn" disabled={isLoading}>
                {isLoading ? (
                  <span className="admin-spinner"></span>
                ) : (
                  <>
                    <LogIn size={20} />
                    <span>Đăng nhập</span>
                    <ArrowRight size={20} className="admin-btn-arrow" />
                  </>
                )}
              </button>
            </form>

            <div className="admin-login-footer">
              <p>© 2026 HomeMatch Inc. All rights reserved.</p>
              <p>Hệ thống được bảo mật mã hóa đầu cuối 256-bit.</p>
            </div>
          </div>
        </div>

        {/* Right Side: Image/Branding */}
        <div className="admin-login-image-side">
          <div className="admin-login-image-overlay">
            <div className="admin-login-showcase">
              <h2>HomeMatch Workspace</h2>
              <p>Nền tảng công nghệ số quản lý bất động sản toàn diện nhất dành cho doanh nghiệp và quản trị viên.</p>
              
              <div className="admin-stats-row">
                <div className="admin-stat-item">
                  <h3>15K+</h3>
                  <span>Giao dịch</span>
                </div>
                <div className="admin-stat-item">
                  <h3>99.9%</h3>
                  <span>Uptime</span>
                </div>
                <div className="admin-stat-item">
                  <h3>24/7</h3>
                  <span>Bảo mật</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
