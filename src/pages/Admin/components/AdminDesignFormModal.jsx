import React, { useState, useEffect, useRef } from 'react';
import { 
  X, Check, ChevronRight, ChevronLeft, Upload, Trash2, Star, 
  Eye, Compass, Home, DollarSign, Layers, CheckSquare, 
  Sparkles, AlertTriangle, Image as ImageIcon, Camera, RotateCcw,
  Building, Ruler, Palette, User, Phone, MapPin, Grid, Plus, Edit3
} from 'lucide-react';
import { designService } from '../../../services/designService';
import { architectService } from '../../../services/architectService';
import './AdminPropertyFormModal.css';

const DESIGN_STEPS = [
  { id: 1, label: 'Thông tin & Phong cách' },
  { id: 2, label: 'Thông số & Chi phí' },
  { id: 3, label: 'Kích thước & Mặt bằng' },
  { id: 4, label: 'Hình ảnh & 360°' },
  { id: 5, label: 'Mô tả & Điểm nhấn' },
  { id: 6, label: 'Xem trước & Đăng' },
];

const STYLES_LIST = [
  'Hiện đại',
  'Tân cổ điển',
  'Cổ điển Pháp',
  'Indochine (Đông Dương)',
  'Tối giản (Minimalist)',
  'Địa Trung Hải',
  'Scandinavian (Bắc Âu)',
  'Nhật Bản (Japandi)',
  'Tropical (Nhiệt đới)'
];

const CATEGORIES_LIST = [
  { value: 'nha-pho', label: 'Nhà phố' },
  { value: 'biet-thu', label: 'Biệt thự' },
  { value: 'can-ho', label: 'Căn hộ chung cư' },
  { value: 'nha-vuon', label: 'Nhà vườn / Nghỉ dưỡng' },
  { value: 'shophouse', label: 'Shophouse thương mại' },
  { value: 'noi-that', label: 'Nội thất hoàn thiện' }
];

const AVAILABLE_HIGHLIGHTS = [
  'Tối ưu ánh sáng tự nhiên',
  'Chuẩn phong thủy tài lộc',
  'Tiết kiệm 20% chi phí xây dựng',
  'Giếng trời thông thoáng',
  'Không gian xanh cây cảnh',
  'Bố trí công năng thông minh',
  'Hồ bơi thư giãn',
  'Gara ô tô rộng rãi',
  'Sân thượng ngắm cảnh BBQ',
  'Dễ dàng thi công & hoàn thiện'
];

const PHOTO_CATEGORIES = [
  'Tổng quan',
  'Phối cảnh ngoại thất',
  'Phòng khách',
  'Phòng ngủ',
  'Phòng bếp & Ăn',
  'Mặt bằng kiến trúc',
  'Khuôn viên / Sân vườn'
];

const AdminDesignFormModal = ({ isOpen, onClose, design, onSaveSuccess }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [isDirty, setIsDirty] = useState(false);
  const [errors, setErrors] = useState({});
  const fileInputRef = useRef(null);

  const [architectsList, setArchitectsList] = useState([]);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    category: 'nha-pho',
    style: 'Hiện đại',
    architectId: '',
    authorName: '',
    approvalStatus: 'Approved',
    estimatedCost: '',
    constructionCostEstimate: '',
    area: '',
    landArea: '',
    floors: 3,
    bedrooms: 3,
    bathrooms: 3,
    height: '',
    direction: 'Đông Nam',
    frontage: '',
    depth: '',
    structure: 'Bê tông cốt thép toàn khối',
    roofType: 'Mái bằng BTCT',
    specs: '',
    floorPlans: [
      { id: 'f1', title: 'Mặt bằng tầng 1', area: '100m²', img: '' },
      { id: 'f2', title: 'Mặt bằng tầng 2', area: '100m²', img: '' },
      { id: 'f3', title: 'Mặt bằng tầng 3', area: '80m²', img: '' }
    ],
    rooms: [
      { name: 'Phòng khách', floor: 1 },
      { name: 'Bếp + Phòng ăn', floor: 1 },
      { name: 'Phòng ngủ Master', floor: 2 },
      { name: 'Phòng ngủ 2', floor: 2 },
      { name: 'Phòng thờ', floor: 3 },
      { name: 'Sân phơi / BBQ', floor: 3 }
    ],
    images: [], // array of { url, isPrimary, category }
    coverImage: '',
    has360: false,
    virtualTourUrl: '',
    description: '',
    highlights: ['Tối ưu ánh sáng tự nhiên', 'Chuẩn phong thủy tài lộc', 'Bố trí công năng thông minh'],
    tags: ['Hiện đại', 'Bán chạy'],
    contactName: 'Ban Quản Trị HomeMatch',
    contactPhone: '0901 234 567'
  });

  // Load Architects
  useEffect(() => {
    const fetchArchitects = async () => {
      try {
        const data = await architectService.getAllArchitectsAdmin();
        if (data && Array.isArray(data)) {
          setArchitectsList(data);
        }
      } catch (err) {
        console.warn('Could not load architects list:', err);
      }
    };
    if (isOpen) {
      fetchArchitects();
    }
  }, [isOpen]);

  // Prepopulate when editing or reset when adding
  useEffect(() => {
    if (!isOpen) return;

    if (design) {
      // Parse images
      let imgList = [];
      if (design.imageGallery && design.imageGallery.length > 0) {
        imgList = design.imageGallery.map(img => ({
          url: img.ImageUrl,
          isPrimary: !!img.IsPrimary,
          category: img.Category || 'Tổng quan'
        }));
      } else if (design.images && design.images.length > 0) {
        imgList = design.images.map((url, idx) => ({
          url: typeof url === 'string' ? url : url.url,
          isPrimary: idx === 0,
          category: 'Tổng quan'
        }));
      } else if (design.Image || design.img) {
        imgList = [{ url: design.Image || design.img, isPrimary: true, category: 'Tổng quan' }];
      }

      const cover = design.Image || design.img || (imgList.length > 0 ? imgList[0].url : '');

      // Parse floorPlans
      let fPlans = [
        { id: 'f1', title: 'Mặt bằng tầng 1', area: '100m²', img: '' },
        { id: 'f2', title: 'Mặt bằng tầng 2', area: '100m²', img: '' }
      ];
      if (design.FloorPlans) {
        fPlans = typeof design.FloorPlans === 'string' ? JSON.parse(design.FloorPlans) : design.FloorPlans;
      } else if (design.floorPlans) {
        fPlans = design.floorPlans;
      }

      // Parse rooms
      let parsedRooms = [
        { name: 'Phòng khách', floor: 1 },
        { name: 'Bếp + Phòng ăn', floor: 1 }
      ];
      if (design.Rooms) {
        parsedRooms = typeof design.Rooms === 'string' ? JSON.parse(design.Rooms) : design.Rooms;
      } else if (design.rooms) {
        parsedRooms = design.rooms;
      }

      // Parse tags
      let parsedTags = ['Hiện đại', 'Bán chạy'];
      if (design.Tags) {
        try {
          parsedTags = typeof design.Tags === 'string' ? JSON.parse(design.Tags) : design.Tags;
        } catch(e) {
          parsedTags = [design.Tags];
        }
      } else if (design.tags) {
        parsedTags = design.tags;
      }

      setFormData({
        title: design.Title || design.title || '',
        category: design.Category || design.category || 'nha-pho',
        style: design.Style || design.style || 'Hiện đại',
        architectId: design.ArchitectId || (design.architectId ? design.architectId.replace(/\D/g, '') : '') || '',
        authorName: design.AuthorName || design.authorName || '',
        approvalStatus: design.ApprovalStatus || 'Approved',
        estimatedCost: design.EstimatedCost || design.priceVal || '',
        constructionCostEstimate: design.ConstructionCostEstimate || '',
        area: design.Area || design.area || '',
        landArea: design.LandArea || '',
        floors: design.Floors || design.floors || 3,
        bedrooms: design.Bedrooms || design.bedrooms || 3,
        bathrooms: design.Bathrooms || design.bathrooms || 3,
        height: design.Height || '',
        direction: design.Direction || design.direction || 'Đông Nam',
        frontage: design.Frontage || design.frontage || '',
        depth: design.Depth || design.depth || '',
        structure: design.Structure || 'Bê tông cốt thép toàn khối',
        roofType: design.RoofType || 'Mái bằng BTCT',
        specs: design.Specs || design.specs || '',
        floorPlans: fPlans,
        rooms: parsedRooms,
        images: imgList,
        coverImage: cover,
        has360: !!design.Has360 || !!(design.virtualTour && design.virtualTour.enabled),
        virtualTourUrl: design.VirtualTourUrl || '',
        description: design.Description || design.description || '',
        highlights: ['Tối ưu ánh sáng tự nhiên', 'Chuẩn phong thủy tài lộc', 'Bố trí công năng thông minh'],
        tags: Array.isArray(parsedTags) ? parsedTags : ['Hiện đại', 'Bán chạy'],
        contactName: 'Ban Quản Trị HomeMatch',
        contactPhone: '0901 234 567'
      });
      setCurrentStep(1);
      setIsDirty(false);
      setErrors({});
    } else {
      // Default new design template
      setFormData({
        title: '',
        category: 'nha-pho',
        style: 'Hiện đại',
        architectId: '',
        authorName: '',
        approvalStatus: 'Approved',
        estimatedCost: 15000000,
        constructionCostEstimate: 1200000000,
        area: 120,
        landArea: 100,
        floors: 3,
        bedrooms: 4,
        bathrooms: 3,
        height: 12.5,
        direction: 'Đông Nam',
        frontage: 5,
        depth: 20,
        structure: 'Bê tông cốt thép toàn khối',
        roofType: 'Mái bằng BTCT',
        specs: '3 tầng • 4 phòng ngủ • 120m²',
        floorPlans: [
          { id: 'f1', title: 'Mặt bằng tầng 1', area: '100m²', img: '/images/thiet-ke/floorplan/modern-024-1.jpg' },
          { id: 'f2', title: 'Mặt bằng tầng 2', area: '100m²', img: '/images/thiet-ke/floorplan/modern-024-2.jpg' },
          { id: 'f3', title: 'Mặt bằng tầng 3', area: '80m²', img: '/images/thiet-ke/floorplan/modern-024-3.jpg' }
        ],
        rooms: [
          { name: 'Phòng khách', floor: 1 },
          { name: 'Bếp + Phòng ăn', floor: 1 },
          { name: 'Phòng ngủ 1', floor: 2 },
          { name: 'Phòng ngủ 2', floor: 2 },
          { name: 'Phòng ngủ Master', floor: 2 },
          { name: 'Phòng thờ', floor: 3 },
          { name: 'Sân thượng BBQ', floor: 3 }
        ],
        images: [
          { url: '/images/thiet-ke/design-1.jpg', isPrimary: true, category: 'Phối cảnh ngoại thất' },
          { url: '/images/thiet-ke/design-2.jpg', isPrimary: false, category: 'Phòng khách' }
        ],
        coverImage: '/images/thiet-ke/design-1.jpg',
        has360: false,
        virtualTourUrl: '',
        description: 'Mẫu thiết kế nhà hiện đại kiến trúc mở, tận dụng tối đa ánh sáng và gió tự nhiên, công năng thông minh tối ưu diện tích sinh hoạt cho gia đình.',
        highlights: ['Tối ưu ánh sáng tự nhiên', 'Chuẩn phong thủy tài lộc', 'Bố trí công năng thông minh'],
        tags: ['Hiện đại', 'Bán chạy', 'Mới'],
        contactName: 'Ban Quản Trị HomeMatch',
        contactPhone: '0901 234 567'
      });
      setCurrentStep(1);
      setIsDirty(false);
      setErrors({});
    }
  }, [design, isOpen]);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setIsDirty(true);
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  // Step Validation
  const validateStep = (step) => {
    const errs = {};
    if (step === 1) {
      if (!formData.title || formData.title.trim().length < 5) {
        errs.title = 'Tiêu đề thiết kế phải từ 5 ký tự trở lên';
      }
      if (!formData.category) errs.category = 'Vui lòng chọn loại hình công trình';
      if (!formData.style) errs.style = 'Vui lòng chọn phong cách thiết kế';
    } else if (step === 2) {
      if (!formData.estimatedCost || Number(formData.estimatedCost) <= 0) {
        errs.estimatedCost = 'Vui lòng nhập giá hồ sơ thiết kế hợp lệ';
      }
      if (!formData.area || Number(formData.area) <= 0) {
        errs.area = 'Vui lòng nhập diện tích sàn xây dựng';
      }
    } else if (step === 4) {
      if (!formData.images || formData.images.length === 0) {
        errs.images = 'Vui lòng tải lên ít nhất 1 hình ảnh thiết kế';
      }
    } else if (step === 5) {
      if (!formData.description || formData.description.trim().length < 15) {
        errs.description = 'Mô tả thiết kế nên chi tiết từ 15 ký tự trở lên';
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

  // Image Upload Handlers
  const handleFileUpload = async (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    try {
      const uploadedUrls = await designService.uploadImages(files, 'design');
      if (uploadedUrls && uploadedUrls.length > 0) {
        const newImages = uploadedUrls.map((url, idx) => ({
          url,
          isPrimary: formData.images.length === 0 && idx === 0,
          category: 'Phối cảnh ngoại thất'
        }));

        setFormData(prev => {
          const combined = [...prev.images, ...newImages];
          return {
            ...prev,
            images: combined,
            coverImage: prev.coverImage || combined[0].url
          };
        });
        setIsDirty(true);
      }
    } catch (err) {
      alert('Tải ảnh thất bại: ' + err.message);
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleAddUrlImage = () => {
    const url = prompt('Nhập đường dẫn URL hình ảnh:');
    if (url && url.trim()) {
      const newImg = {
        url: url.trim(),
        isPrimary: formData.images.length === 0,
        category: 'Tổng quan'
      };
      setFormData(prev => {
        const combined = [...prev.images, newImg];
        return {
          ...prev,
          images: combined,
          coverImage: prev.coverImage || combined[0].url
        };
      });
      setIsDirty(true);
    }
  };

  const handleSetPrimaryImage = (index) => {
    setFormData(prev => {
      const updated = prev.images.map((img, i) => ({
        ...img,
        isPrimary: i === index
      }));
      return {
        ...prev,
        images: updated,
        coverImage: updated[index].url
      };
    });
    setIsDirty(true);
  };

  const handleRemoveImage = (index) => {
    setFormData(prev => {
      const updated = prev.images.filter((_, i) => i !== index);
      let newCover = prev.coverImage;
      if (prev.images[index]?.isPrimary && updated.length > 0) {
        updated[0].isPrimary = true;
        newCover = updated[0].url;
      } else if (updated.length === 0) {
        newCover = '';
      }
      return {
        ...prev,
        images: updated,
        coverImage: newCover
      };
    });
    setIsDirty(true);
  };

  const handleChangeImageCategory = (index, cat) => {
    setFormData(prev => {
      const updated = [...prev.images];
      updated[index].category = cat;
      return { ...prev, images: updated };
    });
    setIsDirty(true);
  };

  // Rooms and Floor Plans Handlers
  const handleAddRoom = () => {
    const name = prompt('Nhập tên phòng công năng (VD: Phòng xem phim, Phòng đọc sách):');
    if (name && name.trim()) {
      setFormData(prev => ({
        ...prev,
        rooms: [...prev.rooms, { name: name.trim(), floor: 1 }]
      }));
      setIsDirty(true);
    }
  };

  const handleRemoveRoom = (index) => {
    setFormData(prev => ({
      ...prev,
      rooms: prev.rooms.filter((_, i) => i !== index)
    }));
    setIsDirty(true);
  };

  const handleAddFloorPlan = () => {
    const floorNum = formData.floorPlans.length + 1;
    setFormData(prev => ({
      ...prev,
      floorPlans: [
        ...prev.floorPlans,
        { id: `f${floorNum}`, title: `Mặt bằng tầng ${floorNum}`, area: '80m²', img: '' }
      ]
    }));
    setIsDirty(true);
  };

  const handleRemoveFloorPlan = (index) => {
    setFormData(prev => ({
      ...prev,
      floorPlans: prev.floorPlans.filter((_, i) => i !== index)
    }));
    setIsDirty(true);
  };

  const handleFloorPlanChange = (index, field, val) => {
    setFormData(prev => {
      const updated = [...prev.floorPlans];
      updated[index][field] = val;
      return { ...prev, floorPlans: updated };
    });
    setIsDirty(true);
  };

  // Highlights and Tags toggle
  const toggleHighlight = (item) => {
    setFormData(prev => {
      const exists = prev.highlights.includes(item);
      const updated = exists 
        ? prev.highlights.filter(h => h !== item) 
        : [...prev.highlights, item];
      return { ...prev, highlights: updated };
    });
    setIsDirty(true);
  };

  const handleAddTag = (tag) => {
    if (!formData.tags.includes(tag)) {
      setFormData(prev => ({ ...prev, tags: [...prev.tags, tag] }));
      setIsDirty(true);
    }
  };

  const handleRemoveTag = (tag) => {
    setFormData(prev => ({ ...prev, tags: prev.tags.filter(t => t !== tag) }));
    setIsDirty(true);
  };

  // Submit Handler
  const handleSubmit = async () => {
    // Validate all critical steps
    for (let s = 1; s <= 5; s++) {
      if (!validateStep(s)) {
        setCurrentStep(s);
        return;
      }
    }

    setIsSubmitting(true);
    try {
      const payload = {
        title: formData.title,
        category: formData.category,
        style: formData.style,
        architectId: formData.architectId ? Number(formData.architectId) : null,
        approvalStatus: formData.approvalStatus || 'Approved',
        estimatedCost: formData.estimatedCost ? parseFloat(formData.estimatedCost) : 0,
        area: formData.area ? parseFloat(formData.area) : null,
        floors: formData.floors ? parseInt(formData.floors, 10) : 1,
        bedrooms: formData.bedrooms ? parseInt(formData.bedrooms, 10) : 1,
        bathrooms: formData.bathrooms ? parseInt(formData.bathrooms, 10) : 1,
        frontage: formData.frontage ? parseFloat(formData.frontage) : null,
        depth: formData.depth ? parseFloat(formData.depth) : null,
        height: formData.height ? parseFloat(formData.height) : null,
        direction: formData.direction,
        structure: formData.structure,
        roofType: formData.roofType,
        specs: formData.specs || `${formData.floors} tầng • ${formData.bedrooms} phòng ngủ • ${formData.area}m²`,
        description: formData.description,
        floorPlans: formData.floorPlans,
        rooms: formData.rooms,
        specifications: [
          { label: 'Diện tích xây dựng', value: `${formData.area || 100} m²` },
          { label: 'Mặt tiền', value: `${formData.frontage || 5} m` },
          { label: 'Chiều sâu', value: `${formData.depth || 20} m` },
          { label: 'Số tầng', value: `${formData.floors || 3} tầng` },
          { label: 'Hướng nhà', value: formData.direction || 'Đông Nam' },
          { label: 'Kết cấu', value: formData.structure || 'Bê tông cốt thép' },
          { label: 'Mái', value: formData.roofType || 'Mái bằng' }
        ],
        image: formData.coverImage,
        images: formData.images,
        virtualTourUrl: formData.virtualTourUrl,
        has360: formData.has360,
        tags: formData.tags,
        status: 'Active'
      };

      if (design && (design.DesignId || design.id)) {
        const id = design.DesignId || design.id;
        await designService.updateDesign(id, payload);
        alert('Cập nhật mẫu thiết kế thành công!');
      } else {
        await designService.addDesign(payload);
        alert('Thêm mới mẫu thiết kế thành công!');
      }

      onSaveSuccess();
      onClose();
    } catch (err) {
      alert('Lưu thiết kế thất bại: ' + err.message);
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
        
        {/* Header */}
        <div className="admin-large-modal-header">
          <div className="header-title-group">
            <h2>
              <Palette size={22} color="#f59e0b" />
              {design ? 'Chỉnh sửa Mẫu Thiết Kế Kiến Trúc' : 'Thêm Mới Mẫu Thiết Kế Kiến Trúc'}
            </h2>
            <p>Điền đầy đủ thông số hồ sơ thiết kế, bản vẽ kiến trúc, ảnh 3D và tour 360° thực tế.</p>
          </div>
          <div className="header-actions">
            <button className="close-btn-round" onClick={handleCloseConfirm} title="Đóng">
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Stepper Navigation */}
        <div className="admin-stepper-bar">
          {DESIGN_STEPS.map((step) => {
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

        {/* Step Body */}
        <div className="admin-large-modal-body">
          
          {/* STEP 1: Basic Info & Style */}
          {currentStep === 1 && (
            <div className="form-step-content">
              <h3 className="section-title">
                <Building size={18} /> 1. Thông tin cơ bản & Phong cách kiến trúc
              </h3>

              <div className="form-group mb-4">
                <label className="form-label required">Tên / Tiêu đề mẫu thiết kế</label>
                <input 
                  type="text" 
                  className={`form-input ${errors.title ? 'is-invalid' : ''}`}
                  placeholder="Ví dụ: Thiết kế biệt thự tân cổ điển 3 tầng mái Mansard sang trọng"
                  value={formData.title}
                  onChange={(e) => handleChange('title', e.target.value)}
                />
                {errors.title && <span className="field-error">{errors.title}</span>}
              </div>

              <div className="form-grid-3">
                <div className="form-group">
                  <label className="form-label required">Loại hình công trình</label>
                  <select 
                    className="form-select"
                    value={formData.category}
                    onChange={(e) => handleChange('category', e.target.value)}
                  >
                    {CATEGORIES_LIST.map(c => (
                      <option key={c.value} value={c.value}>{c.label}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label required">Phong cách thiết kế</label>
                  <select 
                    className="form-select"
                    value={formData.style}
                    onChange={(e) => handleChange('style', e.target.value)}
                  >
                    {STYLES_LIST.map(st => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Kiến trúc sư chủ trì</label>
                  <select 
                    className="form-select"
                    value={formData.architectId}
                    onChange={(e) => handleChange('architectId', e.target.value)}
                  >
                    <option value="">-- Mặc định (Admin / HomeMatch Studio) --</option>
                    {architectsList.map(arc => (
                      <option key={arc.ArchitectId || arc.UserId} value={arc.ArchitectId || arc.UserId}>
                        {arc.Name || arc.FullName} ({arc.Email || 'KTS'})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-grid-2 mt-4">
                <div className="form-group">
                  <label className="form-label">Trạng thái phê duyệt</label>
                  <select 
                    className="form-select"
                    value={formData.approvalStatus}
                    onChange={(e) => handleChange('approvalStatus', e.target.value)}
                  >
                    <option value="Approved">Đã duyệt (Approved - Hiển thị công khai)</option>
                    <option value="Pending">Chờ duyệt (Pending)</option>
                    <option value="Rejected">Từ chối (Rejected)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Thẻ gắn nhãn (Tags)</label>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
                    {formData.tags.map(tag => (
                      <span key={tag} className="amenity-chip selected" style={{ padding: '4px 10px', fontSize: '12px' }}>
                        {tag} <X size={12} style={{ cursor: 'pointer', marginLeft: '4px' }} onClick={() => handleRemoveTag(tag)} />
                      </span>
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    {['Bán chạy', 'Mới nhất', 'Xu hướng 2026', 'Tiết kiệm', 'Sinh thái', 'Nội thất cao cấp'].map(quickTag => (
                      <button 
                        key={quickTag} 
                        type="button" 
                        className="btn-secondary" 
                        style={{ padding: '3px 8px', fontSize: '11px' }}
                        onClick={() => handleAddTag(quickTag)}
                      >
                        + {quickTag}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Specs & Estimated Cost */}
          {currentStep === 2 && (
            <div className="form-step-content">
              <h3 className="section-title">
                <DollarSign size={18} /> 2. Thông số kỹ thuật & Chi phí hồ sơ thiết kế
              </h3>

              <div className="form-grid-2">
                <div className="form-group">
                  <label className="form-label required">Giá gói hồ sơ thiết kế (VNĐ)</label>
                  <input 
                    type="number" 
                    className={`form-input ${errors.estimatedCost ? 'is-invalid' : ''}`}
                    placeholder="VD: 15000000"
                    value={formData.estimatedCost}
                    onChange={(e) => handleChange('estimatedCost', e.target.value)}
                  />
                  <div className="price-helper-text" style={{ fontSize: '12px', color: '#10b981', marginTop: '4px', fontWeight: 600 }}>
                    {formatPriceVND(formData.estimatedCost)}
                  </div>
                  {errors.estimatedCost && <span className="field-error">{errors.estimatedCost}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label">Ước tính chi phí xây dựng hoàn thiện (VNĐ)</label>
                  <input 
                    type="number" 
                    className="form-input"
                    placeholder="VD: 1500000000"
                    value={formData.constructionCostEstimate}
                    onChange={(e) => handleChange('constructionCostEstimate', e.target.value)}
                  />
                  <div className="price-helper-text" style={{ fontSize: '12px', color: '#6366f1', marginTop: '4px', fontWeight: 600 }}>
                    {formatPriceVND(formData.constructionCostEstimate)}
                  </div>
                </div>
              </div>

              <div className="form-grid-4 mt-4">
                <div className="form-group">
                  <label className="form-label required">Diện tích xây dựng (m²)</label>
                  <input 
                    type="number" 
                    className={`form-input ${errors.area ? 'is-invalid' : ''}`}
                    placeholder="VD: 120"
                    value={formData.area}
                    onChange={(e) => handleChange('area', e.target.value)}
                  />
                  {errors.area && <span className="field-error">{errors.area}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label">Số tầng</label>
                  <input 
                    type="number" 
                    min="1"
                    className="form-input"
                    value={formData.floors}
                    onChange={(e) => handleChange('floors', e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Số phòng ngủ</label>
                  <input 
                    type="number" 
                    min="1"
                    className="form-input"
                    value={formData.bedrooms}
                    onChange={(e) => handleChange('bedrooms', e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Số phòng vệ sinh (WC)</label>
                  <input 
                    type="number" 
                    min="1"
                    className="form-input"
                    value={formData.bathrooms}
                    onChange={(e) => handleChange('bathrooms', e.target.value)}
                  />
                </div>
              </div>

              <div className="form-grid-3 mt-4">
                <div className="form-group">
                  <label className="form-label">Chiều cao công trình (m)</label>
                  <input 
                    type="number" 
                    step="0.1"
                    className="form-input"
                    placeholder="VD: 12.5"
                    value={formData.height}
                    onChange={(e) => handleChange('height', e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Hướng nhà phong thủy</label>
                  <select 
                    className="form-select"
                    value={formData.direction}
                    onChange={(e) => handleChange('direction', e.target.value)}
                  >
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

                <div className="form-group">
                  <label className="form-label">Tóm tắt thông số ngắn gọn</label>
                  <input 
                    type="text" 
                    className="form-input"
                    placeholder="VD: 3 tầng • 4 phòng ngủ • 120m²"
                    value={formData.specs}
                    onChange={(e) => handleChange('specs', e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Dimensions, Structure & Floor Plans */}
          {currentStep === 3 && (
            <div className="form-step-content">
              <h3 className="section-title">
                <Ruler size={18} /> 3. Kích thước đất, Kết cấu & Bố trí mặt bằng
              </h3>

              <div className="form-grid-4">
                <div className="form-group">
                  <label className="form-label">Mặt tiền tối thiểu (m)</label>
                  <input 
                    type="number" 
                    step="0.1"
                    className="form-input"
                    placeholder="VD: 5"
                    value={formData.frontage}
                    onChange={(e) => handleChange('frontage', e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Chiều sâu tối thiểu (m)</label>
                  <input 
                    type="number" 
                    step="0.1"
                    className="form-input"
                    placeholder="VD: 20"
                    value={formData.depth}
                    onChange={(e) => handleChange('depth', e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Kết cấu chịu lực</label>
                  <input 
                    type="text" 
                    className="form-input"
                    placeholder="VD: Bê tông cốt thép toàn khối"
                    value={formData.structure}
                    onChange={(e) => handleChange('structure', e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Loại mái công trình</label>
                  <input 
                    type="text" 
                    className="form-input"
                    placeholder="VD: Mái bằng BTCT, Mái Thái, Mái Nhật"
                    value={formData.roofType}
                    onChange={(e) => handleChange('roofType', e.target.value)}
                  />
                </div>
              </div>

              {/* Functional Rooms */}
              <div className="form-group mt-5">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <label className="form-label font-bold" style={{ margin: 0 }}>
                    Danh sách phòng chức năng & bố cục các tầng ({formData.rooms.length} phòng)
                  </label>
                  <button type="button" className="btn-secondary" style={{ padding: '4px 10px', fontSize: '12px' }} onClick={handleAddRoom}>
                    + Thêm phòng chức năng
                  </button>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {formData.rooms.map((room, idx) => (
                    <div key={idx} style={{ background: '#f1f5f9', padding: '6px 12px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' }}>
                      <span className="font-semibold text-slate-800">{room.name}</span>
                      <span style={{ fontSize: '11px', background: '#e2e8f0', padding: '2px 6px', borderRadius: '4px' }}>
                        Tầng {room.floor}
                      </span>
                      <X size={14} color="#ef4444" style={{ cursor: 'pointer' }} onClick={() => handleRemoveRoom(idx)} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Floor Plans */}
              <div className="form-group mt-6">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                  <label className="form-label font-bold" style={{ margin: 0 }}>
                    Bản vẽ mặt bằng từng tầng ({formData.floorPlans.length} tầng)
                  </label>
                  <button type="button" className="btn-secondary" style={{ padding: '4px 10px', fontSize: '12px' }} onClick={handleAddFloorPlan}>
                    + Thêm mặt bằng tầng
                  </button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {formData.floorPlans.map((fp, idx) => (
                    <div key={fp.id || idx} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 3fr auto', gap: '10px', alignItems: 'center', background: '#f8fafc', padding: '10px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                      <input 
                        type="text" 
                        className="form-input" 
                        placeholder="Tên tầng (VD: Mặt bằng tầng 1)"
                        value={fp.title}
                        onChange={(e) => handleFloorPlanChange(idx, 'title', e.target.value)}
                      />
                      <input 
                        type="text" 
                        className="form-input" 
                        placeholder="Diện tích (VD: 100m²)"
                        value={fp.area}
                        onChange={(e) => handleFloorPlanChange(idx, 'area', e.target.value)}
                      />
                      <input 
                        type="text" 
                        className="form-input" 
                        placeholder="URL ảnh mặt bằng (VD: /images/thiet-ke/floorplan/fp-1.jpg)"
                        value={fp.img}
                        onChange={(e) => handleFloorPlanChange(idx, 'img', e.target.value)}
                      />
                      <button 
                        type="button" 
                        style={{ border: 'none', background: 'transparent', color: '#ef4444', cursor: 'pointer', padding: '6px' }}
                        onClick={() => handleRemoveFloorPlan(idx)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Media Gallery & 360 Tour */}
          {currentStep === 4 && (
            <div className="form-step-content">
              <h3 className="section-title">
                <ImageIcon size={18} /> 4. Thư viện hình ảnh 3D & Tour thực tế ảo 360°
              </h3>

              {/* Upload Action Bar */}
              <div style={{ display: 'flex', gap: '12px', marginBottom: '16px', flexWrap: 'wrap' }}>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  multiple 
                  accept="image/*" 
                  style={{ display: 'none' }}
                  onChange={handleFileUpload}
                />
                <button 
                  type="button" 
                  className="btn-primary" 
                  style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 18px' }}
                  onClick={() => fileInputRef.current && fileInputRef.current.click()}
                  disabled={uploading}
                >
                  <Upload size={16} /> {uploading ? 'Đang tải ảnh...' : 'Tải ảnh từ máy tính (Nhiều ảnh)'}
                </button>
                <button 
                  type="button" 
                  className="btn-secondary" 
                  style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 18px' }}
                  onClick={handleAddUrlImage}
                >
                  <Plus size={16} /> Thêm ảnh qua URL trực tiếp
                </button>
              </div>

              {errors.images && <div className="field-error mb-3">{errors.images}</div>}

              {/* Gallery Grid */}
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', 
                gap: '14px',
                maxHeight: '340px',
                overflowY: 'auto',
                padding: '4px',
                marginBottom: '20px'
              }}>
                {formData.images.length === 0 ? (
                  <div style={{ gridColumn: '1 / -1', padding: '40px', textAlign: 'center', background: '#f8fafc', borderRadius: '12px', border: '2px dashed #cbd5e1' }}>
                    <Camera size={36} color="#94a3b8" style={{ margin: '0 auto 10px auto' }} />
                    <p style={{ margin: 0, color: '#64748b' }}>Chưa có hình ảnh nào. Hãy nhấn "Tải ảnh" hoặc thêm URL ở trên.</p>
                  </div>
                ) : (
                  formData.images.map((img, idx) => (
                    <div 
                      key={idx} 
                      style={{ 
                        border: img.isPrimary ? '2px solid #f59e0b' : '1px solid #e2e8f0', 
                        borderRadius: '10px', 
                        overflow: 'hidden',
                        background: '#ffffff',
                        position: 'relative'
                      }}
                    >
                      <div style={{ height: '140px', position: 'relative', background: '#f1f5f9' }}>
                        <img 
                          src={img.url} 
                          alt={`Design ${idx}`} 
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          onError={(e) => { e.target.src = '/images/thiet-ke/design-1.jpg'; }}
                        />
                        {img.isPrimary && (
                          <span style={{ 
                            position: 'absolute', 
                            top: '8px', 
                            left: '8px', 
                            background: '#f59e0b', 
                            color: '#ffffff', 
                            fontSize: '11px', 
                            fontWeight: 700, 
                            padding: '2px 8px', 
                            borderRadius: '4px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px'
                          }}>
                            <Star size={12} fill="#ffffff" /> Ảnh đại diện
                          </span>
                        )}
                        <button 
                          type="button" 
                          onClick={() => handleRemoveImage(idx)}
                          style={{ 
                            position: 'absolute', 
                            top: '8px', 
                            right: '8px', 
                            background: 'rgba(239, 68, 68, 0.9)', 
                            color: '#ffffff', 
                            border: 'none', 
                            borderRadius: '50%', 
                            width: '26px', 
                            height: '26px', 
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}
                          title="Xóa ảnh"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>

                      <div style={{ padding: '8px 10px' }}>
                        <select 
                          style={{ width: '100%', padding: '5px 8px', fontSize: '11px', borderRadius: '6px', border: '1px solid #cbd5e1', marginBottom: '6px' }}
                          value={img.category || 'Tổng quan'}
                          onChange={(e) => handleChangeImageCategory(idx, e.target.value)}
                        >
                          {PHOTO_CATEGORIES.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                          ))}
                        </select>
                        {!img.isPrimary && (
                          <button 
                            type="button"
                            onClick={() => handleSetPrimaryImage(idx)}
                            style={{ width: '100%', padding: '4px 6px', fontSize: '11px', border: '1px solid #e2e8f0', background: '#f8fafc', borderRadius: '4px', cursor: 'pointer', color: '#475569' }}
                          >
                            Đặt làm ảnh bìa
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* 360 View Tour Configuration */}
              <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                  <input 
                    type="checkbox" 
                    id="has360Check"
                    checked={formData.has360}
                    onChange={(e) => handleChange('has360', e.target.checked)}
                    style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                  />
                  <label htmlFor="has360Check" style={{ fontWeight: 600, color: '#1e293b', cursor: 'pointer', fontSize: '14px' }}>
                    Kích hoạt chế độ xem 360° Panorama / Tour 3D VR
                  </label>
                </div>

                {formData.has360 && (
                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Đường dẫn URL ảnh Panorama 360° hoặc Matterport 3D Tour</label>
                    <input 
                      type="text" 
                      className="form-input"
                      placeholder="VD: /images/360/living-room-360.jpg hoặc https://my.matterport.com/show/?m=..."
                      value={formData.virtualTourUrl}
                      onChange={(e) => handleChange('virtualTourUrl', e.target.value)}
                    />
                    <small style={{ color: '#64748b', fontSize: '11px', display: 'block', marginTop: '4px' }}>
                      Hệ thống sẽ render trực tiếp chế độ tương tác xoay 360° trên trang chi tiết mẫu thiết kế.
                    </small>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* STEP 5: Description & Highlights */}
          {currentStep === 5 && (
            <div className="form-step-content">
              <h3 className="section-title">
                <Sparkles size={18} /> 5. Mô tả chi tiết & Điểm nhấn thiết kế
              </h3>

              <div className="form-group mb-4">
                <label className="form-label required">Mô tả chi tiết giải pháp thiết kế</label>
                <textarea 
                  rows={5}
                  className={`form-textarea ${errors.description ? 'is-invalid' : ''}`}
                  placeholder="Mô tả chi tiết về ý tưởng kiến trúc, giải pháp lấy sáng, hướng gió, cách bài trí nội thất..."
                  value={formData.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                />
                {errors.description && <span className="field-error">{errors.description}</span>}
              </div>

              <div className="form-group mb-4">
                <label className="form-label font-semibold">Ưu điểm & Điểm nhấn kiến trúc nổi bật</label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '6px' }}>
                  {AVAILABLE_HIGHLIGHTS.map(hl => {
                    const isSelected = formData.highlights.includes(hl);
                    return (
                      <button
                        key={hl}
                        type="button"
                        onClick={() => toggleHighlight(hl)}
                        style={{
                          padding: '6px 12px',
                          borderRadius: '8px',
                          fontSize: '13px',
                          cursor: 'pointer',
                          border: isSelected ? '1px solid #10b981' : '1px solid #cbd5e1',
                          background: isSelected ? '#ecfdf5' : '#ffffff',
                          color: isSelected ? '#065f46' : '#475569',
                          fontWeight: isSelected ? 600 : 400,
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px'
                        }}
                      >
                        {isSelected && <Check size={14} color="#10b981" />} {hl}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label className="form-label">Người / Đơn vị liên hệ tư vấn</label>
                  <input 
                    type="text" 
                    className="form-input"
                    value={formData.contactName}
                    onChange={(e) => handleChange('contactName', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Hotline tư vấn</label>
                  <input 
                    type="text" 
                    className="form-input"
                    value={formData.contactPhone}
                    onChange={(e) => handleChange('contactPhone', e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 6: Accurate Live Preview & Publish */}
          {currentStep === 6 && (
            <div className="form-step-content">
              <h3 className="section-title">
                <Eye size={18} /> 6. Xem trước thiết kế thực tế & Xuất bản
              </h3>

              <div style={{ display: 'grid', gridTemplateColumns: '380px 1fr', gap: '24px', alignItems: 'start' }}>
                
                {/* Live Card Preview (Exact Homepage / Design List Card) */}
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
                    <div style={{ height: '220px', position: 'relative', background: '#e2e8f0' }}>
                      <img 
                        src={formData.coverImage || '/images/thiet-ke/design-1.jpg'} 
                        alt={formData.title} 
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        onError={(e) => { e.target.src = '/images/thiet-ke/design-1.jpg'; }}
                      />
                      <span style={{ 
                        position: 'absolute', 
                        top: '12px', 
                        left: '12px', 
                        background: 'rgba(15, 23, 42, 0.8)', 
                        color: '#ffffff', 
                        fontSize: '11px', 
                        padding: '4px 10px', 
                        borderRadius: '20px', 
                        backdropFilter: 'blur(4px)' 
                      }}>
                        {formData.style}
                      </span>
                      {formData.has360 && (
                        <span style={{ 
                          position: 'absolute', 
                          top: '12px', 
                          right: '12px', 
                          background: '#10b981', 
                          color: '#ffffff', 
                          fontSize: '11px', 
                          fontWeight: 700, 
                          padding: '4px 10px', 
                          borderRadius: '20px' 
                        }}>
                          360° TOUR
                        </span>
                      )}
                    </div>
                    <div style={{ padding: '16px' }}>
                      <h4 style={{ margin: '0 0 6px 0', fontSize: '16px', fontWeight: 700, color: '#0f172a', lineHeight: 1.4 }}>
                        {formData.title || 'Tiêu đề mẫu thiết kế'}
                      </h4>
                      <p style={{ margin: '0 0 12px 0', fontSize: '13px', color: '#64748b' }}>
                        {formData.specs || `${formData.floors} tầng • ${formData.bedrooms} phòng ngủ • ${formData.area}m²`}
                      </p>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #f1f5f9', paddingTop: '12px' }}>
                        <div>
                          <div style={{ fontSize: '11px', color: '#94a3b8' }}>Giá hồ sơ:</div>
                          <div style={{ fontSize: '16px', fontWeight: 700, color: '#059669' }}>
                            {formatPriceVND(formData.estimatedCost)}
                          </div>
                        </div>
                        <span style={{ 
                          fontSize: '12px', 
                          padding: '4px 10px', 
                          borderRadius: '6px', 
                          background: '#fef3c7', 
                          color: '#b45309', 
                          fontWeight: 600 
                        }}>
                          {formData.approvalStatus === 'Approved' ? 'Đã duyệt' : 'Chờ duyệt'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Specs Review Table */}
                <div style={{ background: '#f8fafc', padding: '18px', borderRadius: '14px', border: '1px solid #e2e8f0' }}>
                  <h4 style={{ margin: '0 0 14px 0', fontSize: '15px', color: '#0f172a' }}>
                    Tóm tắt thông tin chi tiết:
                  </h4>
                  <table style={{ width: '100%', fontSize: '13px', borderCollapse: 'collapse' }}>
                    <tbody>
                      <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
                        <td style={{ padding: '8px 0', color: '#64748b', width: '35%' }}>Loại hình:</td>
                        <td style={{ padding: '8px 0', fontWeight: 600 }}>{formData.category}</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
                        <td style={{ padding: '8px 0', color: '#64748b' }}>Phong cách:</td>
                        <td style={{ padding: '8px 0', fontWeight: 600 }}>{formData.style}</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
                        <td style={{ padding: '8px 0', color: '#64748b' }}>Diện tích xây dựng:</td>
                        <td style={{ padding: '8px 0', fontWeight: 600 }}>{formData.area} m²</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
                        <td style={{ padding: '8px 0', color: '#64748b' }}>Bố trí:</td>
                        <td style={{ padding: '8px 0', fontWeight: 600 }}>{formData.floors} tầng, {formData.bedrooms} phòng ngủ, {formData.bathrooms} WC</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
                        <td style={{ padding: '8px 0', color: '#64748b' }}>Kích thước:</td>
                        <td style={{ padding: '8px 0', fontWeight: 600 }}>Mặt tiền {formData.frontage || 'N/A'}m x Sâu {formData.depth || 'N/A'}m</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
                        <td style={{ padding: '8px 0', color: '#64748b' }}>Hướng & Kết cấu:</td>
                        <td style={{ padding: '8px 0', fontWeight: 600 }}>{formData.direction} • {formData.structure}</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
                        <td style={{ padding: '8px 0', color: '#64748b' }}>Thư viện ảnh:</td>
                        <td style={{ padding: '8px 0', fontWeight: 600 }}>{formData.images.length} hình ảnh {formData.has360 ? '(có 360° VR)' : ''}</td>
                      </tr>
                      <tr>
                        <td style={{ padding: '8px 0', color: '#64748b' }}>Số phòng chức năng:</td>
                        <td style={{ padding: '8px 0', fontWeight: 600 }}>{formData.rooms.length} phòng ({formData.floorPlans.length} mặt bằng tầng)</td>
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
                style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '9px 24px', background: '#059669', borderColor: '#059669' }}
              >
                <Check size={18} /> {isSubmitting ? 'Đang lưu thiết kế...' : (design ? 'Lưu cập nhật thiết kế' : 'Đăng mẫu thiết kế')}
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminDesignFormModal;
