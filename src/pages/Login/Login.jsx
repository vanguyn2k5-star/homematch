import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Home, Settings, Phone, Globe, Eye, EyeOff, Mail, Lock, HelpCircle, Shield, ScanFace, User, AlertCircle, Fingerprint, CheckCircle2, XCircle, X } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { authService } from '../../services/authService';
import { useGoogleLogin } from '@react-oauth/google';
import './Login.css';

const Login = ({ defaultTab = 'login' }) => {
  const [activeTab, setActiveTab] = useState(defaultTab);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [globalError, setGlobalError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // Load Facebook SDK
    window.fbAsyncInit = function() {
      window.FB.init({
        appId      : import.meta.env.VITE_FACEBOOK_APP_ID || '1111111111111111',
        cookie     : true,
        xfbml      : true,
        version    : 'v18.0'
      });
    };

    (function(d, s, id){
       var js, fjs = d.getElementsByTagName(s)[0];
       if (d.getElementById(id)) {return;}
       js = d.createElement(s); js.id = id;
       js.src = "https://connect.facebook.net/vi_VN/sdk.js";
       fjs.parentNode.insertBefore(js, fjs);
     }(document, 'script', 'facebook-jssdk'));
  }, []);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { login } = useAppContext();

  const [isBiometricLoading, setIsBiometricLoading] = useState(false);

  useEffect(() => {
    setActiveTab(defaultTab);
  }, [defaultTab]);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
    setGlobalError(null);
  };

  const validate = () => {
    let newErrors = {};
    if (activeTab === 'register' && !formData.name.trim()) newErrors.name = 'Vui lòng nhập họ và tên';
    if (!formData.email.trim()) newErrors.email = 'Vui lòng nhập email hoặc số điện thoại';
    else if (formData.email.includes('@') && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email không hợp lệ';
    }
    if (!formData.password) newErrors.password = 'Vui lòng nhập mật khẩu';
    else if (formData.password.length < 6) newErrors.password = 'Mật khẩu phải có ít nhất 6 ký tự';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const redirectUser = () => {
    const redirectPath = searchParams.get('redirect');
    if (redirectPath) {
      navigate(redirectPath);
    } else {
      navigate('/');
    }
  };

  const handleSubmit = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      setGlobalError(null);
      try {
        if (activeTab === 'register') {
          await authService.register(formData.name, formData.email, formData.password);
          
          // Switch to login tab and show success message
          setActiveTab('login');
          
          // Optional: clear password field so they have to retype it?
          // Let's keep it filled for convenience, just set a global success message
          // but since globalError is used for errors, let's just alert for now or set a custom state.
          // Since we don't have a globalSuccess state, a simple alert works best for quick feedback
          alert('🎉 Đăng ký thành công! Vui lòng bấm "Đăng nhập" để vào ứng dụng.');
          
        } else {
          const res = await authService.login(formData.email, formData.password);
          login(res.user);
          redirectUser();
        }
      } catch (err) {
        setGlobalError(err.message);
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleGoogleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        setIsSubmitting(true);
        const res = await authService.googleLogin(tokenResponse.access_token);
        login(res.user);
        redirectUser();
      } catch (err) {
        setGlobalError(err.message);
        setIsSubmitting(false);
      }
    },
    onError: () => setGlobalError('Đăng nhập Google thất bại.')
  });

  const handleFacebookLogin = (e) => {
    e.preventDefault();
    if (!window.FB) {
      setGlobalError('Facebook SDK chưa được tải. Vui lòng thử lại sau.');
      return;
    }
    
    window.FB.login(function(response) {
      if (response.authResponse) {
        setIsSubmitting(true);
        authService.facebookLogin(response.authResponse.accessToken)
          .then(res => {
            login(res.user);
            redirectUser();
          })
          .catch(err => {
            setGlobalError(err.message);
            setIsSubmitting(false);
          });
      } else {
        setGlobalError('Đăng nhập Facebook đã bị hủy.');
      }
    }, {scope: 'public_profile,email'});
  };

  // Real WebAuthn (Passkey / Face ID) Login
  const handleBiometricLogin = async (e) => {
    if (e) e.preventDefault();
    setIsBiometricLoading(true);
    setGlobalError(null);
    try {
      const res = await authService.loginWithPasskey();
      login(res.user);
      redirectUser();
    } catch (err) {
      if (err.message !== 'CANCELLED') {
        setGlobalError(err.message);
      }
    } finally {
      setIsBiometricLoading(false);
    }
  };

  return (
    <div className="login-page">
      {/* No fake HUD modals needed */}

      {/* Left Side - Hero */}
      <div className="login-hero">
        <div className="login-hero-bg">
          <img src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80" alt="Beautiful House" />
          <div className="login-hero-overlay"></div>
        </div>

        <div className="login-hero-content">
          {/* Top bar */}
          <div className="login-hero-top">
            <Link to="/" className="login-logo">
              <div className="login-logo-icon">
                <Home size={20} color="#fff" />
              </div>
              <div className="login-logo-text">
                <span className="login-logo-name">HOMEMATCH</span>
                <span className="login-logo-tagline">Design your future</span>
              </div>
            </Link>

            <div className="login-hero-actions">
              <button className="login-icon-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}><Settings size={18} /></button>
              <button className="login-icon-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}><Phone size={18} /></button>
              <button className="login-lang-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}><Globe size={14} /> VI <span className="login-chevron">▾</span></button>
            </div>
          </div>

          {/* Main Text */}
          <div className="login-hero-main">
            <h1 className="login-hero-title">Chào mừng trở lại!</h1>
            <p className="login-hero-subtitle">
              Đăng nhập để tiếp tục hành trình<br />
              kiến tạo không gian sống mơ ước của bạn.
            </p>

            {/* Feature list */}
            <div className="login-features">
              <div className="login-feature-item">
                <div className="login-feature-icon icon-blue">
                  <Home size={18} />
                </div>
                <div className="login-feature-text">
                  <h4>Hàng ngàn mẫu nhà đẹp</h4>
                  <p>Tham khảo bộ sưu tập nhà phố, biệt thự, căn hộ và đất nền được cập nhật mỗi ngày.</p>
                </div>
              </div>

              <div className="login-feature-item">
                <div className="login-feature-icon icon-purple">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v8M8 12h8"/></svg>
                </div>
                <div className="login-feature-text">
                  <h4>AI gợi ý thông minh</h4>
                  <p>Công nghệ AI Advisor đề xuất giải pháp thiết kế và dự toán phù hợp nhất cho bạn.</p>
                </div>
              </div>

              <div className="login-feature-item">
                <div className="login-feature-icon icon-green">
                  <Shield size={18} />
                </div>
                <div className="login-feature-text">
                  <h4>An toàn & bảo mật</h4>
                  <p>Thông tin của bạn được bảo mật tuyệt đối với công nghệ mã hóa tiên tiến.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Testimonial */}
          <div className="login-testimonial">
            <div className="login-testimonial-quote">
              <span className="quote-mark">"</span>
              <p>HomeMatch giúp tôi tìm được kiến trúc sư phù hợp và hiện thực hóa ngôi nhà mơ ước một cách dễ dàng.</p>
            </div>
            <div className="login-testimonial-author">
              <img src="https://ui-avatars.com/api/?name=NMT&background=F59E0B&color=fff&size=40" alt="Author" />
              <div className="login-testimonial-info">
                <strong>Nguyễn Minh Tuấn</strong>
                <span>Khách hàng tại TP. HCM</span>
                <div className="login-testimonial-stars">
                  {'★★★★★'.split('').map((s, i) => <span key={i} className="star-gold">{s}</span>)}
                </div>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="login-copyright">
            © 2024 HomeMatch. All rights reserved.
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="login-form-side">
        <div className="login-form-card">
          <h2 className="login-form-title">{activeTab === 'login' ? 'Đăng nhập' : 'Đăng ký'}</h2>
          <p className="login-form-welcome">Chào mừng bạn {activeTab === 'login' ? 'trở lại ' : 'đến với '}HomeMatch 👋</p>

          {/* Tabs */}
          <div className="login-tabs">
            <button 
              type="button"
              className={`login-tab ${activeTab === 'login' ? 'active' : ''}`}
              onClick={() => { navigate('/dang-nhap'); setErrors({}); setGlobalError(null); }}
            >
              Đăng nhập
            </button>
            <button 
              type="button"
              className={`login-tab ${activeTab === 'register' ? 'active' : ''}`}
              onClick={() => { navigate('/dang-ky'); setErrors({}); setGlobalError(null); }}
            >
              Đăng ký tài khoản
            </button>
          </div>

          {globalError && (
            <div className="login-global-error">
              <AlertCircle size={16} />
              {globalError}
            </div>
          )}

          {/* Form */}
          <form className="login-form" onSubmit={handleSubmit}>
            {activeTab === 'register' && (
              <div className="login-field">
                <label>Họ và tên</label>
                <div className={`login-input-wrapper ${errors.name ? 'error' : ''}`}>
                  <User size={18} className="login-input-icon" />
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Nhập họ và tên" 
                  />
                </div>
                {errors.name && <span className="login-error-text" style={{color: 'red', fontSize: '12px'}}>{errors.name}</span>}
              </div>
            )}

            <div className="login-field">
              <label>Email hoặc số điện thoại</label>
              <div className={`login-input-wrapper ${errors.email ? 'error' : ''}`}>
                <Mail size={18} className="login-input-icon" />
                <input 
                  type="text" 
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Nhập email" 
                />
              </div>
              {errors.email && <span className="login-error-text" style={{color: 'red', fontSize: '12px'}}>{errors.email}</span>}
            </div>

            <div className="login-field">
              <label>Mật khẩu</label>
              <div className={`login-input-wrapper ${errors.password ? 'error' : ''}`}>
                <Lock size={18} className="login-input-icon" />
                <input 
                  type={showPassword ? 'text' : 'password'} 
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="Nhập mật khẩu" 
                />
                <button 
                  type="button" 
                  className="login-toggle-pw"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && <span className="login-error-text" style={{color: 'red', fontSize: '12px'}}>{errors.password}</span>}
            </div>

            {activeTab === 'login' && (
              <div className="login-options">
                <label className="login-checkbox-label">
                  <input 
                    type="checkbox" 
                    checked={rememberMe} 
                    onChange={(e) => setRememberMe(e.target.checked)} 
                  />
                  <span className="login-checkbox-custom"></span>
                  Ghi nhớ đăng nhập
                </label>
                <button type="button" style={{background: 'none', border: 'none', color: '#3b82f6', cursor: 'pointer', fontSize: '14px', fontWeight: '500'}} onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>Quên mật khẩu?</button>
              </div>
            )}

            <button type="submit" className="login-submit-btn" disabled={isSubmitting}>
              {isSubmitting ? 'Đang xử lý...' : (activeTab === 'login' ? 'Đăng nhập' : 'Đăng ký tài khoản')}
            </button>
          </form>

          {/* Divider */}
          <div className="login-divider">
            <span>Hoặc</span>
          </div>

          {/* Social Login */}
          <div className="login-social-section">
            <p className="login-social-title">Đăng nhập nhanh với</p>
            <div className="login-social-grid">
              <button type="button" className="login-social-btn" onClick={() => handleGoogleLogin()} disabled={isSubmitting}>
                <svg width="20" height="20" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                Google
              </button>
              <button type="button" className="login-social-btn" onClick={handleFacebookLogin} disabled={isSubmitting}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#1877F2"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                Facebook
              </button>
            </div>
          </div>

          {/* Face ID / Passkey */}
          <button type="button" className="login-faceid-btn" onClick={handleBiometricLogin} disabled={isBiometricLoading || isSubmitting}>
            <ScanFace size={20} />
            {isBiometricLoading ? 'Đang chờ xác thực...' : 'Đăng nhập bằng Passkey / Face ID'}
          </button>

          {/* Security Badge */}
          <div className="login-security-badge">
            <div className="login-security-icon">
              <Shield size={24} />
            </div>
            <div className="login-security-text">
              <strong>Bảo mật tuyệt đối</strong>
              <p>Chúng tôi cam kết bảo vệ thông tin cá nhân của bạn với công nghệ mã hóa tiên tiến.</p>
            </div>
          </div>

          {/* Support */}
          <div className="login-support">
            <p className="login-support-title">Bạn cần hỗ trợ?</p>
            <div className="login-support-links">
              <Link to="/dashboard/tro-giup"><HelpCircle size={14} /> Trung tâm hỗ trợ</Link>
              <Link to="/ve-chung-toi"><Phone size={14} /> Liên hệ với chúng tôi</Link>
            </div>
          </div>
        </div>
      </div>


    </div>
  );
};

export default Login;
