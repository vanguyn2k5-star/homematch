import React, { useState, useEffect, useRef } from 'react';
import { 
  X, Check, ChevronRight, ChevronLeft, Upload, Trash2, Star, 
  Eye, Compass, MapPin, DollarSign, Layers, CheckSquare, 
  Sparkles, AlertTriangle, Image as ImageIcon, Camera, 
  Map, ShieldCheck, Ruler, Navigation, FileText, Phone
} from 'lucide-react';
import { landService } from '../../../services/landService';
import './AdminPropertyFormModal.css';

const LAND_STEPS = [
  { id: 1, label: 'Thông tin lô đất' },
  { id: 2, label: 'Kích thước & Giá' },
  { id: 3, label: 'Vị trí & Quy hoạch' },
  { id: 4, label: 'Pháp lý đất đai' },
  { id: 5, label: 'Hình ảnh & Sơ đồ' },
  { id: 6, label: 'Xem trước & Đăng' },
];

const AVAILABLE_LAND_FEATURES = [
  'Đường ô tô tránh nhau', 'Mặt tiền đường lớn', 'Nở hậu phong thủy',
  'Đã cắm mốc ranh giới', 'Hệ thống điện nước sẵn sàng', 'Gần khu dân cư đông đúc',
  'Gần chợ / Siêu thị', 'Gần trường học các cấp', 'Gần tuyến cao tốc / Quốc lộ',
  'Thích hợp xây biệt thự vườn', 'Thích hợp xây kho xưởng / Kinh doanh', 'Tiềm năng tăng giá cao'
];

const AdminLandFormModal = ({ isOpen, onClose, land, onSaveSuccess }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [isDirty, setIsDirty] = useState(false);
  const [errors, setErrors] = useState({});
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    title: '',
    listingType: 'Bán',
    zoningType: 'Đất thổ cư', // 'Đất thổ cư', 'Đất nông nghiệp', 'Đất vườn', 'Đất dự án', 'Đất thương mại'
    approvalStatus: 'Active',
    price: '',
    area: '',
    frontage: '',
    depth: '',
    roadWidth: '',
    landShape: 'Vuông vức',
    direction: 'Đông Nam',
    city: 'TP. Hồ Chí Minh',
    district: 'TP. Thủ Đức',
    ward: 'Phường Long Phước',
    address: '',
    projectName: '',
    legalStatus: 'Sổ hồng riêng từng nền',
    landUsePurpose: 'Đất ở tại đô thị (ODT)',
    landTerm: 'Lâu dài',
    legalNotes: '',
    images: [], // array of { url, isPrimary, category }
    coverImage: '',
    description: '',
    features: ['Đường ô tô tránh nhau', 'Hệ thống điện nước sẵn sàng', 'Mặt tiền đường lớn'],
    contactName: 'Ban Quản Trị HomeMatch',
    contactPhone: '0901 234 567'
  });

  useEffect(() => {
    if (land) {
      let imgList = [];
      if (land.imageGallery && land.imageGallery.length > 0) {
        imgList = land.imageGallery.map(img => ({
          url: img.ImageUrl,
          isPrimary: !!img.IsPrimary,
          category: img.Category || 'Tổng quan'
        }));
      } else if (land.images && land.images.length > 0) {
        imgList = land.images.map((url, idx) => ({
          url,
          isPrimary: idx === 0,
          category: 'Tổng quan'
        }));
      } else if (land.Image) {
        imgList = [{ url: land.Image, isPrimary: true, category: 'Tổng quan' }];
      }

      const cover = land.Image || (imgList.length > 0 ? imgList[0].url : '');

      setFormData({
        title: land.Title || '',
        listingType: land.ListingType || 'Bán',
        zoningType: land.ZoningType || 'Đất thổ cư',
        approvalStatus: land.ApprovalStatus || 'Active',
        price: land.Price || '',
        area: land.Area || '',
        frontage: land.Frontage || '',
        depth: land.Depth || '',
        roadWidth: land.RoadWidth || '',
        landShape: 'Vuông vức',
        direction: land.Direction || 'Đông Nam',
        city: land.City || 'TP. Hồ Chí Minh',
        district: land.District || '',
        ward: land.Ward || '',
        address: land.Address || '',
        projectName: '',
        legalStatus: land.LegalStatus || 'Sổ hồng riêng từng nền',
        landUsePurpose: 'Đất ở tại đô thị (ODT)',
        landTerm: 'Lâu dài',
        legalNotes: '',
        images: imgList,
        coverImage: cover,
        description: land.Description || '',
        features: ['Đường ô tô tránh nhau', 'Hệ thống điện nước sẵn sàng', 'Mặt tiền đường lớn'],
        contactName: land.AuthorName || 'Ban Quản Trị HomeMatch',
        contactPhone: '0901 234 567'
      });
      setIsDirty(false);
    } else {
      setFormData({
        title: '',
        listingType: 'Bán',
        zoningType: 'Đất thổ cư',
        approvalStatus: 'Active',
        price: '',
        area: '',
        frontage: '',
        depth: '',
        roadWidth: '',
        landShape: 'Vuông vức',
        direction: 'Đông Nam',
        city: 'TP. Hồ Chí Minh',
        district: 'TP. Thủ Đức',
        ward: 'Phường Long Phước',
        address: '',
        projectName: '',
        legalStatus: 'Sổ hồng riêng từng nền',
        landUsePurpose: 'Đất ở tại đô thị (ODT)',
        landTerm: 'Lâu dài',
        legalNotes: '',
        images: [],
        coverImage: '',
        description: '',
        features: ['Đường ô tô tránh nhau', 'Hệ thống điện nước sẵn sàng', 'Mặt tiền đường lớn'],
        contactName: 'Ban Quản Trị HomeMatch',
        contactPhone: '0901 234 567'
      });
      setIsDirty(false);
    }
    setCurrentStep(1);
    setErrors({});
  }, [land, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    setIsDirty(true);
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleFeatureToggle = (feature) => {
    setFormData(prev => {
      const exists = prev.features.includes(feature);
      const updated = exists 
        ? prev.features.filter(f => f !== feature)
        : [...prev.features, feature];
      return { ...prev, features: updated };
    });
    setIsDirty(true);
  };

  const handleFileUpload = async (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    try {
      const uploadedData = await landService.uploadImages(files);
      const newImages = uploadedData.map((item, idx) => ({
        url: item.url,
        isPrimary: formData.images.length === 0 && idx === 0,
        category: 'Tổng quan'
      }));

      setFormData(prev => {
        const combined = [...prev.images, ...newImages];
        const cover = prev.coverImage || (combined.length > 0 ? combined[0].url : '');
        return {
          ...prev,
          images: combined,
          coverImage: cover
        };
      });
      setIsDirty(true);
    } catch (err) {
      alert(`Lỗi tải ảnh: ${err.message}`);
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleSetCover = (imgUrl) => {
    setFormData(prev => ({
      ...prev,
      coverImage: imgUrl,
      images: prev.images.map(img => ({
        ...img,
        isPrimary: img.url === imgUrl
      }))
    }));
    setIsDirty(true);
  };

  const handleDeleteImage = (imgUrl) => {
    setFormData(prev => {
      const filtered = prev.images.filter(img => img.url !== imgUrl);
      const newCover = prev.coverImage === imgUrl 
        ? (filtered.length > 0 ? filtered[0].url : '')
        : prev.coverImage;
      return {
        ...prev,
        images: filtered,
        coverImage: newCover
      };
    });
    setIsDirty(true);
  };

  const formattedPrice = () => {
    const num = parseFloat(formData.price);
    if (isNaN(num) || num <= 0) return 'Đang cập nhật giá';
    if (num >= 1000000000) {
      return `${(num / 1000000000).toLocaleString('vi-VN', { maximumFractionDigits: 2 })} tỷ VNĐ`;
    }
    if (num >= 1000000) {
      return `${(num / 1000000).toLocaleString('vi-VN', { maximumFractionDigits: 0 })} triệu VNĐ`;
    }
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(num);
  };

  const calculatedUnitPrice = () => {
    const p = parseFloat(formData.price);
    const a = parseFloat(formData.area);
    if (!p || !a || a <= 0) return null;
    const perM2 = p / a;
    if (perM2 >= 1000000) {
      return `~ ${(perM2 / 1000000).toFixed(1)} tr/m²`;
    }
    return `~ ${Math.round(perM2).toLocaleString('vi-VN')} đ/m²`;
  };

  const validateStep = (step) => {
    const newErrors = {};
    if (step === 1) {
      if (!formData.title.trim()) newErrors.title = 'Vui lòng nhập tiêu đề lô đất';
      if (formData.title.trim().length < 8) newErrors.title = 'Tiêu đề cần tối thiểu 8 ký tự';
    }
    if (step === 2) {
      if (!formData.price || parseFloat(formData.price) <= 0) newErrors.price = 'Vui lòng nhập mức giá bán';
      if (!formData.area || parseFloat(formData.area) <= 0) newErrors.area = 'Vui lòng nhập diện tích lô đất';
    }
    if (step === 3) {
      if (!formData.address.trim()) newErrors.address = 'Vui lòng nhập địa chỉ / vị trí cụ thể';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, LAND_STEPS.length));
    }
  };

  const handlePrev = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleClose = () => {
    if (isDirty) {
      if (window.confirm('Bạn có thay đổi chưa lưu. Bạn có chắc chắn muốn đóng form không?')) {
        onClose();
      }
    } else {
      onClose();
    }
  };

  const handleSubmit = async () => {
    if (!formData.title || !formData.price || !formData.area || !formData.address) {
      alert('Vui lòng kiểm tra lại các trường bắt buộc (Tiêu đề, Giá, Diện tích, Địa chỉ)!');
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        price: parseFloat(formData.price),
        area: parseFloat(formData.area),
        frontage: formData.frontage ? parseFloat(formData.frontage) : null,
        depth: formData.depth ? parseFloat(formData.depth) : null,
        roadWidth: formData.roadWidth ? parseFloat(formData.roadWidth) : null,
        direction: formData.direction,
        zoningType: formData.zoningType,
        legalStatus: formData.legalStatus,
        status: 'Available',
        approvalStatus: formData.approvalStatus,
        listingType: formData.listingType,
        address: formData.address.trim(),
        city: formData.city,
        district: formData.district,
        ward: formData.ward,
        image: formData.coverImage || (formData.images.length > 0 ? formData.images[0].url : null),
        images: formData.images
      };

      if (land && land.LandId) {
        await landService.updateLand(land.LandId, payload);
        alert('Cập nhật thông tin đất đai thành công!');
      } else {
        await landService.addLand(payload);
        alert('Đăng tin lô đất mới thành công!');
      }

      setIsDirty(false);
      onClose();
      if (onSaveSuccess) onSaveSuccess();
    } catch (err) {
      console.error(err);
      alert(`Lỗi: ${err.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="admin-large-modal-overlay">
      <div className="admin-large-modal-container">
        {/* Header */}
        <div className="admin-large-modal-header">
          <div className="header-title-group">
            <h2>
              <Map size={22} color="#10b981" />
              {land ? `Chỉnh sửa Lô đất #L${land.LandId}` : 'Đăng Lô đất mới'}
            </h2>
            <p>Phân hệ Quản lý Đất nền, Đất thổ cư & Đất dự án HomeMatch</p>
          </div>
          <div className="header-actions">
            <button className="close-btn-round" onClick={handleClose} title="Đóng">
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Stepper Bar */}
        <div className="admin-stepper-bar">
          {LAND_STEPS.map(step => (
            <button
              key={step.id}
              type="button"
              className={`stepper-item ${currentStep === step.id ? 'active' : ''} ${currentStep > step.id ? 'completed' : ''}`}
              onClick={() => {
                if (step.id < currentStep || validateStep(currentStep)) {
                  setCurrentStep(step.id);
                }
              }}
            >
              <span className="stepper-badge" style={{ backgroundColor: currentStep === step.id ? '#10b981' : undefined }}>
                {currentStep > step.id ? <Check size={12} /> : step.id}
              </span>
              <span>{step.label}</span>
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="admin-large-modal-body">
          {/* Form Pane */}
          <div className="admin-form-pane">
            {/* STEP 1: Thông tin lô đất */}
            {currentStep === 1 && (
              <div className="form-step-content">
                <div className="section-header">
                  <h3><Map size={18} color="#10b981" /> Thông tin danh mục lô đất</h3>
                  <p>Phân loại và mục đích sử dụng lô đất.</p>
                </div>

                <div className="form-field">
                  <label>Tiêu đề tin đăng bán đất <span className="req-star">*</span></label>
                  <input
                    type="text"
                    name="title"
                    className="form-input"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="VD: Lô góc 2 mặt tiền 150m² thổ cư 100%, đường 12m ô tô tránh, sổ hồng riêng..."
                  />
                  {errors.title && <div className="validation-error-msg"><AlertTriangle size={12} /> {errors.title}</div>}
                </div>

                <div className="form-grid-3">
                  <div className="form-field">
                    <label>Loại hình đất</label>
                    <select name="zoningType" className="form-select" value={formData.zoningType} onChange={handleChange}>
                      <option value="Đất thổ cư">Đất thổ cư (Ở đô thị / Nông thôn)</option>
                      <option value="Đất dự án phân lô">Đất dự án quy hoạch phân lô</option>
                      <option value="Đất vườn / Nông nghiệp">Đất vườn / Trồng cây</option>
                      <option value="Đất thương mại dịch vụ">Đất thương mại, dịch vụ (TMDV)</option>
                      <option value="Đất sản xuất kinh doanh">Đất sản xuất kinh doanh / Kho bãi</option>
                    </select>
                  </div>

                  <div className="form-field">
                    <label>Mục đích giao dịch</label>
                    <select name="listingType" className="form-select" value={formData.listingType} onChange={handleChange}>
                      <option value="Bán">Cần bán</option>
                      <option value="Cho thuê">Cho thuê dài hạn</option>
                    </select>
                  </div>

                  <div className="form-field">
                    <label>Trạng thái duyệt tin</label>
                    <select name="approvalStatus" className="form-select" value={formData.approvalStatus} onChange={handleChange}>
                      <option value="Active">Đã duyệt / Hiển thị công khai</option>
                      <option value="Pending">Chờ duyệt (Chưa hiển thị)</option>
                      <option value="Rejected">Bị từ chối</option>
                    </select>
                  </div>
                </div>

                <div className="form-grid-2">
                  <div className="form-field">
                    <label>Người phụ trách đăng tin</label>
                    <input
                      type="text"
                      name="contactName"
                      className="form-input"
                      value={formData.contactName}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-field">
                    <label>Hotline tư vấn lô đất</label>
                    <input
                      type="text"
                      name="contactPhone"
                      className="form-input"
                      value={formData.contactPhone}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2: Kích thước & Giá */}
            {currentStep === 2 && (
              <div className="form-step-content">
                <div className="section-header">
                  <h3><Ruler size={18} color="#10b981" /> Diện tích, Kích thước & Định giá</h3>
                  <p>Thông số hình học của khu đất (mặt tiền, chiều sâu, đường vào).</p>
                </div>

                <div className="form-grid-3">
                  <div className="form-field">
                    <label>Tổng giá trị (VNĐ) <span className="req-star">*</span></label>
                    <input
                      type="number"
                      name="price"
                      className="form-input"
                      value={formData.price}
                      onChange={handleChange}
                      placeholder="VD: 3200000000"
                    />
                    {formData.price && (
                      <div className="calc-hint" style={{ color: '#10b981' }}>
                        Hiển thị: <b>{formattedPrice()}</b>
                      </div>
                    )}
                    {errors.price && <div className="validation-error-msg"><AlertTriangle size={12} /> {errors.price}</div>}
                  </div>

                  <div className="form-field">
                    <label>Diện tích tổng (m²) <span className="req-star">*</span></label>
                    <input
                      type="number"
                      name="area"
                      className="form-input"
                      value={formData.area}
                      onChange={handleChange}
                      placeholder="VD: 120"
                    />
                    {calculatedUnitPrice() && (
                      <div className="calc-hint" style={{ color: '#10b981' }}>
                        Đơn giá: <b>{calculatedUnitPrice()}</b>
                      </div>
                    )}
                    {errors.area && <div className="validation-error-msg"><AlertTriangle size={12} /> {errors.area}</div>}
                  </div>

                  <div className="form-field">
                    <label>Hướng đất</label>
                    <select name="direction" className="form-select" value={formData.direction} onChange={handleChange}>
                      <option value="Đông">Đông</option>
                      <option value="Tây">Tây</option>
                      <option value="Nam">Nam</option>
                      <option value="Bắc">Bắc</option>
                      <option value="Đông Nam">Đông Nam</option>
                      <option value="Đông Bắc">Đông Bắc</option>
                      <option value="Tây Nam">Tây Nam</option>
                      <option value="Tây Bắc">Tây Bắc</option>
                    </select>
                  </div>
                </div>

                <div className="form-grid-4">
                  <div className="form-field">
                    <label>Mặt tiền ngang (m)</label>
                    <input
                      type="number"
                      name="frontage"
                      className="form-input"
                      value={formData.frontage}
                      onChange={handleChange}
                      placeholder="VD: 6"
                      step="0.1"
                    />
                  </div>

                  <div className="form-field">
                    <label>Chiều sâu dài (m)</label>
                    <input
                      type="number"
                      name="depth"
                      className="form-input"
                      value={formData.depth}
                      onChange={handleChange}
                      placeholder="VD: 20"
                      step="0.1"
                    />
                  </div>

                  <div className="form-field">
                    <label>Đường trước đất (m)</label>
                    <input
                      type="number"
                      name="roadWidth"
                      className="form-input"
                      value={formData.roadWidth}
                      onChange={handleChange}
                      placeholder="VD: 8"
                      step="0.5"
                    />
                  </div>

                  <div className="form-field">
                    <label>Hình dáng thế đất</label>
                    <select name="landShape" className="form-select" value={formData.landShape} onChange={handleChange}>
                      <option value="Vuông vức">Vuông vức</option>
                      <option value="Nở hậu">Nở hậu (phát tài)</option>
                      <option value="Lô góc 2 mặt tiền">Lô góc 2 mặt tiền</option>
                      <option value="Chữ L">Hình chữ L</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: Vị trí & Quy hoạch */}
            {currentStep === 3 && (
              <div className="form-step-content">
                <div className="section-header">
                  <h3><MapPin size={18} color="#10b981" /> Vị trí địa lý & Địa chỉ lô đất</h3>
                  <p>Xác định cụ thể vị trí thửa đất trên bản đồ hành chính.</p>
                </div>

                <div className="form-grid-3">
                  <div className="form-field">
                    <label>Tỉnh / Thành phố</label>
                    <input
                      type="text"
                      name="city"
                      className="form-input"
                      value={formData.city}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-field">
                    <label>Quận / Huyện</label>
                    <input
                      type="text"
                      name="district"
                      className="form-input"
                      value={formData.district}
                      onChange={handleChange}
                      placeholder="VD: TP. Thủ Đức, Củ Chi, Long Thành..."
                    />
                  </div>

                  <div className="form-field">
                    <label>Phường / Xã</label>
                    <input
                      type="text"
                      name="ward"
                      className="form-input"
                      value={formData.ward}
                      onChange={handleChange}
                      placeholder="VD: Phường Long Phước, Xã Tân An Hội..."
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label>Địa chỉ thửa đất / Tên đường / Số thửa <span className="req-star">*</span></label>
                  <input
                    type="text"
                    name="address"
                    className="form-input"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="VD: Đường Long Phước, Thửa đất số 142, Tờ bản đồ số 28"
                  />
                  {errors.address && <div className="validation-error-msg"><AlertTriangle size={12} /> {errors.address}</div>}
                </div>

                <div className="form-field">
                  <label>Tên dự án phân lô / Khu dân cư (nếu có)</label>
                  <input
                    type="text"
                    name="projectName"
                    className="form-input"
                    value={formData.projectName}
                    onChange={handleChange}
                    placeholder="VD: Khu dân cư Phước Thiện, Dự án Long Phước Riverside..."
                  />
                </div>
              </div>
            )}

            {/* STEP 4: Pháp lý & Giấy tờ */}
            {currentStep === 4 && (
              <div className="form-step-content">
                <div className="section-header">
                  <h3><ShieldCheck size={18} color="#10b981" /> Pháp lý & Hiện trạng quy hoạch</h3>
                  <p>Giấy tờ chứng minh quyền sử dụng đất đã được kiểm tra sơ bộ.</p>
                </div>

                <div className="form-grid-3">
                  <div className="form-field">
                    <label>Tình trạng pháp lý giấy tờ</label>
                    <select name="legalStatus" className="form-select" value={formData.legalStatus} onChange={handleChange}>
                      <option value="Sổ hồng riêng từng nền">Sổ hồng riêng từng nền (Đã có)</option>
                      <option value="Sổ đỏ chính chủ">Sổ đỏ chính chủ lâu dài</option>
                      <option value="Trích lục quy hoạch 1/500">Quy hoạch 1/500 phê duyệt</option>
                      <option value="Đang chờ cấp sổ">Đang hoàn tất thủ tục tách sổ</option>
                    </select>
                  </div>

                  <div className="form-field">
                    <label>Mục đích sử dụng đất</label>
                    <select name="landUsePurpose" className="form-select" value={formData.landUsePurpose} onChange={handleChange}>
                      <option value="Đất ở tại đô thị (ODT)">Đất ở tại đô thị (ODT)</option>
                      <option value="Đất ở tại nông thôn (ONT)">Đất ở tại nông thôn (ONT)</option>
                      <option value="Đất trồng cây lâu năm (CLN)">Đất trồng cây lâu năm (CLN)</option>
                      <option value="Đất thương mại, dịch vụ (TMD)">Đất thương mại, dịch vụ (TMD)</option>
                    </select>
                  </div>

                  <div className="form-field">
                    <label>Thời hạn sử dụng</label>
                    <select name="landTerm" className="form-select" value={formData.landTerm} onChange={handleChange}>
                      <option value="Lâu dài">Lâu dài (Vĩnh viễn)</option>
                      <option value="50 năm (Đất TMDV)">50 năm (Đất TMDV/Sản xuất)</option>
                      <option value="Đến năm 2064">Đến năm 2064 (Cây lâu năm)</option>
                    </select>
                  </div>
                </div>

                <div className="form-field">
                  <label>Ghi chú pháp lý bổ sung</label>
                  <textarea
                    name="legalNotes"
                    className="form-textarea"
                    rows={3}
                    value={formData.legalNotes}
                    onChange={handleChange}
                    placeholder="VD: Đất sạch 100%, không dính quy hoạch treo, sang tên công chứng trong ngày..."
                  />
                </div>
              </div>
            )}

            {/* STEP 5: Hình ảnh & Sơ đồ lô đất */}
            {currentStep === 5 && (
              <div className="form-step-content">
                <div className="section-header">
                  <h3><Camera size={18} color="#10b981" /> Hình ảnh thực tế & Sơ đồ thửa đất</h3>
                  <p>Tải ảnh thực địa, mặt tiền đường, ranh mốc và sơ đồ trích lục bản đồ.</p>
                </div>

                <div 
                  className="upload-dropzone"
                  onClick={() => fileInputRef.current && fileInputRef.current.click()}
                  style={{ borderColor: '#a7f3d0' }}
                >
                  <div className="upload-dropzone-icon" style={{ background: '#d1fae5', color: '#10b981' }}>
                    <Upload size={24} />
                  </div>
                  <h4>Bấm để chọn nhiều ảnh lô đất hoặc kéo thả vào đây</h4>
                  <p>Tải ảnh chụp thực địa, ranh mốc thửa đất, mặt tiền đường trước đất hoặc sơ đồ trích lục sổ.</p>
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    multiple 
                    accept="image/png,image/jpeg,image/webp" 
                    style={{ display: 'none' }} 
                    onChange={handleFileUpload} 
                  />
                </div>

                {uploading && (
                  <div style={{ textAlign: 'center', padding: '16px', color: '#10b981', fontWeight: 600 }}>
                    Đang tải ảnh lên máy chủ, vui lòng đợi...
                  </div>
                )}

                {formData.images.length > 0 && (
                  <div style={{ marginTop: '20px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                      <span style={{ fontSize: '13px', fontWeight: 700, color: '#334155' }}>
                        Danh sách ảnh đã tải ({formData.images.length} ảnh):
                      </span>
                      <span style={{ fontSize: '11px', color: '#64748b' }}>
                        * Bấm icon Ngôi sao để chọn ảnh bìa đại diện
                      </span>
                    </div>

                    <div className="gallery-grid">
                      {formData.images.map((img, idx) => {
                        const isCover = img.url === formData.coverImage || img.isPrimary;
                        return (
                          <div key={idx} className={`gallery-thumb-card ${isCover ? 'is-cover' : ''}`} style={{ borderColor: isCover ? '#10b981' : undefined }}>
                            <img src={img.url} alt={`Land ${idx}`} className="gallery-thumb-img" />
                            {isCover && <span className="cover-badge" style={{ background: '#10b981' }}>Ảnh bìa</span>}
                            <div className="thumb-actions">
                              <button 
                                type="button" 
                                className="thumb-action-btn star" 
                                title="Đặt làm ảnh bìa" 
                                onClick={() => handleSetCover(img.url)}
                              >
                                <Star size={14} fill={isCover ? '#10b981' : 'none'} color="#10b981" />
                              </button>
                              <button 
                                type="button" 
                                className="thumb-action-btn delete" 
                                title="Xóa ảnh" 
                                onClick={() => handleDeleteImage(img.url)}
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* STEP 6: Mô tả, Tiện ích xung quanh & Xem trước */}
            {currentStep === 6 && (
              <div className="form-step-content">
                <div className="section-header">
                  <h3><FileText size={18} color="#10b981" /> Bài viết mô tả & Tiềm năng khu đất</h3>
                  <p>Mô tả chi tiết và kiểm tra lại toàn bộ dữ liệu trước khi đăng tin.</p>
                </div>

                <div className="form-field">
                  <label>Mô tả chi tiết tiềm năng khu đất</label>
                  <textarea
                    name="description"
                    className="form-textarea"
                    rows={5}
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Mô tả kết nối giao thông, bán kính tiện ích trường học, chợ, tiềm năng tăng giá hoặc phương án khai thác kinh doanh..."
                  />
                </div>

                <div className="form-field">
                  <label>Ưu điểm & Tiện ích khu đất xung quanh:</label>
                  <div className="amenities-grid">
                    {AVAILABLE_LAND_FEATURES.map(feat => {
                      const isChecked = formData.features.includes(feat);
                      return (
                        <div
                          key={feat}
                          className={`amenity-checkbox-label ${isChecked ? 'checked' : ''}`}
                          style={isChecked ? { background: '#ecfdf5', borderColor: '#10b981', color: '#047857' } : {}}
                          onClick={() => handleFeatureToggle(feat)}
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => {}}
                            style={{ accentColor: '#10b981' }}
                          />
                          <span>{feat}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div style={{ marginTop: '16px', padding: '12px', background: '#ecfdf5', borderRadius: '8px', border: '1px solid #a7f3d0', color: '#065f46', fontSize: '13px' }}>
                  ✓ Dữ liệu sau khi lưu sẽ đồng bộ trực tiếp vào SQL Server và hiển thị tức thời tại trang <b>Mua đất</b> (/mua-dat) và <b>Chi tiết đất</b> (/chi-tiet-dat/:id).
                </div>
              </div>
            )}
          </div>

          {/* Right Preview Pane (Live Land Card Preview) */}
          <div className="admin-preview-pane">
            <div className="preview-header-tag" style={{ color: '#10b981' }}>
              <Eye size={14} color="#10b981" />
              Xem trước hiển thị (Land Card Preview)
            </div>

            <div className="preview-mock-card">
              <div className="preview-mock-img-wrapper">
                <img
                  src={formData.coverImage || (formData.images.length > 0 ? formData.images[0].url : 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800')}
                  alt="Land Preview"
                  className="preview-mock-img"
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800'; }}
                />
                <span className="preview-tag-badge" style={{ background: '#10b981' }}>{formData.zoningType}</span>
              </div>

              <div className="preview-mock-details">
                <div className="preview-mock-price" style={{ color: '#10b981' }}>{formattedPrice()}</div>
                <h4 className="preview-mock-title">
                  {formData.title || 'Tiêu đề tin bán đất chưa nhập...'}
                </h4>
                <div className="preview-mock-location">
                  <MapPin size={13} color="#10b981" />
                  <span>
                    {formData.address ? `${formData.district || ''}, ${formData.city || ''}` : 'TP. Hồ Chí Minh'}
                  </span>
                </div>

                <div className="preview-mock-specs">
                  <span>Diện tích: <b>{formData.area || '0'} m²</b></span>
                  <span>•</span>
                  <span>
                    {formData.frontage && formData.depth 
                      ? `${formData.frontage}x${formData.depth}m` 
                      : (formData.frontage ? `MT ${formData.frontage}m` : 'Đang cập nhật')}
                  </span>
                  <span>•</span>
                  <span>Hướng: <b>{formData.direction}</b></span>
                </div>
              </div>
            </div>

            <div className="preview-info-box">
              <div style={{ fontWeight: 700, marginBottom: '6px', color: '#0f172a' }}>
                Pháp lý: <span style={{ color: '#10b981' }}>{formData.legalStatus}</span>
              </div>
              <div style={{ color: '#64748b' }}>
                {calculatedUnitPrice() ? `Ước tính đơn giá: ${calculatedUnitPrice()}` : 'Chưa đủ dữ liệu tính đơn giá.'}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Navigation */}
        <div className="admin-large-modal-footer">
          <button type="button" className="footer-btn secondary" onClick={handleClose}>
            Hủy bỏ
          </button>

          <div className="footer-nav-buttons">
            {currentStep > 1 && (
              <button type="button" className="footer-btn secondary" onClick={handlePrev}>
                <ChevronLeft size={16} /> Quay lại
              </button>
            )}

            {currentStep < LAND_STEPS.length ? (
              <button type="button" className="footer-btn primary" style={{ background: '#10b981' }} onClick={handleNext}>
                Tiếp tục <ChevronRight size={16} />
              </button>
            ) : (
              <button 
                type="button" 
                className="footer-btn primary" 
                style={{ background: '#10b981' }} 
                onClick={handleSubmit} 
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Đang lưu vào hệ thống...' : (land ? 'Lưu thay đổi Lô đất' : 'Đăng Lô đất')}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLandFormModal;
