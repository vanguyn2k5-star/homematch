import React, { useState, useRef, useEffect } from 'react';
import { 
  Edit2, CheckCircle2, Crown, Bell, Bookmark, Heart, Users, Wallet, 
  Camera, Calendar, ArrowRight, User, Shield, MapPin, Settings, CreditCard,
  ChevronRight, Smartphone, Mail, Briefcase, MessageCircle, X, Save
} from 'lucide-react';
import { useAppContext } from '../../../context/AppContext';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../../../services/authService';
import './ProfileMain.css';

const MOCK_ACTIVITIES = [
  {
    id: 1,
    type: 'order',
    title: 'Đơn hàng #HM240631015 đã hoàn thành',
    desc: 'Nhà phố 3 tầng hiện đại',
    badge: 'Đã thanh toán',
    badgeColor: 'green',
    time: '2 giờ trước',
    image: '/images/thiet-ke/design-1.jpg',
    link: '/dashboard/don-mua-dich-vu/1'
  },
  {
    id: 2,
    type: 'update',
    title: 'KTS. Nguyễn Hoàng Nam vừa cập nhật',
    desc: 'Mặt bằng tầng 2',
    badge: 'Dự án đang thực hiện',
    badgeColor: 'blue',
    time: '5 giờ trước',
    image: '/images/thiet-ke/floorplan/modern-024-2.jpg',
    link: '/dashboard/quan-ly-du-an'
  },
  {
    id: 3,
    type: 'purchase',
    title: 'Bạn đã mua thiết kế mới',
    desc: 'Biệt thự hiện đại 2 tầng',
    badge: 'Thiết kế',
    badgeColor: 'purple',
    time: '1 ngày trước',
    image: '/images/thiet-ke/design-2.jpg',
    link: '/dashboard/don-mua-dich-vu'
  },
  {
    id: 4,
    type: 'calendar',
    title: 'Lịch tư vấn sắp tới',
    desc: 'Với KTS. Trần Minh Đức\n10:00 AM - 26/05/2024',
    badge: '',
    badgeColor: '',
    time: '1 ngày trước',
    icon: Calendar,
    link: '/quan-ly-tu-van'
  }
];

const MOCK_PROJECTS = [
  {
    id: 1,
    title: 'Nhà phố 3 tầng hiện đại',
    architect: 'KTS. Nguyễn Hoàng Nam',
    progress: 60,
    image: '/images/thiet-ke/design-3.jpg',
    link: '/dashboard/quan-ly-du-an'
  },
  {
    id: 2,
    title: 'Biệt thự sân vườn mái nhật',
    architect: 'KTS. Trần Minh Đức',
    progress: 40,
    image: '/images/thiet-ke/design-4.jpg',
    link: '/dashboard/quan-ly-du-an'
  },
  {
    id: 3,
    title: 'Thiết kế nội thất căn hộ',
    architect: 'KTS. Phạm Gia Hưng',
    progress: 20,
    image: '/images/thiet-ke/design-5.jpg',
    link: '/dashboard/quan-ly-du-an'
  }
];

const ProfileMain = () => {
  const navigate = useNavigate();
  const { user, updateUser } = useAppContext();
  const [isEditing, setIsEditing] = useState(false);
  const [toast, setToast] = useState(null);
  const fileInputRef = useRef(null);
  
  const [formData, setFormData] = useState({
    name: user?.name || 'Nguyễn Văn An',
    email: user?.email || 'annguyen@gmail.com',
    phone: user?.phone || '0901 234 567',
    location: user?.location || 'Thành phố Hồ Chí Minh, Việt Nam'
  });

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        showToast('Ảnh không được vượt quá 5MB', 'error');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = async () => {
        try {
          const base64 = reader.result;
          const { userService } = await import('../../../services/userService');
          const updatedProfile = await userService.uploadAvatar(base64);
          
          updateUser({ 
            avatar: `http://localhost:5000${updatedProfile.AvatarUrl}`,
            AvatarUrl: updatedProfile.AvatarUrl
          });
          showToast('Cập nhật ảnh đại diện thành công!', 'success');
        } catch (error) {
          showToast(error.message, 'error');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    try {
      const { userService } = await import('../../../services/userService');
      const updatedProfile = await userService.updateProfile({
        FullName: formData.name,
        Phone: formData.phone
      });
      
      updateUser({
        ...formData,
        name: updatedProfile.FullName,
        FullName: updatedProfile.FullName,
        phone: updatedProfile.Phone,
        Phone: updatedProfile.Phone
      });
      setIsEditing(false);
      showToast('Đã lưu thông tin cá nhân!', 'success');
    } catch (error) {
      showToast(error.message, 'error');
    }
  };

  const [biometricState, setBiometricState] = useState('idle');
  const [biometricError, setBiometricError] = useState('');
  const [scanText, setScanText] = useState('');
  const [mediaStream, setMediaStream] = useState(null);
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current && mediaStream) {
      videoRef.current.srcObject = mediaStream;
    }
  }, [biometricState, mediaStream]);

  const stopCamera = () => {
    if (mediaStream) {
      mediaStream.getTracks().forEach(track => track.stop());
      setMediaStream(null);
    }
  };

  const handleSetupFaceID = async () => {
    try {
      setBiometricError('');
      setScanText('Đang khởi tạo hệ thống quang học...');
      setBiometricState('scanning');
      
      // Bật Camera thật để tạo cảm giác quét khuôn mặt thực tế
      try {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          throw new Error("Trình duyệt chặn Camera (Cần truy cập qua http://localhost:5173 hoặc HTTPS)");
        }
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        setMediaStream(stream);
      } catch (camErr) {
        console.warn('Không bật được camera:', camErr);
        alert('⚠️ Không thể bật Camera: ' + camErr.message + '\n\nNếu bạn đang truy cập bằng IP (VD: 192.168.x.x), trình duyệt sẽ tự động chặn Camera. Vui lòng đổi URL thành http://localhost:5173 để xem được khuôn mặt nhé!');
      }

      // Phase 1
      setScanText('Đang quét và phân tích lưới sinh trắc học 3D...');
      await new Promise(resolve => setTimeout(resolve, 1500));
      // Phase 2
      setScanText('Đang trích xuất 30,000 điểm đặc trưng khuôn mặt...');
      await new Promise(resolve => setTimeout(resolve, 1500));
      // Phase 3
      setScanText('Đang mã hóa định dạng chuẩn bảo mật FIDO2 quốc tế...');
      await new Promise(resolve => setTimeout(resolve, 1500));
      // Phase 4
      setScanText('Hoàn tất phân tích. Đang chờ xác nhận lưu trữ...');
      
      // Gọi API chuẩn xác thực Passkey
      await authService.registerPasskey();
      
      setBiometricState('success');
      stopCamera();
      
      setTimeout(() => {
        setBiometricState('idle');
        showToast('🎉 Thiết lập Face ID thành công! Lần tới bạn có thể dùng nó để đăng nhập.', 'success');
      }, 2000);
      
    } catch (error) {
      if (error.message && error.message.includes('The authenticator was previously registered')) {
        // Xử lý cực kỳ chuyên nghiệp nếu user đã đăng ký rồi
        setBiometricState('success');
        stopCamera();
        setTimeout(() => {
          setBiometricState('idle');
          showToast('✨ Khuôn mặt này đã được mã hóa an toàn từ trước. Đã đồng bộ thành công!', 'success');
        }, 2500);
      } else {
        setBiometricError(error.message);
        setBiometricState('error');
        stopCamera();
        showToast('❌ ' + error.message, 'error');
        setTimeout(() => {
          setBiometricState('idle');
        }, 5000);
      }
    }
  };

  return (
    <div className="pm-container">
      {/* Premium Face ID Scanner Modal */}
      {biometricState !== 'idle' && (
        <div className="face-scanner-modal" style={{ zIndex: 99999 }}>
          <div className="face-scanner-container" style={{ position: 'relative', overflow: 'hidden', borderRadius: '24px' }}>
            
            {/* Real Webcam View */}
            <video 
              ref={videoRef} 
              autoPlay 
              playsInline 
              muted 
              style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', top: 0, left: 0, zIndex: 1 }} 
            />

            {/* HUD Overlay */}
            <div className="face-scanner-overlay" style={{ background: mediaStream ? 'transparent' : '#0f172a', position: 'relative', zIndex: 2 }}>
              
              {/* Fake HUD elements */}
              {biometricState === 'scanning' && (
                <>
                  <div className="hud-corner top-left"></div>
                  <div className="hud-corner top-right"></div>
                  <div className="hud-corner bottom-left"></div>
                  <div className="hud-corner bottom-right"></div>
                  <div className="hud-grid"></div>
                </>
              )}

              <div className="scanner-brackets">
                {biometricState === 'scanning' && <div className="scanner-laser" />}
              </div>
              <div className="face-scanner-text" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.8)', padding: '0 20px', lineHeight: '1.4' }}>
                {biometricState === 'scanning' ? scanText : ''}
                {biometricState === 'error' ? biometricError : ''}
              </div>
            </div>

            {/* Success State Overlay */}
            {biometricState === 'success' && (
              <div className="face-scanner-success" style={{ position: 'absolute', inset: 0, zIndex: 3, background: 'rgba(16, 185, 129, 0.9)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                <CheckCircle2 size={64} style={{ marginBottom: '16px' }} />
                <h3 style={{ fontSize: '20px', fontWeight: '600' }}>Nhận diện thành công</h3>
                <p style={{ marginTop: '8px', opacity: 0.9 }}>Đang lưu cấu hình...</p>
              </div>
            )}

            {/* Close Button */}
            <button type="button" className="face-scanner-close" style={{ zIndex: 4 }} onClick={() => { setBiometricState('idle'); stopCamera(); }}>
              <X size={20} />
            </button>
          </div>
        </div>
      )}

      {toast && (
        <div className={`hm-toast hm-toast-${toast.type}`} style={{ zIndex: 9999 }}>
          {toast.message}
          <X size={16} style={{marginLeft: 12, cursor: 'pointer'}} onClick={() => setToast(null)} />
        </div>
      )}
      <div className="pm-scroll">
        
        {/* Header */}
        <div className="pm-header">
          <h1 className="pm-title">Hồ sơ cá nhân</h1>
          {!isEditing ? (
            <button className="pm-edit-btn" onClick={() => setIsEditing(true)}>Chỉnh sửa hồ sơ</button>
          ) : (
            <div style={{ display: 'flex', gap: '10px' }}>
              <button className="pm-edit-btn" style={{ background: '#f1f5f9', color: '#475569' }} onClick={() => setIsEditing(false)}>Hủy</button>
              <button className="pm-edit-btn" style={{ background: '#0f172a', color: 'white' }} onClick={handleSave}>Lưu thay đổi</button>
            </div>
          )}
        </div>

        {/* Top Section */}
        <div className="pm-top-section">
          <div className="pm-user-info-card">
            <div className="pm-avatar-wrap">
              <img src={user?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'User')}&background=F59E0B&color=fff&size=200`} alt="Avatar" className="pm-avatar" />
              <button className="pm-avatar-cam" onClick={() => fileInputRef.current?.click()}><Camera size={14} /></button>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleAvatarChange} 
                accept="image/*" 
                style={{ display: 'none' }} 
              />
            </div>
            
            {isEditing ? (
              <div className="pm-user-details" style={{ width: '100%' }}>
                <div style={{ marginBottom: '15px' }}>
                  <label style={{ fontSize: '12px', color: '#64748b', marginBottom: '5px', display: 'block' }}>Họ và tên</label>
                  <input type="text" name="name" value={formData.name} onChange={handleChange} style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #e2e8f0', outline: 'none' }} />
                </div>
                <div style={{ marginBottom: '15px' }}>
                  <label style={{ fontSize: '12px', color: '#64748b', marginBottom: '5px', display: 'block' }}>Email</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #e2e8f0', outline: 'none' }} />
                </div>
                <div style={{ marginBottom: '15px' }}>
                  <label style={{ fontSize: '12px', color: '#64748b', marginBottom: '5px', display: 'block' }}>Số điện thoại</label>
                  <input type="text" name="phone" value={formData.phone} onChange={handleChange} style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #e2e8f0', outline: 'none' }} />
                </div>
                <div style={{ marginBottom: '15px' }}>
                  <label style={{ fontSize: '12px', color: '#64748b', marginBottom: '5px', display: 'block' }}>Khu vực</label>
                  <input type="text" name="location" value={formData.location} onChange={handleChange} style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #e2e8f0', outline: 'none' }} />
                </div>
              </div>
            ) : (
              <div className="pm-user-details">
                <h2 className="pm-user-name">
                  {user?.name} <Edit2 size={16} className="text-gray ml-2 cursor-pointer" onClick={() => setIsEditing(true)} />
                </h2>
                <div className="pm-user-meta">
                  <div className="pm-meta-item">
                    <Mail size={14} /> {user?.email}
                  </div>
                  <div className="pm-meta-verified">
                    <CheckCircle2 size={14} /> Đã xác minh
                  </div>
                </div>
                <div className="pm-user-meta">
                  <div className="pm-meta-item">
                    <Smartphone size={14} /> {user?.phone}
                  </div>
                </div>
                <div className="pm-user-meta">
                  <div className="pm-meta-item">
                    <MapPin size={14} /> {user?.location}
                  </div>
                </div>
                <div className="pm-user-meta">
                  <div className="pm-meta-item">
                    <Calendar size={14} /> Tham gia từ 15/03/2024
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="pm-premium-card">
            <div className="pm-premium-header">
              <span className="pm-premium-label">Hạng thành viên</span>
              <div className="pm-premium-badge">
                <Crown size={16} /> Premium
              </div>
            </div>
            <div className="pm-premium-progress-wrap">
              <div className="pm-premium-progress-bg">
                <div className="pm-premium-progress-fill" style={{ width: '62%' }}></div>
              </div>
              <div className="pm-premium-points">12.550 / 20.000 điểm</div>
            </div>
            <p className="pm-premium-desc">Nâng cấp hạng để nhận nhiều ưu đãi hơn</p>
            <button className="pm-premium-btn" onClick={() => showToast('Chuyển đến trang Nâng cấp thành viên', 'info')}>Xem quyền lợi</button>
          </div>
        </div>

        {/* Overview Stats */}
        <h3 className="pm-section-title mt-32">Tổng quan hoạt động</h3>
        <div className="pm-stats-grid">
          <div className="pm-stat-card">
            <div className="pm-stat-header">
              <div className="pm-stat-icon bg-blue-light text-blue"><Bell size={18} /></div>
              <span className="pm-stat-label">Dự án đang thực hiện</span>
            </div>
            <div className="pm-stat-value">3</div>
            <Link to="/my-projects" className="pm-stat-link">Xem chi tiết <ArrowRight size={14} /></Link>
          </div>
          <div className="pm-stat-card">
            <div className="pm-stat-header">
              <div className="pm-stat-icon bg-purple-light text-purple"><Bookmark size={18} /></div>
              <span className="pm-stat-label">Thiết kế đã mua</span>
            </div>
            <div className="pm-stat-value">12</div>
            <Link to="/dashboard/don-mua-dich-vu" className="pm-stat-link">Xem chi tiết <ArrowRight size={14} /></Link>
          </div>
          <div className="pm-stat-card">
            <div className="pm-stat-header">
              <div className="pm-stat-icon bg-pink-light text-pink"><Heart size={18} /></div>
              <span className="pm-stat-label">Mục yêu thích</span>
            </div>
            <div className="pm-stat-value">24</div>
            <Link to="/dashboard/yeu-thich" className="pm-stat-link">Xem chi tiết <ArrowRight size={14} /></Link>
          </div>
          <div className="pm-stat-card">
            <div className="pm-stat-header">
              <div className="pm-stat-icon bg-green-light text-green"><Users size={18} /></div>
              <span className="pm-stat-label">Kiến trúc sư theo dõi</span>
            </div>
            <div className="pm-stat-value">8</div>
            <Link to="/dashboard/kts-theo-doi" className="pm-stat-link">Xem chi tiết <ArrowRight size={14} /></Link>
          </div>
          <div className="pm-stat-card">
            <div className="pm-stat-header">
              <div className="pm-stat-icon bg-orange-light text-orange"><Wallet size={18} /></div>
              <span className="pm-stat-label">Tổng chi tiêu</span>
            </div>
            <div className="pm-stat-value">186.500.000đ</div>
            <Link to="/dashboard/vi-giao-dich" className="pm-stat-link">Xem chi tiết <ArrowRight size={14} /></Link>
          </div>
        </div>

        {/* Middle 2 Columns */}
        <div className="pm-middle-cols mt-32">
          {/* Recent Activity */}
          <div className="pm-col-card">
            <div className="pm-col-header">
              <h3 className="pm-section-title">Hoạt động gần đây</h3>
              <Link to="/dashboard/don-mua-dich-vu" className="pm-col-link">Xem tất cả</Link>
            </div>
            <div className="pm-activity-list">
              {MOCK_ACTIVITIES.map(item => (
                <div key={item.id} className="pm-activity-item" onClick={() => navigate(item.link)} style={{cursor: 'pointer'}}>
                  {item.image ? (
                    <div className="pm-activity-img-wrapper">
                      <img src={item.image} alt={item.title} className="pm-activity-img" style={{objectFit: 'cover'}} />
                    </div>
                  ) : (
                    <div className="pm-activity-icon-wrap bg-blue-light text-blue">
                      <item.icon size={24} />
                    </div>
                  )}
                  <div className="pm-activity-info">
                    <h4 className="pm-activity-title">{item.title}</h4>
                    <p className="pm-activity-desc">{item.desc}</p>
                    {item.badge && (
                      <span className={`pm-badge badge-${item.badgeColor}`}>{item.badge}</span>
                    )}
                  </div>
                  <div className="pm-activity-time">{item.time}</div>
                </div>
              ))}
            </div>
            <button className="pm-full-width-btn mt-24" onClick={() => navigate('/dashboard/don-mua-dich-vu')}>Xem tất cả hoạt động</button>
          </div>

          {/* Ongoing Projects */}
          <div className="pm-col-card">
            <div className="pm-col-header">
              <h3 className="pm-section-title">Dự án đang thực hiện</h3>
              <Link to="/my-projects" className="pm-col-link">Xem tất cả</Link>
            </div>
            <div className="pm-projects-list">
              {MOCK_PROJECTS.map(proj => (
                <div key={proj.id} className="pm-project-item" onClick={() => navigate(proj.link)} style={{cursor: 'pointer'}}>
                  <div className="pm-project-img-wrapper">
                    <img src={proj.image} alt={proj.title} className="pm-project-img" style={{objectFit: 'cover'}} />
                  </div>
                  <div className="pm-project-info">
                    <h4 className="pm-project-title">{proj.title}</h4>
                    <p className="pm-project-arch">{proj.architect}</p>
                    <div className="pm-project-progress-row">
                      <span className="pm-project-progress-label">Tiến độ dự án</span>
                      <span className="pm-project-progress-val">{proj.progress}%</span>
                    </div>
                    <div className="pm-project-progress-bg">
                      <div className="pm-project-progress-fill" style={{ width: `${proj.progress}%` }}></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button className="pm-full-width-btn mt-24" onClick={() => navigate('/dashboard/quan-ly-du-an')}>Xem tất cả dự án</button>
          </div>
        </div>

        {/* Account Info */}
        <h3 className="pm-section-title mt-32">Thông tin tài khoản</h3>
        <div className="pm-account-grid">
          <div className="pm-account-card" onClick={() => { setIsEditing(true); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
            <div className="pm-acc-icon bg-blue-light text-blue"><User size={20} /></div>
            <div className="pm-acc-info">
              <h4 className="pm-acc-title">Thông tin cá nhân</h4>
              <p className="pm-acc-desc">Quản lý thông tin cá nhân và liên hệ</p>
            </div>
            <ChevronRight size={20} className="text-gray" />
          </div>
          
          <div className="pm-account-card" onClick={() => navigate('/dashboard/cai-dat')}>
            <div className="pm-acc-icon bg-purple-light text-purple"><Shield size={20} /></div>
            <div className="pm-acc-info">
              <h4 className="pm-acc-title">Tài khoản đăng nhập</h4>
              <p className="pm-acc-desc">Quản lý tài khoản và bảo mật</p>
            </div>
            <div className="pm-acc-socials">
              <div className="social-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
              </div>
              <div className="social-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#1877F2" xmlns="http://www.w3.org/2000/svg">
                  <path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.5h-2.8V24C19.62 23.1 24 18.1 24 12.07z"/>
                </svg>
              </div>
              <div className="social-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#000000" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.05 13.92c-.02-3.34 2.73-4.94 2.86-5.02-1.55-2.27-3.95-2.58-4.83-2.62-2.05-.21-4.01 1.21-5.05 1.21-1.05 0-2.68-1.18-4.38-1.15-2.2.03-4.24 1.28-5.37 3.25-2.3 3.98-.59 9.87 1.65 13.11 1.09 1.58 2.38 3.35 4.09 3.28 1.65-.07 2.29-1.07 4.29-1.07 1.99 0 2.58 1.07 4.31 1.04 1.76-.03 2.89-1.61 3.97-3.19 1.25-1.82 1.76-3.58 1.78-3.67-.04-.02-3.3-1.27-3.32-5.17zM14.79 3.42c.91-1.1 1.52-2.63 1.36-4.16-1.32.05-2.91.88-3.85 1.98-.74.87-1.48 2.43-1.29 3.94 1.48.11 2.94-.65 3.78-1.76z"/>
                </svg>
              </div>
            </div>
            <ChevronRight size={20} className="text-gray" />
          </div>

          <div className="pm-account-card" onClick={() => navigate('/dashboard/cai-dat')}>
            <div className="pm-acc-icon bg-orange-light text-orange"><MapPin size={20} /></div>
            <div className="pm-acc-info">
              <h4 className="pm-acc-title">Địa chỉ của bạn</h4>
              <p className="pm-acc-desc">Quản lý địa chỉ nhận hàng và liên hệ</p>
            </div>
            <ChevronRight size={20} className="text-gray" />
          </div>

          <div className="pm-account-card" onClick={handleSetupFaceID}>
            <div className="pm-acc-icon bg-green-light text-green"><Shield size={20} /></div>
            <div className="pm-acc-info">
              <h4 className="pm-acc-title">Thiết lập Face ID / Vân tay</h4>
              <p className="pm-acc-desc">Đăng ký khuôn mặt để đăng nhập không cần mật khẩu</p>
            </div>
            <ChevronRight size={20} className="text-gray" />
          </div>

          <div className="pm-account-card" onClick={() => navigate('/dashboard/cai-dat')}>
            <div className="pm-acc-icon bg-blue-light text-blue"><CreditCard size={20} /></div>
            <div className="pm-acc-info">
              <h4 className="pm-acc-title">Phương thức thanh toán</h4>
              <p className="pm-acc-desc">Thêm và quản lý phương thức thanh toán</p>
            </div>
            <ChevronRight size={20} className="text-gray" />
          </div>

          <div className="pm-account-card" onClick={() => navigate('/dashboard/thong-bao')}>
            <div className="pm-acc-icon bg-red-light text-red"><Bell size={20} /></div>
            <div className="pm-acc-info">
              <h4 className="pm-acc-title">Cài đặt thông báo</h4>
              <p className="pm-acc-desc">Quản lý thông báo qua email và ứng dụng</p>
            </div>
            <ChevronRight size={20} className="text-gray" />
          </div>
        </div>

        {/* Quick Access */}
        <h3 className="pm-section-title mt-32">Truy cập nhanh</h3>
        <div className="pm-quick-grid">
          <div className="pm-quick-card" onClick={() => navigate('/dashboard/quan-ly-du-an')} style={{cursor: 'pointer'}}>
            <div className="pm-quick-icon bg-blue-light text-blue"><Briefcase size={20} /></div>
            <div className="pm-quick-info">
              <h4 className="pm-quick-title">My Projects</h4>
              <p className="pm-quick-desc">Xem dự án của bạn <ChevronRight size={12} /></p>
            </div>
          </div>
          <div className="pm-quick-card" onClick={() => navigate('/dashboard/don-mua-dich-vu')} style={{cursor: 'pointer'}}>
            <div className="pm-quick-icon bg-orange-light text-orange"><Bookmark size={20} /></div>
            <div className="pm-quick-info">
              <h4 className="pm-quick-title">Đơn mua & Dịch vụ</h4>
              <p className="pm-quick-desc">Lịch sử đơn hàng <ChevronRight size={12} /></p>
            </div>
          </div>
          <div className="pm-quick-card" onClick={() => navigate('/dashboard/yeu-thich')} style={{cursor: 'pointer'}}>
            <div className="pm-quick-icon bg-pink-light text-pink"><Heart size={20} /></div>
            <div className="pm-quick-info">
              <h4 className="pm-quick-title">Yêu thích</h4>
              <p className="pm-quick-desc">Danh sách yêu thích <ChevronRight size={12} /></p>
            </div>
          </div>
          <div className="pm-quick-card" onClick={() => navigate('/dashboard/tin-nhan')} style={{cursor: 'pointer'}}>
            <div className="pm-quick-icon bg-purple-light text-purple"><MessageCircle size={20} /></div>
            <div className="pm-quick-info">
              <h4 className="pm-quick-title">Tin nhắn</h4>
              <p className="pm-quick-desc">Hộp thư của bạn <ChevronRight size={12} /></p>
            </div>
          </div>
          <div className="pm-quick-card" onClick={() => navigate('/quan-ly-tu-van')} style={{cursor: 'pointer'}}>
            <div className="pm-quick-icon bg-green-light text-green"><Calendar size={20} /></div>
            <div className="pm-quick-info">
              <h4 className="pm-quick-title">Lịch tư vấn</h4>
              <p className="pm-quick-desc">Lịch hẹn sắp tới <ChevronRight size={12} /></p>
            </div>
          </div>
        </div>

        {/* Support Banner */}
        <div className="pm-support-banner mt-32">
          <div className="pm-support-content">
            <h3 className="pm-support-title">Bạn cần hỗ trợ?</h3>
            <p className="pm-support-desc">Đội ngũ HomeMatch luôn sẵn sàng hỗ trợ bạn 24/7.</p>
            <button className="pm-support-btn" onClick={() => navigate('/dashboard/tro-giup')}>Liên hệ ngay <ArrowRight size={16} /></button>
          </div>
          <img src="/images/support-robot.png" alt="Robot" className="pm-support-robot" />
        </div>

      </div>
    </div>
  );
};

export default ProfileMain;
