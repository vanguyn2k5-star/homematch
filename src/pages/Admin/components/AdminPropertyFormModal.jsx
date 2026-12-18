import React, { useState, useEffect, useRef } from 'react';
import { 
  X, Check, ChevronRight, ChevronLeft, Upload, Trash2, Star, 
  Eye, Compass, Home, MapPin, DollarSign, Layers, CheckSquare, 
  Sparkles, AlertTriangle, Image as ImageIcon, Camera, RotateCcw,
  Building, Bed, Bath, ShieldCheck, Phone, User
} from 'lucide-react';
import { propertyService } from '../../../services/propertyService';
import './AdminPropertyFormModal.css';

const STEPS = [
  { id: 1, label: 'Thông tin cơ bản' },
  { id: 2, label: 'Giá & Đặc điểm' },
  { id: 3, label: 'Vị trí & Pháp lý' },
  { id: 4, label: 'Hình ảnh & 360°' },
  { id: 5, label: 'Tiện ích & Mô tả' },
  { id: 6, label: 'Xem trước & Đăng' },
];

const AVAILABLE_AMENITIES = [
  'Thang máy', 'Hồ bơi', 'Phòng gym', 'Bãi đỗ xe ô tô', 'Bảo vệ 24/7',
  'Sân vườn', 'Công viên nội khu', 'Khu BBQ', 'Sân chơi trẻ em',
  'Gần trường học', 'Gần bệnh viện', 'Trung tâm thương mại', 'Smart Home'
];

const AdminPropertyFormModal = ({ isOpen, onClose, property, onSaveSuccess }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [isDirty, setIsDirty] = useState(false);
  const [errors, setErrors] = useState({});
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    title: '',
    listingType: 'Bán', // 'Bán' | 'Cho thuê'
    type: 'Căn hộ', // 'Căn hộ', 'Nhà phố', 'Biệt thự', 'Nhà riêng', 'Shophouse'
    status: 'Active', // 'Active', 'Pending', 'Draft', 'Sold'
    price: '',
    rentCycle: 'tháng',
    negotiable: false,
    area: '',
    landArea: '',
    bedrooms: 2,
    bathrooms: 2,
    floors: 1,
    direction: 'Đông Nam',
    balconyDirection: 'Đông Nam',
    furnishing: 'Đầy đủ nội thất',
    builtYear: new Date().getFullYear(),
    propertyCondition: 'Mới 100%',
    city: 'TP. Hồ Chí Minh',
    district: 'Quận 2 (TP. Thủ Đức)',
    ward: 'Phường An Phú',
    address: '',
    legalStatus: 'Sổ hồng riêng',
    images: [], // array of { url, isPrimary, category }
    coverImage: '',
    has360: false,
    virtualTourUrl: '',
    description: '',
    amenities: ['Hồ bơi', 'Bãi đỗ xe ô tô', 'Bảo vệ 24/7'],
    contactName: 'Ban Quản Trị HomeMatch',
    contactPhone: '0901 234 567'
  });

  // Prepopulate when editing or reset when adding
  useEffect(() => {
    if (property) {
      // Parse amenities if stringified
      let parsedAmenities = ['Hồ bơi', 'Bãi đỗ xe ô tô', 'Bảo vệ 24/7'];
      if (property.Amenities) {
        try {
          parsedAmenities = typeof property.Amenities === 'string' ? JSON.parse(property.Amenities) : property.Amenities;
        } catch {
          parsedAmenities = [property.Amenities];
        }
      }

      // Populate existing images
      let imgList = [];
      if (property.imageGallery && property.imageGallery.length > 0) {
        imgList = property.imageGallery.map(img => ({
          url: img.ImageUrl,
          isPrimary: !!img.IsPrimary,
          category: img.Category || 'Tổng quan'
        }));
      } else if (property.images && property.images.length > 0) {
        imgList = property.images.map((url, idx) => ({
          url,
          isPrimary: idx === 0,
          category: 'Tổng quan'
        }));
      } else if (property.Image) {
        imgList = [{ url: property.Image, isPrimary: true, category: 'Tổng quan' }];
      }

      const cover = property.Image || (imgList.length > 0 ? imgList[0].url : '');

      setFormData({
        title: property.Title || '',
        listingType: property.ListingType || 'Bán',
        type: property.PropertyType || 'Căn hộ',
        status: property.Status || 'Active',
        price: property.Price || '',
        rentCycle: 'tháng',
        negotiable: false,
        area: property.Area || '',
        landArea: property.LandArea || '',
        bedrooms: property.Bedrooms !== undefined ? property.Bedrooms : 2,
        bathrooms: property.Bathrooms !== undefined ? property.Bathrooms : 2,
        floors: property.Floors || 1,
        direction: property.Direction || 'Đông Nam',
        balconyDirection: property.BalconyDirection || 'Đông Nam',
        furnishing: property.Furnishing || 'Đầy đủ nội thất',
        builtYear: property.BuiltYear || new Date().getFullYear(),
        propertyCondition: 'Mới 100%',
        city: property.City || 'TP. Hồ Chí Minh',
        district: property.District || '',
        ward: property.Ward || '',
        address: property.Address || '',
        legalStatus: property.LegalStatus || 'Sổ hồng riêng',
        images: imgList,
        coverImage: cover,
        has360: !!property.Has360 || !!property.VirtualTourUrl,
        virtualTourUrl: property.VirtualTourUrl || '',
        description: property.Description || '',
        amenities: Array.isArray(parsedAmenities) ? parsedAmenities : [],
        contactName: property.AuthorName || 'Ban Quản Trị HomeMatch',
        contactPhone: '0901 234 567'
      });
      setIsDirty(false);
    } else {
      // Default clean state
      setFormData({
        title: '',
        listingType: 'Bán',
        type: 'Căn hộ',
        status: 'Active',
        price: '',
        rentCycle: 'tháng',
        negotiable: false,
        area: '',
        landArea: '',
        bedrooms: 2,
        bathrooms: 2,
        floors: 1,
        direction: 'Đông Nam',
        balconyDirection: 'Đông Nam',
        furnishing: 'Đầy đủ nội thất',
        builtYear: new Date().getFullYear(),
        propertyCondition: 'Mới 100%',
        city: 'TP. Hồ Chí Minh',
        district: 'Quận 2 (TP. Thủ Đức)',
        ward: 'Phường An Phú',
        address: '',
        legalStatus: 'Sổ hồng riêng',
        images: [],
        coverImage: '',
        has360: false,
        virtualTourUrl: '',
        description: '',
        amenities: ['Hồ bơi', 'Bãi đỗ xe ô tô', 'Bảo vệ 24/7'],
        contactName: 'Ban Quản Trị HomeMatch',
        contactPhone: '0901 234 567'
      });
      setIsDirty(false);
    }
    setCurrentStep(1);
    setErrors({});
  }, [property, isOpen]);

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

  const handleAmenityToggle = (amenity) => {
    setFormData(prev => {
      const exists = prev.amenities.includes(amenity);
      const updated = exists 
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity];
      return { ...prev, amenities: updated };
    });
    setIsDirty(true);
  };

  // Image upload handler
  const handleFileUpload = async (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    try {
      const uploadedData = await propertyService.uploadImages(files, 'property');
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

  // Format price helper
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

  // Validate current step
  const validateStep = (step) => {
    const newErrors = {};
    if (step === 1) {
      if (!formData.title.trim()) newErrors.title = 'Vui lòng nhập tiêu đề bất động sản';
      if (formData.title.trim().length < 8) newErrors.title = 'Tiêu đề cần tối thiểu 8 ký tự';
    }
    if (step === 2) {
      if (!formData.price || parseFloat(formData.price) <= 0) newErrors.price = 'Vui lòng nhập mức giá hợp lệ';
      if (!formData.area || parseFloat(formData.area) <= 0) newErrors.area = 'Vui lòng nhập diện tích sử dụng';
    }
    if (step === 3) {
      if (!formData.address.trim()) newErrors.address = 'Vui lòng nhập địa chỉ cụ thể';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, STEPS.length));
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
    // Validate required fields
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
        bedrooms: parseInt(formData.bedrooms, 10) || 0,
        bathrooms: parseInt(formData.bathrooms, 10) || 0,
        floors: parseInt(formData.floors, 10) || 1,
        direction: formData.direction,
        balconyDirection: formData.balconyDirection,
        legalStatus: formData.legalStatus,
        furnishing: formData.furnishing,
        amenities: formData.amenities,
        virtualTourUrl: formData.has360 ? formData.virtualTourUrl : null,
        has360: !!formData.has360,
        listingType: formData.listingType,
        address: formData.address.trim(),
        city: formData.city,
        district: formData.district,
        ward: formData.ward,
        status: formData.status,
        type: formData.type,
        image: formData.coverImage || (formData.images.length > 0 ? formData.images[0].url : null),
        images: formData.images
      };

      if (property && property.PropertyId) {
        await propertyService.updateProperty(property.PropertyId, payload);
        alert('Cập nhật bất động sản thành công!');
      } else {
        await propertyService.addProperty(payload);
        alert('Thêm mới bất động sản thành công!');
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
              <Building size={22} color="#ea580c" />
              {property ? `Chỉnh sửa BĐS #${property.PropertyId}` : 'Đăng Bất động sản mới'}
            </h2>
            <p>Hệ sinh thái Bất động sản & Nhà thông minh HomeMatch — Quản trị viên</p>
          </div>
          <div className="header-actions">
            <button className="close-btn-round" onClick={handleClose} title="Đóng">
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Stepper bar */}
        <div className="admin-stepper-bar">
          {STEPS.map(step => (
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
              <span className="stepper-badge">
                {currentStep > step.id ? <Check size={12} /> : step.id}
              </span>
              <span>{step.label}</span>
            </button>
          ))}
        </div>

        {/* Body (Form + Live Card Preview) */}
        <div className="admin-large-modal-body">
          {/* Form pane */}
          <div className="admin-form-pane">
            {/* STEP 1: Thông tin cơ bản */}
            {currentStep === 1 && (
              <div className="form-step-content">
                <div className="section-header">
                  <h3><Home size={18} color="#ea580c" /> Thông tin tổng quan</h3>
                  <p>Các thuộc tính cơ bản định danh tin đăng bất động sản.</p>
                </div>

                <div className="form-field">
                  <label>Tiêu đề tin đăng <span className="req-star">*</span></label>
                  <input
                    type="text"
                    name="title"
                    className="form-input"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="VD: Căn hộ hạng sang Masteri Centre Point view trọn công viên 36ha..."
                  />
                  {errors.title && <div className="validation-error-msg"><AlertTriangle size={12} /> {errors.title}</div>}
                </div>

                <div className="form-grid-3">
                  <div className="form-field">
                    <label>Loại hình BĐS</label>
                    <select name="type" className="form-select" value={formData.type} onChange={handleChange}>
                      <option value="Căn hộ">Căn hộ chung cư</option>
                      <option value="Nhà phố">Nhà phố liên kế</option>
                      <option value="Biệt thự">Biệt thự cao cấp</option>
                      <option value="Nhà riêng">Nhà riêng / Độc lập</option>
                      <option value="Shophouse">Shophouse thương mại</option>
                      <option value="Penthouse">Penthouse / Duplex</option>
                    </select>
                  </div>

                  <div className="form-field">
                    <label>Nhu cầu giao dịch</label>
                    <select name="listingType" className="form-select" value={formData.listingType} onChange={handleChange}>
                      <option value="Bán">Cần bán</option>
                      <option value="Cho thuê">Cho thuê</option>
                    </select>
                  </div>

                  <div className="form-field">
                    <label>Trạng thái kiểm duyệt</label>
                    <select name="status" className="form-select" value={formData.status} onChange={handleChange}>
                      <option value="Active">Đã duyệt / Hiển thị công khai</option>
                      <option value="Pending">Chờ duyệt (Chưa hiển thị)</option>
                      <option value="Draft">Bản nháp</option>
                      <option value="Sold">Đã bán / Đã cho thuê</option>
                    </select>
                  </div>
                </div>

                <div className="form-grid-2">
                  <div className="form-field">
                    <label>Người phụ trách / Đăng tin</label>
                    <input
                      type="text"
                      name="contactName"
                      className="form-input"
                      value={formData.contactName}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-field">
                    <label>Hotline liên hệ</label>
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

            {/* STEP 2: Giá & Đặc điểm nhà ở */}
            {currentStep === 2 && (
              <div className="form-step-content">
                <div className="section-header">
                  <h3><DollarSign size={18} color="#ea580c" /> Giá bán & Thông số kỹ thuật</h3>
                  <p>Mức giá, diện tích và các thông số phòng của bất động sản.</p>
                </div>

                <div className="form-grid-3">
                  <div className="form-field">
                    <label>Mức giá (VNĐ) <span className="req-star">*</span></label>
                    <input
                      type="number"
                      name="price"
                      className="form-input"
                      value={formData.price}
                      onChange={handleChange}
                      placeholder="VD: 4500000000"
                    />
                    {formData.price && (
                      <div className="calc-hint">
                        Hiển thị: <b>{formattedPrice()}</b>
                      </div>
                    )}
                    {errors.price && <div className="validation-error-msg"><AlertTriangle size={12} /> {errors.price}</div>}
                  </div>

                  <div className="form-field">
                    <label>Diện tích sử dụng (m²) <span className="req-star">*</span></label>
                    <input
                      type="number"
                      name="area"
                      className="form-input"
                      value={formData.area}
                      onChange={handleChange}
                      placeholder="VD: 85"
                    />
                    {calculatedUnitPrice() && (
                      <div className="calc-hint">
                        Đơn giá: <b>{calculatedUnitPrice()}</b>
                      </div>
                    )}
                    {errors.area && <div className="validation-error-msg"><AlertTriangle size={12} /> {errors.area}</div>}
                  </div>

                  <div className="form-field">
                    <label>Diện tích đất (m² nếu có)</label>
                    <input
                      type="number"
                      name="landArea"
                      className="form-input"
                      value={formData.landArea}
                      onChange={handleChange}
                      placeholder="VD: 100"
                    />
                  </div>
                </div>

                <div className="form-grid-4">
                  <div className="form-field">
                    <label><Bed size={14} /> Số phòng ngủ</label>
                    <input
                      type="number"
                      name="bedrooms"
                      className="form-input"
                      value={formData.bedrooms}
                      onChange={handleChange}
                      min="0"
                      max="20"
                    />
                  </div>

                  <div className="form-field">
                    <label><Bath size={14} /> Số phòng tắm/WC</label>
                    <input
                      type="number"
                      name="bathrooms"
                      className="form-input"
                      value={formData.bathrooms}
                      onChange={handleChange}
                      min="0"
                      max="20"
                    />
                  </div>

                  <div className="form-field">
                    <label><Layers size={14} /> Số tầng</label>
                    <input
                      type="number"
                      name="floors"
                      className="form-input"
                      value={formData.floors}
                      onChange={handleChange}
                      min="1"
                      max="100"
                    />
                  </div>

                  <div className="form-field">
                    <label>Năm xây dựng</label>
                    <input
                      type="number"
                      name="builtYear"
                      className="form-input"
                      value={formData.builtYear}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="form-grid-3">
                  <div className="form-field">
                    <label><Compass size={14} /> Hướng cửa chính</label>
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

                  <div className="form-field">
                    <label><Compass size={14} /> Hướng ban công</label>
                    <select name="balconyDirection" className="form-select" value={formData.balconyDirection} onChange={handleChange}>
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

                  <div className="form-field">
                    <label>Tình trạng nội thất</label>
                    <select name="furnishing" className="form-select" value={formData.furnishing} onChange={handleChange}>
                      <option value="Đầy đủ nội thất">Đầy đủ nội thất cao cấp</option>
                      <option value="Nội thất cơ bản">Nội thất cơ bản liền tường</option>
                      <option value="Nhà thô">Bàn giao thô</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: Vị trí & Pháp lý */}
            {currentStep === 3 && (
              <div className="form-step-content">
                <div className="section-header">
                  <h3><MapPin size={18} color="#ea580c" /> Vị trí địa lý & Pháp lý</h3>
                  <p>Địa chỉ chính xác và tình trạng giấy tờ pháp lý của tài sản.</p>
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
                      placeholder="VD: Quận 2, Quận 7, Cầu Giấy..."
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
                      placeholder="VD: Phường An Phú, Phường Thảo Điền..."
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label>Địa chỉ cụ thể (Số nhà, Tên đường, Tên tòa/dự án) <span className="req-star">*</span></label>
                  <input
                    type="text"
                    name="address"
                    className="form-input"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="VD: Tháp T2, Vinhomes Central Park, 208 Nguyễn Hữu Cảnh"
                  />
                  {errors.address && <div className="validation-error-msg"><AlertTriangle size={12} /> {errors.address}</div>}
                </div>

                <div className="form-grid-2">
                  <div className="form-field">
                    <label><ShieldCheck size={14} /> Tình trạng pháp lý</label>
                    <select name="legalStatus" className="form-select" value={formData.legalStatus} onChange={handleChange}>
                      <option value="Sổ hồng riêng">Sổ hồng riêng chính chủ</option>
                      <option value="Sổ đỏ">Sổ đỏ lâu dài</option>
                      <option value="Hợp đồng mua bán">Hợp đồng mua bán (HĐMB)</option>
                      <option value="Đang chờ cấp sổ">Đang chờ cấp sổ</option>
                    </select>
                  </div>

                  <div className="form-field">
                    <label>Tình trạng sử dụng</label>
                    <select name="propertyCondition" className="form-select" value={formData.propertyCondition} onChange={handleChange}>
                      <option value="Mới 100%">Mới 100% (chưa qua sử dụng)</option>
                      <option value="Đã sử dụng (còn mới)">Đã sử dụng (còn rất mới)</option>
                      <option value="Đang thi công hoàn thiện">Đang thi công hoàn thiện</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 4: Hình ảnh & Panorama 360° */}
            {currentStep === 4 && (
              <div className="form-step-content">
                <div className="section-header">
                  <h3><Camera size={18} color="#ea580c" /> Thư viện ảnh & Virtual Tour 360°</h3>
                  <p>Tải ảnh thực tế và cấu hình tham quan ảo 360° sống động.</p>
                </div>

                {/* Dropzone */}
                <div 
                  className="upload-dropzone"
                  onClick={() => fileInputRef.current && fileInputRef.current.click()}
                >
                  <div className="upload-dropzone-icon">
                    <Upload size={24} />
                  </div>
                  <h4>Bấm để chọn nhiều ảnh hoặc kéo thả vào đây</h4>
                  <p>Hỗ trợ định dạng JPG, PNG, WEBP (Tối đa 15MB/ảnh). Tải lên máy chủ HomeMatch.</p>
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
                  <div style={{ textAlign: 'center', padding: '16px', color: '#ea580c', fontWeight: 600 }}>
                    Đang tải ảnh lên máy chủ, vui lòng đợi...
                  </div>
                )}

                {/* Uploaded Grid */}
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
                          <div key={idx} className={`gallery-thumb-card ${isCover ? 'is-cover' : ''}`}>
                            <img src={img.url} alt={`Property ${idx}`} className="gallery-thumb-img" />
                            {isCover && <span className="cover-badge">Ảnh bìa</span>}
                            <div className="thumb-actions">
                              <button 
                                type="button" 
                                className="thumb-action-btn star" 
                                title="Đặt làm ảnh bìa đại diện" 
                                onClick={() => handleSetCover(img.url)}
                              >
                                <Star size={14} fill={isCover ? '#f59e0b' : 'none'} color="#f59e0b" />
                              </button>
                              <button 
                                type="button" 
                                className="thumb-action-btn delete" 
                                title="Xóa ảnh này" 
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

                {/* Panorama 360 Section */}
                <div style={{ marginTop: '24px', padding: '16px', background: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontWeight: 700, fontSize: '14px', color: '#0f172a' }}>
                      <input 
                        type="checkbox" 
                        name="has360" 
                        checked={formData.has360} 
                        onChange={handleChange} 
                        style={{ width: '16px', height: '16px', accentColor: '#ea580c' }} 
                      />
                      <span>Bật trải nghiệm Chuyến tham quan ảo 360° (Virtual Tour)</span>
                    </label>
                    {formData.has360 && (
                      <span style={{ fontSize: '11px', background: '#38bdf8', color: '#0f172a', fontWeight: 700, padding: '2px 8px', borderRadius: '12px' }}>
                        360° VIEW ACTIVE
                      </span>
                    )}
                  </div>

                  {formData.has360 && (
                    <div className="form-field" style={{ marginBottom: 0 }}>
                      <label>Đường dẫn Panorama 360° (Virtual Tour URL hoặc ảnh 360 Panorama)</label>
                      <input 
                        type="text" 
                        name="virtualTourUrl" 
                        className="form-input" 
                        value={formData.virtualTourUrl} 
                        onChange={handleChange} 
                        placeholder="VD: /images/panorama/livingroom_360.jpg hoặc https://my.matterport.com/show/?m=..." 
                      />
                      <span style={{ fontSize: '11px', color: '#64748b', marginTop: '4px' }}>
                        Nếu để trống, hệ thống sẽ sử dụng bộ sưu tập ảnh góc rộng có sẵn để giả lập 360° Viewer.
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* STEP 5: Tiện ích & Mô tả */}
            {currentStep === 5 && (
              <div className="form-step-content">
                <div className="section-header">
                  <h3><CheckSquare size={18} color="#ea580c" /> Tiện ích & Bài viết mô tả</h3>
                  <p>Mô tả chi tiết và đánh dấu các tiện ích nổi bật của bất động sản.</p>
                </div>

                <div className="form-field">
                  <label>Mô tả chi tiết bất động sản</label>
                  <textarea
                    name="description"
                    className="form-textarea"
                    rows={6}
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Mô tả chi tiết về vị trí, tiện ích nội ngoại khu, tầm nhìn, phong thủy, pháp lý, chính sách thanh toán và hỗ trợ vay..."
                  />
                </div>

                <div className="form-field">
                  <label>Tiện ích & Đặc quyền cư dân (Chọn các mục phù hợp):</label>
                  <div className="amenities-grid">
                    {AVAILABLE_AMENITIES.map(amenity => {
                      const isChecked = formData.amenities.includes(amenity);
                      return (
                        <div
                          key={amenity}
                          className={`amenity-checkbox-label ${isChecked ? 'checked' : ''}`}
                          onClick={() => handleAmenityToggle(amenity)}
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => {}}
                            style={{ accentColor: '#ea580c' }}
                          />
                          <span>{amenity}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 6: Xem trước & Xác nhận */}
            {currentStep === 6 && (
              <div className="form-step-content">
                <div className="section-header">
                  <h3><Sparkles size={18} color="#ea580c" /> Kiểm tra & Hoàn tất đăng tin</h3>
                  <p>Vui lòng rà soát lại toàn bộ dữ liệu trước khi lưu vào hệ thống HomeMatch.</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', background: '#f8fafc', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                  <div>
                    <span style={{ fontSize: '11px', color: '#64748b' }}>Tiêu đề:</span>
                    <div style={{ fontWeight: 700, color: '#0f172a', marginBottom: '8px' }}>{formData.title || 'Chưa có'}</div>

                    <span style={{ fontSize: '11px', color: '#64748b' }}>Loại hình & Giao dịch:</span>
                    <div style={{ fontWeight: 600, color: '#334155', marginBottom: '8px' }}>{formData.type} — {formData.listingType}</div>

                    <span style={{ fontSize: '11px', color: '#64748b' }}>Giá bán & Đơn giá:</span>
                    <div style={{ fontWeight: 800, color: '#ea580c', marginBottom: '8px' }}>{formattedPrice()} ({calculatedUnitPrice() || '—'})</div>

                    <span style={{ fontSize: '11px', color: '#64748b' }}>Địa chỉ:</span>
                    <div style={{ fontWeight: 600, color: '#334155' }}>
                      {formData.address ? `${formData.address}, ${formData.ward ? formData.ward + ', ' : ''}${formData.district ? formData.district + ', ' : ''}${formData.city}` : 'Chưa có địa chỉ'}
                    </div>
                  </div>

                  <div>
                    <span style={{ fontSize: '11px', color: '#64748b' }}>Thông số phòng:</span>
                    <div style={{ fontWeight: 600, color: '#334155', marginBottom: '8px' }}>
                      {formData.bedrooms} PN | {formData.bathrooms} PT | {formData.floors} Tầng | {formData.area} m²
                    </div>

                    <span style={{ fontSize: '11px', color: '#64748b' }}>Pháp lý & Hướng:</span>
                    <div style={{ fontWeight: 600, color: '#334155', marginBottom: '8px' }}>
                      {formData.legalStatus} — Hướng {formData.direction}
                    </div>

                    <span style={{ fontSize: '11px', color: '#64748b' }}>Thư viện hình ảnh:</span>
                    <div style={{ fontWeight: 600, color: '#334155', marginBottom: '8px' }}>
                      {formData.images.length} ảnh đã tải (Có ảnh bìa: {formData.coverImage ? 'Đã chọn' : 'Chưa có'})
                    </div>

                    <span style={{ fontSize: '11px', color: '#64748b' }}>Chế độ 360° Virtual Tour:</span>
                    <div style={{ fontWeight: 700, color: formData.has360 ? '#0284c7' : '#64748b' }}>
                      {formData.has360 ? 'Đang kích hoạt' : 'Không có 360°'}
                    </div>
                  </div>
                </div>

                <div style={{ marginTop: '16px', padding: '12px', background: '#ecfdf5', borderRadius: '8px', border: '1px solid #a7f3d0', color: '#065f46', fontSize: '13px' }}>
                  ✓ Dữ liệu sau khi lưu sẽ đồng bộ trực tiếp vào SQL Server và hiển thị tức thời tại trang <b>Mua nhà</b> (/mua-nha) và <b>Chi tiết nhà</b> (/chi-tiet-nha/:id).
                </div>
              </div>
            )}
          </div>

          {/* Right Preview Pane (Live Card Simulation) */}
          <div className="admin-preview-pane">
            <div className="preview-header-tag">
              <Eye size={14} color="#ea580c" />
              Xem trước hiển thị trực tiếp (Live Card Preview)
            </div>

            <div className="preview-mock-card">
              <div className="preview-mock-img-wrapper">
                <img
                  src={formData.coverImage || (formData.images.length > 0 ? formData.images[0].url : '/images/muanha/nha-1.jpg')}
                  alt="Card Preview"
                  className="preview-mock-img"
                  onError={(e) => { e.target.src = '/images/muanha/nha-1.jpg'; }}
                />
                <span className="preview-tag-badge">{formData.type}</span>
                {formData.has360 && (
                  <span className="preview-360-badge">
                    <RotateCcw size={12} /> 360° VIEW
                  </span>
                )}
              </div>

              <div className="preview-mock-details">
                <div className="preview-mock-price">{formattedPrice()}</div>
                <h4 className="preview-mock-title">
                  {formData.title || 'Tiêu đề bất động sản chưa nhập...'}
                </h4>
                <div className="preview-mock-location">
                  <MapPin size={13} color="#ea580c" />
                  <span>
                    {formData.address ? `${formData.district || ''}, ${formData.city || ''}` : 'TP. Hồ Chí Minh'}
                  </span>
                </div>

                <div className="preview-mock-specs">
                  <span>{formData.bedrooms} PN</span>
                  <span>•</span>
                  <span>{formData.bathrooms} PT</span>
                  <span>•</span>
                  <span>{formData.area || '0'} m²</span>
                </div>
              </div>
            </div>

            <div className="preview-info-box">
              <div style={{ fontWeight: 700, marginBottom: '6px', color: '#0f172a' }}>
                Trạng thái duyệt: <span style={{ color: '#ea580c' }}>{formData.status}</span>
              </div>
              <div style={{ color: '#64748b' }}>
                {formData.status === 'Active' 
                  ? 'Tin sẽ xuất hiện ngay trên trang tìm kiếm và chi tiết sản phẩm cho khách hàng.' 
                  : 'Tin sẽ lưu trong kho chờ duyệt, khách hàng ngoài website sẽ chưa thấy tin này.'}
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

            {currentStep < STEPS.length ? (
              <button type="button" className="footer-btn primary" onClick={handleNext}>
                Tiếp tục <ChevronRight size={16} />
              </button>
            ) : (
              <button 
                type="button" 
                className="footer-btn primary" 
                onClick={handleSubmit} 
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Đang lưu vào hệ thống...' : (property ? 'Lưu thay đổi BĐS' : 'Đăng Bất động sản')}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPropertyFormModal;
