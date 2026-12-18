import React, { useState, useEffect, useRef } from 'react';
import { 
  X, Check, ChevronRight, ChevronLeft, Upload, Trash2, Star, 
  Eye, Compass, ShieldCheck, MapPin, DollarSign, Layers, CheckSquare, 
  Sparkles, AlertTriangle, Image as ImageIcon, Camera, User, Phone, 
  Mail, Briefcase, Award, Globe, Plus, Clock, ExternalLink
} from 'lucide-react';
import { architectService } from '../../../services/architectService';
import './AdminPropertyFormModal.css';

const ARCHITECT_STEPS = [
  { id: 1, label: 'Thông tin & Tài khoản' },
  { id: 2, label: 'Chức danh & Chuyên môn' },
  { id: 3, label: 'Chi phí & Dịch vụ' },
  { id: 4, label: 'Hình ảnh đại diện' },
  { id: 5, label: 'Tiểu sử & Mạng xã hội' },
  { id: 6, label: 'Xem trước & Xuất bản' },
];

const SPECIALTIES_OPTIONS = [
  'Biệt thự sinh thái',
  'Nhà phố hiện đại',
  'Nhà ống / Mặt tiền hẹp',
  'Penthouse & Duplex',
  'Căn hộ chung cư cao cấp',
  'Biệt thự nghỉ dưỡng / Resort',
  'Nhà vườn sinh thái',
  'Cải tạo & Sửa chữa (Renovation)',
  'Thiết kế nội thất trọn gói',
  'Tư vấn Phong thủy kiến trúc',
  'Kiến trúc xanh & Bền vững (Eco)'
];

const STYLES_OPTIONS = [
  { id: 'modern', label: 'Hiện đại (Modern)' },
  { id: 'minimalist', label: 'Tối giản (Minimalist)' },
  { id: 'japandi', label: 'Japandi (Nhật Bản)' },
  { id: 'neo-classic', label: 'Tân cổ điển (Neo-classical)' },
  { id: 'classic', label: 'Cổ điển Pháp (Classic)' },
  { id: 'indochine', label: 'Indochine (Đông Dương)' },
  { id: 'tropical', label: 'Nhiệt đới (Tropical)' },
  { id: 'mediterranean', label: 'Địa Trung Hải' },
  { id: 'scandinavian', label: 'Bắc Âu (Scandinavian)' },
  { id: 'luxury', label: 'Sang trọng (Luxury)' }
];

const CITIES_OPTIONS = [
  'TP. Hồ Chí Minh',
  'Hà Nội',
  'Đà Nẵng',
  'Bình Dương',
  'Đồng Nai',
  'Cần Thơ',
  'Hải Phòng',
  'Nha Trang (Khánh Hòa)',
  'Toàn quốc'
];

const AdminArchitectFormModal = ({ isOpen, onClose, architect = null, onSaveSuccess }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [isDirty, setIsDirty] = useState(false);
  const [errors, setErrors] = useState({});

  const avatarInputRef = useRef(null);
  const coverInputRef = useRef(null);

  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    city: 'TP. Hồ Chí Minh',
    district: 'Quận 2',
    address: '',
    status: 'Active', // Active, Pending, Locked
    approvalStatus: 'Approved', // Approved, Pending, Rejected
    title: 'Kiến trúc sư Trưởng - Chuyên gia Không gian mở',
    company: 'HomeMatch Studio',
    experienceYears: 8,
    projectsCount: 50,
    rating: 4.9,
    reviewCount: 120,
    availability: 'Available', // Available, Busy, Unavailable
    verified: true,
    specialties: ['Biệt thự sinh thái', 'Nhà phố hiện đại', 'Thiết kế nội thất trọn gói'],
    styles: ['modern', 'minimalist', 'japandi'],
    consultationPrice: 1000000,
    startingPrice: 150000000,
    languages: ['Tiếng Việt', 'English'],
    services: [
      { serviceId: 'srv-1', name: 'Thiết kế ý tưởng (Concept)', description: 'Tư vấn phác thảo định hướng không gian, mặt bằng công năng và phối cảnh 3D.', price: 250000, duration: '2 tuần' },
      { serviceId: 'srv-2', name: 'Hồ sơ thiết kế kỹ thuật thi công trọn gói', description: 'Triển khai toàn bộ bản vẽ kiến trúc, kết cấu, điện nước (MEP).', price: 450000, duration: '6 tuần' }
    ],
    avatar: '/avatars/arch1.png',
    coverImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80',
    bio: 'Kiến trúc sư giàu kinh nghiệm, chuyên sâu trong lĩnh vực thiết kế nhà ở sinh thái và biệt thự hiện đại, luôn hướng tới sự hài hòa giữa ánh sáng tự nhiên và công năng tiện nghi.',
    shortBio: '8 năm kinh nghiệm • Chuyên gia thiết kế nhà phố & biệt thự sinh thái.',
    socialLinks: {
      website: 'https://homematch.vn',
      facebook: 'https://facebook.com',
      instagram: 'https://instagram.com'
    }
  });

  // Prepopulate when editing or reset when adding
  useEffect(() => {
    if (!isOpen) return;

    if (architect) {
      setFormData({
        fullName: architect.Name || architect.FullName || '',
        email: architect.Email || '',
        phone: architect.Phone || '',
        password: '',
        city: architect.City || 'TP. Hồ Chí Minh',
        district: architect.District || '',
        address: architect.Address || '',
        status: architect.Status || 'Active',
        approvalStatus: architect.ApprovalStatus || 'Approved',
        title: architect.Title || 'Kiến trúc sư',
        company: architect.Company || '',
        experienceYears: architect.ExperienceYears || (architect.Experience ? parseInt(architect.Experience) : 5),
        projectsCount: architect.ProjectsCount !== undefined ? architect.ProjectsCount : (architect.Projects || 0),
        rating: architect.Rating || 5.0,
        reviewCount: architect.ReviewCount || architect.Reviews || 0,
        availability: architect.Availability || 'Available',
        verified: architect.Verified !== undefined ? !!architect.Verified : true,
        specialties: Array.isArray(architect.Specialties) ? architect.Specialties : (architect.Specialties ? [architect.Specialties] : ['Nhà phố hiện đại']),
        styles: Array.isArray(architect.Styles) ? architect.Styles : (architect.Styles ? [architect.Styles] : ['modern']),
        consultationPrice: architect.ConsultationPrice || 500000,
        startingPrice: architect.StartingPrice || 100000000,
        languages: Array.isArray(architect.Languages) ? architect.Languages : ['Tiếng Việt'],
        services: Array.isArray(architect.Services) ? architect.Services : [
          { serviceId: 'srv-1', name: 'Thiết kế ý tưởng (Concept)', description: 'Tư vấn phác thảo định hướng không gian và phối cảnh mặt tiền.', price: 250000, duration: '2 tuần' }
        ],
        avatar: architect.Avatar || architect.AvatarUrl || '/avatars/arch1.png',
        coverImage: architect.CoverImage || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80',
        bio: architect.Bio || 'Kiến trúc sư giàu kinh nghiệm, chuyên sâu trong lĩnh vực thiết kế nhà ở sinh thái và biệt thự hiện đại.',
        shortBio: architect.Title || 'Kiến trúc sư giàu kinh nghiệm',
        socialLinks: typeof architect.SocialLinks === 'object' && architect.SocialLinks ? architect.SocialLinks : { website: '', facebook: '', instagram: '' }
      });
      setCurrentStep(1);
      setIsDirty(false);
      setErrors({});
    } else {
      // Default template for new architect
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        password: '',
        city: 'TP. Hồ Chí Minh',
        district: 'Quận 2',
        address: '',
        status: 'Active',
        approvalStatus: 'Approved',
        title: 'Kiến trúc sư Trưởng - Chuyên gia Không gian mở',
        company: 'HomeMatch Studio',
        experienceYears: 8,
        projectsCount: 25,
        rating: 5.0,
        reviewCount: 10,
        availability: 'Available',
        verified: true,
        specialties: ['Biệt thự sinh thái', 'Nhà phố hiện đại', 'Thiết kế nội thất trọn gói'],
        styles: ['modern', 'minimalist', 'japandi'],
        consultationPrice: 1000000,
        startingPrice: 150000000,
        languages: ['Tiếng Việt', 'English'],
        services: [
          { serviceId: 'srv-1', name: 'Thiết kế ý tưởng (Concept)', description: 'Tư vấn phác thảo định hướng không gian, mặt bằng công năng và phối cảnh 3D.', price: 250000, duration: '2 tuần' },
          { serviceId: 'srv-2', name: 'Hồ sơ thiết kế kỹ thuật thi công trọn gói', description: 'Triển khai toàn bộ bản vẽ kiến trúc, kết cấu, điện nước (MEP).', price: 450000, duration: '6 tuần' }
        ],
        avatar: '/avatars/arch1.png',
        coverImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80',
        bio: 'Kiến trúc sư tài năng với hơn 8 năm kinh nghiệm thiết kế nhà phố, biệt thự hiện đại. Tận tâm và luôn thấu hiểu nhu cầu của từng gia đình.',
        shortBio: '8 năm kinh nghiệm • Chuyên gia thiết kế nhà phố & biệt thự sinh thái.',
        socialLinks: {
          website: 'https://homematch.vn',
          facebook: 'https://facebook.com',
          instagram: 'https://instagram.com'
        }
      });
      setCurrentStep(1);
      setIsDirty(false);
      setErrors({});
    }
  }, [architect, isOpen]);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setIsDirty(true);
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  const handleSocialChange = (network, val) => {
    setFormData(prev => ({
      ...prev,
      socialLinks: { ...prev.socialLinks, [network]: val }
    }));
    setIsDirty(true);
  };

  // Toggle Specialty
  const toggleSpecialty = (spec) => {
    setFormData(prev => {
      const exists = prev.specialties.includes(spec);
      const updated = exists 
        ? prev.specialties.filter(s => s !== spec) 
        : [...prev.specialties, spec];
      return { ...prev, specialties: updated };
    });
    setIsDirty(true);
  };

  // Toggle Style
  const toggleStyle = (styleId) => {
    setFormData(prev => {
      const exists = prev.styles.includes(styleId);
      const updated = exists 
        ? prev.styles.filter(s => s !== styleId) 
        : [...prev.styles, styleId];
      return { ...prev, styles: updated };
    });
    setIsDirty(true);
  };

  // Add / Remove Service
  const handleAddService = () => {
    const name = prompt('Nhập tên gói dịch vụ (VD: Tư vấn hoàn công, Giám sát tác giả):');
    if (name && name.trim()) {
      const newSrv = {
        serviceId: `srv-${Date.now()}`,
        name: name.trim(),
        description: 'Tư vấn và thực hiện theo yêu cầu.',
        price: 300000,
        duration: '2-4 tuần'
      };
      setFormData(prev => ({
        ...prev,
        services: [...prev.services, newSrv]
      }));
      setIsDirty(true);
    }
  };

  const handleRemoveService = (index) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.filter((_, i) => i !== index)
    }));
    setIsDirty(true);
  };

  const handleServiceChange = (index, field, val) => {
    setFormData(prev => {
      const updated = [...prev.services];
      updated[index][field] = val;
      return { ...prev, services: updated };
    });
    setIsDirty(true);
  };

  // Upload Handlers
  const handleAvatarUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingAvatar(true);
    try {
      const uploadedUrl = await architectService.uploadAvatar(file);
      if (uploadedUrl) {
        setFormData(prev => ({ ...prev, avatar: uploadedUrl }));
        setIsDirty(true);
      }
    } catch (err) {
      alert('Tải ảnh đại diện thất bại: ' + err.message);
    } finally {
      setUploadingAvatar(false);
      if (avatarInputRef.current) avatarInputRef.current.value = '';
    }
  };

  const handleCoverUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingCover(true);
    try {
      const uploadedUrl = await architectService.uploadAvatar(file);
      if (uploadedUrl) {
        setFormData(prev => ({ ...prev, coverImage: uploadedUrl }));
        setIsDirty(true);
      }
    } catch (err) {
      alert('Tải ảnh bìa thất bại: ' + err.message);
    } finally {
      setUploadingCover(false);
      if (coverInputRef.current) coverInputRef.current.value = '';
    }
  };

  // Step Validation
  const validateStep = (step) => {
    const errs = {};
    if (step === 1) {
      if (!formData.fullName || formData.fullName.trim().length < 3) {
        errs.fullName = 'Họ và tên kiến trúc sư phải từ 3 ký tự trở lên';
      }
      if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
        errs.email = 'Email không đúng định dạng';
      }
      if (!architect && (!formData.password || formData.password.length < 6)) {
        errs.password = 'Mật khẩu phải từ 6 ký tự trở lên (dùng để đăng nhập)';
      }
      if (!formData.city) errs.city = 'Vui lòng chọn Tỉnh/Thành phố';
    } else if (step === 2) {
      if (!formData.title || formData.title.trim().length < 3) {
        errs.title = 'Vui lòng nhập chức danh hoặc vai trò chuyên môn';
      }
      if (formData.specialties.length === 0) {
        errs.specialties = 'Vui lòng chọn ít nhất 1 chuyên môn thiết kế';
      }
    } else if (step === 4) {
      if (!formData.avatar) {
        errs.avatar = 'Vui lòng tải hoặc cung cấp URL ảnh đại diện';
      }
    } else if (step === 5) {
      if (!formData.bio || formData.bio.trim().length < 20) {
        errs.bio = 'Tiểu sử / giới thiệu chi tiết nên từ 20 ký tự trở lên';
      }
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 6));
    }
  };

  const handleBack = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  // Submit Handler
  const handleSubmit = async () => {
    for (let s = 1; s <= 5; s++) {
      if (!validateStep(s)) {
        setCurrentStep(s);
        return;
      }
    }

    setIsSubmitting(true);
    try {
      const payload = {
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        phone: formData.phone ? formData.phone.trim() : '',
        password: formData.password ? formData.password.trim() : undefined,
        status: formData.status,
        approvalStatus: formData.approvalStatus,
        title: formData.title.trim(),
        company: formData.company.trim(),
        city: formData.city,
        district: formData.district,
        address: formData.address,
        experienceYears: Number(formData.experienceYears) || 5,
        projectsCount: Number(formData.projectsCount) || 0,
        rating: Number(formData.rating) || 5.0,
        reviewCount: Number(formData.reviewCount) || 0,
        availability: formData.availability,
        verified: formData.verified,
        specialties: formData.specialties,
        styles: formData.styles,
        consultationPrice: Number(formData.consultationPrice) || 0,
        startingPrice: Number(formData.startingPrice) || 0,
        languages: formData.languages,
        services: formData.services,
        avatar: formData.avatar,
        coverImage: formData.coverImage,
        bio: formData.bio,
        socialLinks: formData.socialLinks
      };

      if (architect && (architect.ArchitectId || architect.UserId || architect.id)) {
        const id = architect.ArchitectId || architect.UserId || architect.id;
        await architectService.updateArchitect(id, payload);
        alert('Cập nhật hồ sơ Kiến trúc sư thành công!');
      } else {
        await architectService.addArchitect(payload);
        alert('Thêm mới Kiến trúc sư thành công!');
      }

      onSaveSuccess();
      onClose();
    } catch (err) {
      alert('Lưu Kiến trúc sư thất bại: ' + err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCloseConfirm = () => {
    if (isDirty) {
      if (window.confirm('Bạn có thay đổi chưa lưu. Bạn có chắc muốn đóng form?')) {
        onClose();
      }
    } else {
      onClose();
    }
  };

  const formatPriceVND = (num) => {
    if (!num) return '0 đ';
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(num);
  };

  if (!isOpen) return null;

  return (
    <div className="admin-large-modal-overlay">
      <div className="admin-large-modal-container">
        
        {/* Modal Header */}
        <div className="admin-large-modal-header">
          <div className="header-title-group">
            <h2>
              <User size={22} color="#3b82f6" />
              {architect ? 'Chỉnh Sửa Hồ Sơ Kiến Trúc Sư' : 'Thêm Mới Kiến Trúc Sư Chuyên Nghiệp'}
            </h2>
            <p>Hồ sơ đồng bộ trực tiếp với tài khoản người dùng, trang KTS công khai và các dự án thiết kế.</p>
          </div>
          <div className="header-actions">
            <button className="close-btn-round" onClick={handleCloseConfirm} title="Đóng">
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Stepper Navigation */}
        <div className="admin-stepper-bar">
          {ARCHITECT_STEPS.map((step) => {
            const isCompleted = currentStep > step.id;
            const isActive = currentStep === step.id;
            return (
              <button
                key={step.id}
                className={`stepper-item ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
                onClick={() => {
                  if (step.id < currentStep || validateStep(currentStep)) {
                    setCurrentStep(step.id);
                  }
                }}
              >
                <span className="stepper-badge">
                  {isCompleted ? <Check size={14} /> : step.id}
                </span>
                <span className="stepper-label">{step.label}</span>
              </button>
            );
          })}
        </div>

        {/* Modal Body */}
        <div className="admin-large-modal-body">
          
          {/* STEP 1: Personal Info & Account */}
          {currentStep === 1 && (
            <div className="form-step-content">
              <h3 className="section-title">
                <User size={18} /> 1. Thông tin cá nhân & Tài khoản đăng nhập
              </h3>

              <div className="form-grid-2">
                <div className="form-group">
                  <label className="form-label required">Họ và tên Kiến trúc sư</label>
                  <input 
                    type="text" 
                    className={`form-input ${errors.fullName ? 'is-invalid' : ''}`}
                    placeholder="VD: KTS. Trần Minh Đức"
                    value={formData.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                  />
                  {errors.fullName && <span className="field-error">{errors.fullName}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label required">Email tài khoản (Duy nhất)</label>
                  <input 
                    type="email" 
                    className={`form-input ${errors.email ? 'is-invalid' : ''}`}
                    placeholder="VD: duc.tran@homematch.vn"
                    value={formData.email}
                    disabled={!!architect}
                    onChange={(e) => handleChange('email', e.target.value)}
                  />
                  {errors.email && <span className="field-error">{errors.email}</span>}
                  {architect && <small style={{ color: '#64748b', fontSize: '11px' }}>Email tài khoản không thể thay đổi sau khi tạo.</small>}
                </div>
              </div>

              <div className="form-grid-3 mt-4">
                <div className="form-group">
                  <label className="form-label">Số điện thoại liên hệ</label>
                  <input 
                    type="tel" 
                    className="form-input"
                    placeholder="VD: 0981 234 567"
                    value={formData.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label required">{architect ? 'Mật khẩu mới (Nếu đổi)' : 'Mật khẩu đăng nhập'}</label>
                  <input 
                    type="password" 
                    className={`form-input ${errors.password ? 'is-invalid' : ''}`}
                    placeholder={architect ? 'Để trống nếu không đổi mật khẩu' : 'Tối thiểu 6 ký tự'}
                    value={formData.password}
                    onChange={(e) => handleChange('password', e.target.value)}
                  />
                  {errors.password && <span className="field-error">{errors.password}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label required">Tỉnh / Thành phố hoạt động</label>
                  <select 
                    className="form-select"
                    value={formData.city}
                    onChange={(e) => handleChange('city', e.target.value)}
                  >
                    {CITIES_OPTIONS.map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-grid-3 mt-4">
                <div className="form-group">
                  <label className="form-label">Quận / Huyện</label>
                  <input 
                    type="text" 
                    className="form-input"
                    placeholder="VD: Quận 2, Cầu Giấy..."
                    value={formData.district}
                    onChange={(e) => handleChange('district', e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Trạng thái tài khoản</label>
                  <select 
                    className="form-select"
                    value={formData.status}
                    onChange={(e) => handleChange('status', e.target.value)}
                  >
                    <option value="Active">Hoạt động (Active)</option>
                    <option value="Pending">Chờ duyệt (Pending)</option>
                    <option value="Locked">Đã khóa (Locked)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Trạng thái hồ sơ công khai</label>
                  <select 
                    className="form-select"
                    value={formData.approvalStatus}
                    onChange={(e) => handleChange('approvalStatus', e.target.value)}
                  >
                    <option value="Approved">Đã duyệt (Hiển thị ngoài website)</option>
                    <option value="Pending">Chờ duyệt</option>
                    <option value="Rejected">Bị từ chối</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Title & Professional Expertise */}
          {currentStep === 2 && (
            <div className="form-step-content">
              <h3 className="section-title">
                <Award size={18} /> 2. Chức danh, Công ty & Lĩnh vực chuyên môn
              </h3>

              <div className="form-grid-2">
                <div className="form-group">
                  <label className="form-label required">Chức danh / Vai trò chuyên môn</label>
                  <input 
                    type="text" 
                    className={`form-input ${errors.title ? 'is-invalid' : ''}`}
                    placeholder="VD: Giám đốc Sáng tạo - Chuyên gia Không gian mở"
                    value={formData.title}
                    onChange={(e) => handleChange('title', e.target.value)}
                  />
                  {errors.title && <span className="field-error">{errors.title}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label">Đơn vị / Công ty / Studio</label>
                  <input 
                    type="text" 
                    className="form-input"
                    placeholder="VD: Minh Duc Architecture & Associates"
                    value={formData.company}
                    onChange={(e) => handleChange('company', e.target.value)}
                  />
                </div>
              </div>

              <div className="form-grid-3 mt-4">
                <div className="form-group">
                  <label className="form-label">Số năm kinh nghiệm</label>
                  <input 
                    type="number" 
                    min="1" 
                    max="50"
                    className="form-input"
                    value={formData.experienceYears}
                    onChange={(e) => handleChange('experienceYears', e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Số dự án đã thực hiện</label>
                  <input 
                    type="number" 
                    min="0"
                    className="form-input"
                    value={formData.projectsCount}
                    onChange={(e) => handleChange('projectsCount', e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Trạng thái nhận lịch tư vấn</label>
                  <select 
                    className="form-select"
                    value={formData.availability}
                    onChange={(e) => handleChange('availability', e.target.value)}
                  >
                    <option value="Available">Sẵn sàng nhận tư vấn (Available)</option>
                    <option value="Busy">Đang bận nhiều dự án (Busy)</option>
                    <option value="Unavailable">Tạm ngưng nhận lịch (Unavailable)</option>
                  </select>
                </div>
              </div>

              {/* Specialties Selection */}
              <div className="form-group mt-5">
                <label className="form-label required">Chuyên môn & Loại công trình thế mạnh</label>
                {errors.specialties && <div className="field-error mb-2">{errors.specialties}</div>}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '6px' }}>
                  {SPECIALTIES_OPTIONS.map(spec => {
                    const isSelected = formData.specialties.includes(spec);
                    return (
                      <button
                        key={spec}
                        type="button"
                        onClick={() => toggleSpecialty(spec)}
                        style={{
                          padding: '6px 12px',
                          borderRadius: '8px',
                          fontSize: '13px',
                          cursor: 'pointer',
                          border: isSelected ? '1px solid #3b82f6' : '1px solid #cbd5e1',
                          background: isSelected ? '#eff6ff' : '#ffffff',
                          color: isSelected ? '#1d4ed8' : '#475569',
                          fontWeight: isSelected ? 600 : 400,
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px'
                        }}
                      >
                        {isSelected && <Check size={14} color="#3b82f6" />} {spec}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Styles Selection */}
              <div className="form-group mt-5">
                <label className="form-label">Phong cách thiết kế sở trường</label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '6px' }}>
                  {STYLES_OPTIONS.map(st => {
                    const isSelected = formData.styles.includes(st.id);
                    return (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => toggleStyle(st.id)}
                        style={{
                          padding: '6px 12px',
                          borderRadius: '8px',
                          fontSize: '13px',
                          cursor: 'pointer',
                          border: isSelected ? '1px solid #8b5cf6' : '1px solid #cbd5e1',
                          background: isSelected ? '#f5f3ff' : '#ffffff',
                          color: isSelected ? '#6d28d9' : '#475569',
                          fontWeight: isSelected ? 600 : 400,
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px'
                        }}
                      >
                        {isSelected && <Check size={14} color="#8b5cf6" />} {st.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Fees & Services */}
          {currentStep === 3 && (
            <div className="form-step-content">
              <h3 className="section-title">
                <DollarSign size={18} /> 3. Chi phí tư vấn & Gói dịch vụ cung cấp
              </h3>

              <div className="form-grid-2">
                <div className="form-group">
                  <label className="form-label">Phí tư vấn trực tiếp (VNĐ / buổi)</label>
                  <input 
                    type="number" 
                    className="form-input"
                    placeholder="VD: 1000000"
                    value={formData.consultationPrice}
                    onChange={(e) => handleChange('consultationPrice', e.target.value)}
                  />
                  <div style={{ fontSize: '12px', color: '#10b981', marginTop: '4px', fontWeight: 600 }}>
                    {formatPriceVND(formData.consultationPrice)}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Chi phí thiết kế khởi điểm (VNĐ)</label>
                  <input 
                    type="number" 
                    className="form-input"
                    placeholder="VD: 150000000"
                    value={formData.startingPrice}
                    onChange={(e) => handleChange('startingPrice', e.target.value)}
                  />
                  <div style={{ fontSize: '12px', color: '#6366f1', marginTop: '4px', fontWeight: 600 }}>
                    {formatPriceVND(formData.startingPrice)}
                  </div>
                </div>
              </div>

              {/* Services List */}
              <div className="form-group mt-5">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                  <label className="form-label font-bold" style={{ margin: 0 }}>
                    Các gói dịch vụ kiến trúc ({formData.services.length} gói)
                  </label>
                  <button type="button" className="btn-secondary" style={{ padding: '4px 10px', fontSize: '12px' }} onClick={handleAddService}>
                    + Thêm gói dịch vụ
                  </button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {formData.services.map((srv, idx) => (
                    <div key={srv.serviceId || idx} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 3fr auto', gap: '10px', alignItems: 'center', background: '#f8fafc', padding: '10px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                      <input 
                        type="text" 
                        className="form-input" 
                        placeholder="Tên gói dịch vụ"
                        value={srv.name}
                        onChange={(e) => handleServiceChange(idx, 'name', e.target.value)}
                      />
                      <input 
                        type="number" 
                        className="form-input" 
                        placeholder="Đơn giá (VNĐ/m²)"
                        value={srv.price}
                        onChange={(e) => handleServiceChange(idx, 'price', e.target.value)}
                      />
                      <input 
                        type="text" 
                        className="form-input" 
                        placeholder="Thời gian (VD: 2 tuần)"
                        value={srv.duration}
                        onChange={(e) => handleServiceChange(idx, 'duration', e.target.value)}
                      />
                      <input 
                        type="text" 
                        className="form-input" 
                        placeholder="Mô tả tóm tắt"
                        value={srv.description}
                        onChange={(e) => handleServiceChange(idx, 'description', e.target.value)}
                      />
                      <button 
                        type="button" 
                        style={{ border: 'none', background: 'transparent', color: '#ef4444', cursor: 'pointer', padding: '6px' }}
                        onClick={() => handleRemoveService(idx)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Images & Media */}
          {currentStep === 4 && (
            <div className="form-step-content">
              <h3 className="section-title">
                <Camera size={18} /> 4. Hình ảnh đại diện & Ảnh bìa hồ sơ
              </h3>

              <div className="form-grid-2">
                {/* Avatar Box */}
                <div style={{ background: '#f8fafc', padding: '18px', borderRadius: '12px', border: '1px solid #e2e8f0', textAlign: 'center' }}>
                  <label className="form-label font-bold mb-3 required">Ảnh chân dung đại diện (Avatar)</label>
                  
                  <div style={{ width: '120px', height: '120px', borderRadius: '50%', margin: '0 auto 14px auto', overflow: 'hidden', border: '3px solid #3b82f6', background: '#ffffff', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
                    <img 
                      src={formData.avatar || '/avatars/arch1.png'} 
                      alt="Avatar" 
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      onError={(e) => { e.target.src = '/avatars/arch1.png'; }}
                    />
                  </div>

                  <input 
                    type="file" 
                    ref={avatarInputRef} 
                    accept="image/*" 
                    style={{ display: 'none' }}
                    onChange={handleAvatarUpload}
                  />

                  <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                    <button 
                      type="button" 
                      className="btn-primary" 
                      style={{ padding: '6px 14px', fontSize: '12px' }}
                      onClick={() => avatarInputRef.current && avatarInputRef.current.click()}
                      disabled={uploadingAvatar}
                    >
                      <Upload size={14} /> {uploadingAvatar ? 'Đang tải...' : 'Tải ảnh từ máy'}
                    </button>
                  </div>

                  <div className="form-group mt-3" style={{ textAlign: 'left', marginBottom: 0 }}>
                    <label style={{ fontSize: '11px', color: '#64748b' }}>Hoặc nhập URL ảnh:</label>
                    <input 
                      type="text" 
                      className="form-input"
                      style={{ fontSize: '12px', padding: '6px 10px' }}
                      value={formData.avatar}
                      onChange={(e) => handleChange('avatar', e.target.value)}
                    />
                  </div>
                  {errors.avatar && <span className="field-error">{errors.avatar}</span>}
                </div>

                {/* Cover Image Box */}
                <div style={{ background: '#f8fafc', padding: '18px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                  <label className="form-label font-bold mb-3">Ảnh bìa hồ sơ (Cover Image)</label>
                  
                  <div style={{ height: '120px', borderRadius: '8px', overflow: 'hidden', border: '1px solid #cbd5e1', marginBottom: '14px', background: '#e2e8f0' }}>
                    <img 
                      src={formData.coverImage || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80'} 
                      alt="Cover" 
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80'; }}
                    />
                  </div>

                  <input 
                    type="file" 
                    ref={coverInputRef} 
                    accept="image/*" 
                    style={{ display: 'none' }}
                    onChange={handleCoverUpload}
                  />

                  <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                    <button 
                      type="button" 
                      className="btn-secondary" 
                      style={{ padding: '6px 14px', fontSize: '12px' }}
                      onClick={() => coverInputRef.current && coverInputRef.current.click()}
                      disabled={uploadingCover}
                    >
                      <Upload size={14} /> {uploadingCover ? 'Đang tải...' : 'Tải ảnh bìa'}
                    </button>
                  </div>

                  <div className="form-group mt-3" style={{ marginBottom: 0 }}>
                    <label style={{ fontSize: '11px', color: '#64748b' }}>Hoặc nhập URL ảnh bìa:</label>
                    <input 
                      type="text" 
                      className="form-input"
                      style={{ fontSize: '12px', padding: '6px 10px' }}
                      value={formData.coverImage}
                      onChange={(e) => handleChange('coverImage', e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Verified Badge */}
              <div style={{ background: '#ecfdf5', padding: '14px 18px', borderRadius: '10px', border: '1px solid #a7f3d0', marginTop: '16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <input 
                  type="checkbox" 
                  id="verifiedCheck"
                  checked={formData.verified}
                  onChange={(e) => handleChange('verified', e.target.checked)}
                  style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                />
                <label htmlFor="verifiedCheck" style={{ fontWeight: 600, color: '#065f46', cursor: 'pointer', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <ShieldCheck size={18} color="#10b981" /> Xác thực tích xanh chính chủ (HomeMatch Verified Architect)
                </label>
              </div>
            </div>
          )}

          {/* STEP 5: Bio, Description & Social */}
          {currentStep === 5 && (
            <div className="form-step-content">
              <h3 className="section-title">
                <Sparkles size={18} /> 5. Tiểu sử, Giới thiệu chuyên môn & Mạng xã hội
              </h3>

              <div className="form-group mb-4">
                <label className="form-label required">Tiểu sử chi tiết & Triết lý kiến trúc</label>
                <textarea 
                  rows={5}
                  className={`form-textarea ${errors.bio ? 'is-invalid' : ''}`}
                  placeholder="Mô tả quá trình học tập, kinh nghiệm công tác, quan điểm thiết kế, thế mạnh không gian..."
                  value={formData.bio}
                  onChange={(e) => handleChange('bio', e.target.value)}
                />
                {errors.bio && <span className="field-error">{errors.bio}</span>}
              </div>

              <div className="form-group mb-4">
                <label className="form-label">Giới thiệu ngắn gọn (Hiện trên danh sách)</label>
                <input 
                  type="text"
                  className="form-input"
                  placeholder="VD: 8 năm kinh nghiệm • Chuyên gia thiết kế nhà phố & biệt thự sinh thái."
                  value={formData.shortBio}
                  onChange={(e) => handleChange('shortBio', e.target.value)}
                />
              </div>

              <div className="form-grid-3">
                <div className="form-group">
                  <label className="form-label">Website cá nhân / Studio</label>
                  <input 
                    type="url" 
                    className="form-input"
                    placeholder="https://..."
                    value={formData.socialLinks.website || ''}
                    onChange={(e) => handleSocialChange('website', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Facebook Profile / Page</label>
                  <input 
                    type="url" 
                    className="form-input"
                    placeholder="https://facebook.com/..."
                    value={formData.socialLinks.facebook || ''}
                    onChange={(e) => handleSocialChange('facebook', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Instagram Portfolio</label>
                  <input 
                    type="url" 
                    className="form-input"
                    placeholder="https://instagram.com/..."
                    value={formData.socialLinks.instagram || ''}
                    onChange={(e) => handleSocialChange('instagram', e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 6: Interactive Preview & Publish */}
          {currentStep === 6 && (
            <div className="form-step-content">
              <h3 className="section-title">
                <Eye size={18} /> 6. Xem trước thẻ hồ sơ Kiến trúc sư & Xuất bản
              </h3>

              <div style={{ display: 'grid', gridTemplateColumns: '360px 1fr', gap: '24px', alignItems: 'start' }}>
                
                {/* Live Card Preview (Exact Public Website Architect Card) */}
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: '#64748b', marginBottom: '8px' }}>
                    HIỂN THỊ TRÊN GIAO DIỆN NGƯỜI DÙNG:
                  </div>

                  <div style={{
                    borderRadius: '16px',
                    border: '1px solid #e2e8f0',
                    overflow: 'hidden',
                    background: '#ffffff',
                    boxShadow: '0 10px 25px -5px rgba(0,0,0,0.08)'
                  }}>
                    {/* Cover Header */}
                    <div style={{ height: '90px', position: 'relative', background: '#e2e8f0' }}>
                      <img 
                        src={formData.coverImage || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80'} 
                        alt="Cover" 
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                      <span style={{ 
                        position: 'absolute', 
                        top: '8px', 
                        right: '8px', 
                        background: formData.availability === 'Available' ? '#10b981' : '#f59e0b', 
                        color: '#ffffff', 
                        fontSize: '11px', 
                        fontWeight: 700, 
                        padding: '2px 8px', 
                        borderRadius: '12px' 
                      }}>
                        {formData.availability === 'Available' ? '● Nhận tư vấn' : '● Đang bận'}
                      </span>
                    </div>

                    {/* Avatar & Content */}
                    <div style={{ padding: '0 16px 16px 16px', position: 'relative' }}>
                      <div style={{ 
                        width: '70px', 
                        height: '70px', 
                        borderRadius: '50%', 
                        border: '3px solid #ffffff', 
                        overflow: 'hidden', 
                        marginTop: '-35px',
                        background: '#ffffff',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
                      }}>
                        <img 
                          src={formData.avatar || '/avatars/arch1.png'} 
                          alt="Avatar" 
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      </div>

                      <div style={{ marginTop: '8px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <h4 style={{ margin: 0, fontSize: '16px', fontWeight: 700, color: '#0f172a' }}>
                            {formData.fullName || 'Họ và tên KTS'}
                          </h4>
                          {formData.verified && <ShieldCheck size={16} color="#10b981" title="Đã xác minh" />}
                        </div>
                        <p style={{ margin: '2px 0 8px 0', fontSize: '12px', color: '#3b82f6', fontWeight: 500 }}>
                          {formData.title || 'Chức danh chuyên môn'}
                        </p>
                        <p style={{ margin: '0 0 10px 0', fontSize: '12px', color: '#64748b', display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <MapPin size={13} /> {formData.district ? `${formData.district}, ` : ''}{formData.city}
                        </p>

                        <div style={{ display: 'flex', justifyContent: 'space-between', background: '#f8fafc', padding: '8px 12px', borderRadius: '8px', marginBottom: '12px', fontSize: '12px' }}>
                          <div>
                            <div style={{ color: '#64748b' }}>Đánh giá:</div>
                            <div style={{ fontWeight: 700, color: '#f59e0b' }}>★ {formData.rating || 5.0}</div>
                          </div>
                          <div>
                            <div style={{ color: '#64748b' }}>Kinh nghiệm:</div>
                            <div style={{ fontWeight: 700, color: '#0f172a' }}>{formData.experienceYears} năm</div>
                          </div>
                          <div>
                            <div style={{ color: '#64748b' }}>Dự án:</div>
                            <div style={{ fontWeight: 700, color: '#0f172a' }}>{formData.projectsCount}</div>
                          </div>
                        </div>

                        <div style={{ display: 'flex', gap: '6px' }}>
                          <button type="button" className="btn-primary" style={{ flex: 1, padding: '8px', fontSize: '12px', borderRadius: '8px' }}>
                            Xem hồ sơ
                          </button>
                          <button type="button" className="btn-secondary" style={{ flex: 1, padding: '8px', fontSize: '12px', borderRadius: '8px' }}>
                            Đặt lịch tư vấn
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Specs Review Table */}
                <div style={{ background: '#f8fafc', padding: '18px', borderRadius: '14px', border: '1px solid #e2e8f0' }}>
                  <h4 style={{ margin: '0 0 14px 0', fontSize: '15px', color: '#0f172a' }}>
                    Tóm tắt thông tin hồ sơ lưu vào cơ sở dữ liệu:
                  </h4>
                  <table style={{ width: '100%', fontSize: '13px', borderCollapse: 'collapse' }}>
                    <tbody>
                      <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
                        <td style={{ padding: '8px 0', color: '#64748b', width: '35%' }}>Họ và tên:</td>
                        <td style={{ padding: '8px 0', fontWeight: 600 }}>{formData.fullName}</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
                        <td style={{ padding: '8px 0', color: '#64748b' }}>Email tài khoản:</td>
                        <td style={{ padding: '8px 0', fontWeight: 600 }}>{formData.email}</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
                        <td style={{ padding: '8px 0', color: '#64748b' }}>Số điện thoại:</td>
                        <td style={{ padding: '8px 0', fontWeight: 600 }}>{formData.phone || 'Chưa cung cấp'}</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
                        <td style={{ padding: '8px 0', color: '#64748b' }}>Khu vực:</td>
                        <td style={{ padding: '8px 0', fontWeight: 600 }}>{formData.city}</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
                        <td style={{ padding: '8px 0', color: '#64748b' }}>Phí tư vấn:</td>
                        <td style={{ padding: '8px 0', fontWeight: 600, color: '#10b981' }}>{formatPriceVND(formData.consultationPrice)} / buổi</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
                        <td style={{ padding: '8px 0', color: '#64748b' }}>Chuyên môn:</td>
                        <td style={{ padding: '8px 0', fontWeight: 600 }}>{formData.specialties.join(', ')}</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
                        <td style={{ padding: '8px 0', color: '#64748b' }}>Gói dịch vụ:</td>
                        <td style={{ padding: '8px 0', fontWeight: 600 }}>{formData.services.length} gói dịch vụ</td>
                      </tr>
                      <tr>
                        <td style={{ padding: '8px 0', color: '#64748b' }}>Trạng thái:</td>
                        <td style={{ padding: '8px 0', fontWeight: 600 }}>
                          <span style={{ padding: '2px 8px', borderRadius: '4px', background: '#dcfce7', color: '#15803d', fontSize: '12px' }}>
                            {formData.status === 'Active' ? 'Hoạt động' : formData.status}
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

              </div>
            </div>
          )}

        </div>

        {/* Modal Footer Controls */}
        <div className="admin-large-modal-footer" style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          padding: '16px 28px', 
          background: '#f8fafc', 
          borderTop: '1px solid #e2e8f0' 
        }}>
          <div>
            {currentStep > 1 && (
              <button 
                type="button" 
                className="btn-secondary" 
                onClick={handleBack}
                style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '9px 18px' }}
              >
                <ChevronLeft size={16} /> Quay lại
              </button>
            )}
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button 
              type="button" 
              className="btn-secondary" 
              onClick={handleCloseConfirm}
              style={{ padding: '9px 18px' }}
            >
              Hủy
            </button>

            {currentStep < 6 ? (
              <button 
                type="button" 
                className="btn-primary" 
                onClick={handleNext}
                style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '9px 22px' }}
              >
                Tiếp tục <ChevronRight size={16} />
              </button>
            ) : (
              <button 
                type="button" 
                className="btn-primary" 
                onClick={handleSubmit}
                disabled={isSubmitting}
                style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '9px 24px', background: '#2563eb', borderColor: '#2563eb' }}
              >
                <Check size={18} /> {isSubmitting ? 'Đang lưu hồ sơ...' : (architect ? 'Lưu cập nhật Kiến trúc sư' : 'Tạo mới Kiến trúc sư')}
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminArchitectFormModal;
