import React, { useState, useEffect, useRef } from 'react';
import { Home, Building, Building2, MapPin, Minus, Plus, Check, Upload, ArrowRight, ChevronDown, Car, CarFront, Ban, X, FileText } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../../../../context/AppContext';
import { useConsultations } from '../../../../context/ConsultationsContext';
import './ProjectInfo.css';

const Counter = ({ label, value, onChange, required }) => {
  return (
    <div>
      <label className="dc-label">{label} {required && <span className="dc-req">*</span>}</label>
      <div className="dc-counter">
        <button className="dc-counter-btn" onClick={() => onChange(Math.max(1, value - 1))} type="button"><Minus size={16} /></button>
        <span className="dc-counter-val">{value}</span>
        <button className="dc-counter-btn" onClick={() => onChange(value + 1)} type="button"><Plus size={16} /></button>
      </div>
    </div>
  );
};

const ProjectInfo = ({ contextData }) => {
  const navigate = useNavigate();
  const { addNotification } = useAppContext();
  const { addConsultation } = useConsultations();
  
  // States
  const [activeType, setActiveType] = useState('house');
  const [isAgreed, setIsAgreed] = useState(true);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState({
    currentStatus: [],
    blueprint: [],
    reference: []
  });

  const [formData, setFormData] = useState({
    consultationType: 'general',
    message: '',
    budget: '3 - 5 tỷ',
    timeline: 'Quý 4/2025',
    fullName: 'Nguyễn Văn An',
    phone: '0987654321',
    email: 'nguyenvanan@gmail.com',
    location: '',
    floors: 3,
    bedrooms: 3,
    bathrooms: 4
  });

  // Refs for auto-focusing errors
  const nameRef = useRef(null);
  const phoneRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);

  useEffect(() => {
    if (contextData?.type) {
      setFormData(prev => ({ ...prev, consultationType: contextData.type }));
    }
  }, [contextData]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Họ và tên là bắt buộc';
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Số điện thoại là bắt buộc';
    } else if (!/^[0-9]{10,11}$/.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'Số điện thoại không hợp lệ';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email là bắt buộc';
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = 'Email không hợp lệ';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Vui lòng nhập nhu cầu tư vấn';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      // Focus first error
      if (newErrors.fullName && nameRef.current) nameRef.current.focus();
      else if (newErrors.phone && phoneRef.current) phoneRef.current.focus();
      else if (newErrors.email && emailRef.current) emailRef.current.focus();
      else if (newErrors.message && messageRef.current) messageRef.current.focus();
      return false;
    }
    return true;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    if (!isAgreed) return;

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));

      const newConsultation = {
        type: formData.consultationType,
        architectId: contextData?.architect?.id || null,
        architectName: contextData?.architect?.name || 'Chưa chỉ định',
        consultantName: contextData?.architect?.name || 'Chuyên gia HomeMatch',
        consultantAvatar: contextData?.architect?.avatar || '',
        typeLabel: 'Tư vấn ' + (formData.consultationType === 'design' ? 'thiết kế' : 'chung'),
        startAt: new Date(Date.now() + 86400000).toISOString(), // Tomorrow
        endAt: new Date(Date.now() + 90000000).toISOString(),
        propertyId: contextData?.property?.id || null,
        landId: contextData?.land?.id || null,
        designId: contextData?.design?.id || null,
        requester: {
          fullName: formData.fullName,
          phone: formData.phone,
          email: formData.email
        },
        message: formData.message,
        budget: formData.budget,
        timeline: formData.timeline,
        status: 'pending'
      };
      
      const created = addConsultation(newConsultation);

      addNotification({
        type: 'architect',
        title: 'Đặt lịch tư vấn thành công',
        message: `Yêu cầu tư vấn của bạn đã được gửi tới ${created.consultantName}. Chuyên gia sẽ sớm liên hệ xác nhận.`,
        badge: 'Chờ xác nhận',
        badgeType: 'orange',
        link: '/quan-ly-tu-van'
      });
      
      // Navigate to success state (or dashboard)
      navigate('/quan-ly-tu-van', { state: { newRequestId: created.id } });
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const isDesignOrBuild = ['design', 'customize-design', 'construction', 'architect', 'general'].includes(formData.consultationType);
  const isBuyPropertyOrLand = ['property', 'buy-land'].includes(formData.consultationType);

  return (
    <>
      {/* ========== LOẠI TƯ VẤN ========== */}
      <div className="dc-block" style={{ padding: '24px' }}>
        <h3 className="dc-block-title">Loại dịch vụ tư vấn</h3>
        <div>
          <select 
            className="dc-select" 
            value={formData.consultationType}
            onChange={(e) => handleInputChange('consultationType', e.target.value)}
          >
            <option value="property">Tư vấn mua nhà / Bất động sản</option>
            <option value="buy-land">Tư vấn mua đất</option>
            <option value="design">Tư vấn thiết kế</option>
            <option value="customize-design">Tư vấn tùy chỉnh thiết kế</option>
            <option value="construction">Tư vấn xây dựng</option>
            <option value="estimate">Tư vấn dự toán</option>
            <option value="architect">Tư vấn với kiến trúc sư</option>
            <option value="general">Tư vấn khác</option>
          </select>
        </div>
      </div>

      {/* ========== NHU CẦU TƯ VẤN ========== */}
      <div className="dc-block">
        <h3 className="dc-block-title">Nhu cầu tư vấn <span className="dc-req">*</span></h3>
        <div>
          <textarea 
            ref={messageRef}
            className={`dc-textarea ${errors.message ? 'error' : ''}`} 
            placeholder="Bạn muốn được tư vấn về vấn đề gì? (mục tiêu, tình trạng, yêu cầu...)" 
            rows={4}
            value={formData.message}
            onChange={(e) => handleInputChange('message', e.target.value)}
          />
          {errors.message && <span className="dc-error-msg" style={{ color: '#ef4444', fontSize: '13px', marginTop: '4px', display: 'block' }}>{errors.message}</span>}
        </div>
      </div>

      {/* ========== THÔNG TIN DỰ ÁN (Chỉ hiện khi liên quan thiết kế/xây dựng) ========== */}
      {isDesignOrBuild && (
        <div className="dc-block">
          <h3 className="dc-block-title">Thông tin dự án</h3>

          {/* ROW 1 */}
          <div className="dc-grid">
            <div>
              <label className="dc-label">Loại công trình</label>
              <div className="dc-type-cards">
                <div className={`dc-type-card ${activeType === 'house' ? 'active' : ''}`} onClick={() => setActiveType('house')}>
                  <Home size={22} />
                  <span>Nhà phố</span>
                </div>
                <div className={`dc-type-card ${activeType === 'villa' ? 'active' : ''}`} onClick={() => setActiveType('villa')}>
                  <Building size={22} />
                  <span>Biệt thự</span>
                </div>
                <div className={`dc-type-card ${activeType === 'apartment' ? 'active' : ''}`} onClick={() => setActiveType('apartment')}>
                  <Building2 size={22} />
                  <span>Căn hộ</span>
                </div>
              </div>
            </div>
            <div>
              <label className="dc-label">Hình thức xây dựng</label>
              <select className="dc-select">
                <option>Xây mới</option>
                <option>Cải tạo</option>
                <option>Sửa chữa</option>
              </select>
            </div>
          </div>

          {/* ROW 2 */}
          <div className="dc-grid">
            <div>
              <label className="dc-label">Kích thước đất</label>
              <div className="dc-size-inputs">
                <div className="dc-input-wrapper">
                  <input type="number" className="dc-input" defaultValue="5" />
                </div>
                <span className="dc-size-x">x</span>
                <div className="dc-input-wrapper">
                  <input className="dc-input" defaultValue="20" style={{ paddingRight: 40 }} />
                  <div className="dc-size-suffix">
                    <span>m</span>
                    <ChevronDown size={14} />
                  </div>
                </div>
              </div>
            </div>
            <div>
              <label className="dc-label">Vị trí xây dựng</label>
              <div className="dc-input-icon">
                <input 
                  className="dc-input" 
                  placeholder="TP. HCM..." 
                  value={formData.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                />
                <MapPin size={16} className="dc-input-icon-r" />
              </div>
            </div>
          </div>

          {/* ROW 3 */}
          <div className="dc-grid-3">
            <Counter label="Số tầng" value={formData.floors} onChange={(v) => handleInputChange('floors', v)} />
            <Counter label="Phòng ngủ" value={formData.bedrooms} onChange={(v) => handleInputChange('bedrooms', v)} />
            <Counter label="Phòng tắm" value={formData.bathrooms} onChange={(v) => handleInputChange('bathrooms', v)} />
          </div>

          {/* ROW 4 */}
          <div style={{ marginTop: 24 }}>
            <label className="dc-label">Chỗ để xe</label>
            <div className="dc-checkbox-row">
              <label className="dc-checkbox active">
                <Car size={16} /> Có gara
              </label>
              <label className="dc-checkbox">
                <CarFront size={16} /> Sân để xe
              </label>
              <label className="dc-checkbox">
                <Ban size={16} /> Không có
              </label>
            </div>
          </div>
        </div>
      )}

      {/* ========== NGÂN SÁCH & THỜI GIAN ========== */}
      <div className="dc-block">
        <h3 className="dc-block-title">Ngân sách & thời gian</h3>
        <div className="dc-row">
          <div className="dc-col">
            <label className="dc-label">Ngân sách dự kiến</label>
            <select 
              className="dc-select"
              value={formData.budget}
              onChange={(e) => handleInputChange('budget', e.target.value)}
            >
              <option>Dưới 2 tỷ</option>
              <option>2 - 3 tỷ</option>
              <option>3 - 5 tỷ</option>
              <option>5 - 10 tỷ</option>
              <option>Trên 10 tỷ</option>
            </select>
          </div>
          <div className="dc-col">
            <label className="dc-label">Thời gian mong muốn</label>
            <select 
              className="dc-select"
              value={formData.timeline}
              onChange={(e) => handleInputChange('timeline', e.target.value)}
            >
              <option>Càng sớm càng tốt</option>
              <option>Trong vòng 1 tháng</option>
              <option>Trong vòng 3 tháng</option>
              <option>Quý 4/2025</option>
              <option>Quý 1/2026</option>
            </select>
          </div>
        </div>
      </div>

      {/* ========== THÔNG TIN LIÊN HỆ ========== */}
      <div className="dc-block">
        <h3 className="dc-block-title">Thông tin liên hệ</h3>
        <div className="dc-row" style={{ gridTemplateColumns: '1fr 1fr 1fr', display: 'grid', gap: 16 }}>
          <div>
            <label className="dc-label">Họ và tên <span className="dc-req">*</span></label>
            <input 
              ref={nameRef}
              className={`dc-input ${errors.fullName ? 'error' : ''}`} 
              placeholder="Nhập họ và tên"
              value={formData.fullName}
              onChange={(e) => handleInputChange('fullName', e.target.value)}
            />
            {errors.fullName && <span className="dc-error-msg" style={{ color: '#ef4444', fontSize: '13px', marginTop: '4px', display: 'block' }}>{errors.fullName}</span>}
          </div>
          <div>
            <label className="dc-label">Số điện thoại <span className="dc-req">*</span></label>
            <input 
              ref={phoneRef}
              className={`dc-input ${errors.phone ? 'error' : ''}`} 
              placeholder="Nhập số điện thoại"
              value={formData.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
            />
            {errors.phone && <span className="dc-error-msg" style={{ color: '#ef4444', fontSize: '13px', marginTop: '4px', display: 'block' }}>{errors.phone}</span>}
          </div>
          <div>
            <label className="dc-label">Email <span className="dc-req">*</span></label>
            <input 
              ref={emailRef}
              className={`dc-input ${errors.email ? 'error' : ''}`} 
              placeholder="Nhập email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
            />
            {errors.email && <span className="dc-error-msg" style={{ color: '#ef4444', fontSize: '13px', marginTop: '4px', display: 'block' }}>{errors.email}</span>}
          </div>
        </div>
        <div className="dc-agree" style={{ marginTop: 20 }}>
          <div 
            className={`dc-agree-check ${isAgreed ? 'active' : ''}`}
            onClick={() => setIsAgreed(!isAgreed)}
            style={{ cursor: 'pointer' }}
          >
            {isAgreed && <Check size={12} />}
          </div>
          <span>Tôi đồng ý với <Link to="/ve-chung-toi">Chính sách bảo mật</Link> và <Link to="/ve-chung-toi">Điều khoản sử dụng</Link> của HomeMatch.</span>
        </div>
      </div>

      {/* ========== TÀI LIỆU ĐÍNH KÈM ========== */}
      <div className="dc-block">
        <h3 className="dc-block-title">Tài liệu đính kèm (Nếu có)</h3>
        <div className="dc-upload-row">
          <UploadBox 
            id="currentStatus" 
            title="Ảnh hiện trạng" 
            files={uploadedFiles} 
            setFiles={setUploadedFiles} 
          />
          <UploadBox 
            id="blueprint" 
            title="Bản vẽ / Sổ đỏ" 
            files={uploadedFiles} 
            setFiles={setUploadedFiles} 
          />
          <UploadBox 
            id="reference" 
            title="Ảnh tham khảo" 
            files={uploadedFiles} 
            setFiles={setUploadedFiles} 
          />
        </div>
      </div>

      {/* ========== ACTION BUTTONS ========== */}
      <div className="dc-actions">
        <button type="button" className="dc-btn-outline" onClick={() => navigate(-1)} disabled={isSubmitting}>
           Quay lại
        </button>
        <button 
          type="button" 
          className="dc-btn-primary-lg" 
          onClick={handleSubmit}
          disabled={!isAgreed || isSubmitting}
          style={{ opacity: (!isAgreed || isSubmitting) ? 0.7 : 1 }}
        >
          {isSubmitting ? 'Đang gửi...' : 'Gửi yêu cầu tư vấn'} <ArrowRight size={16} />
        </button>
      </div>
    </>
  );
};

const UploadBox = ({ id, title, files, setFiles }) => {
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files).map(f => ({
        name: f.name,
        size: f.size,
        type: f.type,
        url: URL.createObjectURL(f)
      }));
      setFiles(prev => ({ ...prev, [id]: [...(prev[id] || []), ...newFiles] }));
    }
    // reset input
    e.target.value = null;
  };

  const handleRemove = (e, index) => {
    e.stopPropagation();
    setFiles(prev => {
      const newArray = [...prev[id]];
      URL.revokeObjectURL(newArray[index].url);
      newArray.splice(index, 1);
      return { ...prev, [id]: newArray };
    });
  };

  const boxFiles = files[id] || [];

  return (
    <div className="dc-upload-wrapper">
      <input 
        type="file" 
        multiple
        ref={fileInputRef} 
        onChange={handleFileChange} 
        style={{ display: 'none' }} 
        accept="image/*,.pdf,.doc,.docx"
      />
      <div className="dc-upload-box" onClick={() => fileInputRef.current?.click()}>
        <Upload size={24} color="#94A3B8" />
        <span className="dc-upload-title">{title}</span>
        <span className="dc-upload-desc">Kéo thả hoặc click</span>
      </div>
      
      {boxFiles.length > 0 && (
        <div className="dc-file-list">
          {boxFiles.map((f, i) => (
            <div key={i} className="dc-file-item">
              {f.type.startsWith('image/') ? (
                <img src={f.url} alt="preview" className="dc-file-thumb" />
              ) : (
                <div className="dc-file-icon"><FileText size={16} color="#64748B" /></div>
              )}
              <div className="dc-file-info">
                <span className="dc-file-name" title={f.name}>{f.name}</span>
                <span className="dc-file-size">{(f.size / 1024 / 1024).toFixed(2)} MB</span>
              </div>
              <button className="dc-file-remove" onClick={(e) => handleRemove(e, i)} type="button">
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProjectInfo;
