import React, { useState } from 'react';
import { Save, Share2, Sparkles, ShoppingCart, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCustomization } from '../context/CustomizationContext';
import { useAppContext } from '../../../context/AppContext';
import './CustomizationHeader.css';

const CustomizationHeader = () => {
  const { design, config, priceBreakdown, saveConfiguration, addToast } = useCustomization();
  const { addToCart } = useAppContext();
  const navigate = useNavigate();
  const [isExporting, setIsExporting] = useState(false);

  const handleShare = async (e) => {
    e.preventDefault();
    const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150);
    
    const url = new URL(window.location.href);
    url.searchParams.set('config', btoa(JSON.stringify(config)));
    const shareUrl = url.toString();

    if (navigator.share) {
      try {
        await navigator.share({
          title: `Thiết kế cá nhân hóa: ${design?.title}`,
          text: 'Xem bản thiết kế tôi vừa tùy chỉnh trên HomeMatch!',
          url: shareUrl
        });
      } catch (err) {
        console.log('User cancelled share');
      }
    } else {
      navigator.clipboard.writeText(shareUrl);
      addToast({
        title: 'Đã sao chép liên kết',
        message: 'Link cấu hình cá nhân hóa đã được sao chép vào bộ nhớ tạm!',
        type: 'success'
      });
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150);
    saveConfiguration();
    // Redirect to my projects
    setTimeout(() => navigate('/my-projects'), 1000);
  };

  const handleExport = (e) => {
    e.preventDefault();
    if (isExporting) return;
    
    setIsExporting(true);
    addToast({
      title: 'Đang chuẩn bị hồ sơ',
      message: 'Hệ thống đang mở trình xuất PDF của trình duyệt...',
      type: 'info'
    });

    // Use browser's native print to PDF
    setTimeout(() => {
      setIsExporting(false);
      window.print();
    }, 1500);
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150);
    addToCart({
      id: design?.id ? (parseInt(design.id, 10) || 1) : 1,
      productId: design?.id ? (parseInt(design.id, 10) || 1) : 1,
      name: `Bản thiết kế tùy chỉnh: ${design?.title || 'Thiết kế kiến trúc'}`,
      price: priceBreakdown.total,
      image: design?.img || '/images/thiet-ke/design-1.jpg',
      category: 'Thiết kế cá nhân hóa',
      type: 'design',
      productType: 'Design',
      quantity: 1,
      configSnapshot: config
    });
    addToast({
      title: 'Đã thêm vào giỏ hàng',
      message: 'Đang chuyển hướng đến giỏ hàng...',
      type: 'success'
    });
    setTimeout(() => navigate('/gio-hang'), 1000);
  };

  return (
    <div className="customization-header">
      <div className="customization-title-box">
        <h1 className="customization-title">Customize thiết kế: {design?.title}</h1>
        <p className="customization-desc">
          Tùy chỉnh ngôi nhà theo phong cách, nhu cầu và ngân sách của bạn
        </p>
      </div>
      
      <div className="customization-actions">
        <button className="btn-header-outline" onClick={handleSave}>
          <Save size={16} /> Lưu thiết kế
        </button>
        <button className="btn-header-outline" onClick={handleShare}>
          <Share2 size={16} /> Chia sẻ
        </button>
        <button className="btn-header-outline" onClick={handleExport} disabled={isExporting} style={{ opacity: isExporting ? 0.7 : 1 }}>
          {isExporting ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />} 
          {isExporting ? 'Đang xuất...' : 'Xuất PDF'}
        </button>
        <button className="btn-header-primary" onClick={handleAddToCart}>
          <ShoppingCart size={16} /> Mua hồ sơ thiết kế
        </button>
      </div>
    </div>
  );
};

export default CustomizationHeader;
