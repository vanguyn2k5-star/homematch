import React from 'react';
import { Info, Phone, Bookmark, Share2, Sparkles, ShoppingCart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../../../context/AppContext';
import './PricingCard.css';

const PricingCard = ({ property }) => {
  const navigate = useNavigate();
  const { toggleFavorite, isFavorite, addToast, addToCart } = useAppContext();
  const favorited = property ? isFavorite(property.id) : false;

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: property?.title || 'HomeMatch Property',
          text: property?.desc || 'Khám phá bất động sản tuyệt vời này trên HomeMatch',
          url: window.location.href,
        });
      } else {
        navigator.clipboard.writeText(window.location.href);
        if (addToast) addToast({ title: 'Đã copy link', message: 'Bạn có thể dán link này để chia sẻ.', type: 'success' });
      }
    } catch (err) {
      console.error('Error sharing:', err);
    }
  };

  const handleConsult = () => {
    navigate('/yeu-cau-tu-van', {
      state: {
        propertyId: property.id,
        propertyTitle: property.title,
        propertyType: property.category,
        location: property.location,
        price: property.price
      }
    });
  };
  return (
    <div className="pd-block pd-pricing-card">
      <div className="pd-pricing-header">
        <span className="pd-pricing-label">Giá dự kiến (chỉ từ)</span>
        <div className="pd-pricing-value-wrap">
          <span className="pd-pricing-value">{property.price}</span>
          <Info size={16} color="#94A3B8" />
        </div>
      </div>

      <div className="pd-pricing-breakdown">
        <div className="pd-pricing-box">
          <span className="pd-pricing-box-label">Chi phí xây dựng ước tính</span>
          <span className="pd-pricing-box-val">2.28 - 2.50 tỷ</span>
        </div>
        <div className="pd-pricing-box">
          <span className="pd-pricing-box-label">Diện tích xây dựng</span>
          <span className="pd-pricing-box-val">170 - 190 m²</span>
        </div>
      </div>

      <div className="pd-pricing-box full-width">
        <span className="pd-pricing-box-label">Giá đất tham khảo khu vực</span>
        <span className="pd-pricing-box-val">~ {Math.round((property.priceVal || 5000000000) / (property.area || 100) / 1000000)} triệu/m²</span>
      </div>

      <button 
        className="btn-luxury-purchase btn-purchase-house" 
        style={{ marginBottom: '12px' }}
        onClick={() => {
          if (!property) return;
          addToCart({
            id: property.id,
            productId: typeof property.id === 'number' ? property.id : (parseInt(String(property.id).replace(/\D/g, ''), 10) || 1),
            name: property.title || 'Nhà phố hiện đại',
            price: property.priceVal || 5850000000,
            image: property.image || property.img || '/images/muanha/nha-1.jpg',
            category: property.category ? `BĐS ${property.category}` : 'Nhà ở',
            type: 'property',
            productType: 'Property',
            quantity: 1
          });
          if (addToast) addToast({
            title: 'Đã thêm vào giỏ hàng',
            message: `Đã thêm "${property.title || 'Căn nhà'}" vào giỏ hàng.`,
            type: 'success'
          });
          navigate('/gio-hang');
        }}
      >
        <span className="btn-shimmer-sweep"></span>
        <ShoppingCart size={20} className="btn-cart-icon" />
        <span>Mua Nhà</span>
        <Sparkles size={18} className="btn-sparkle-tail" />
      </button>

      <button className="pd-btn-primary" onClick={handleConsult} style={{ marginBottom: '10px' }}>
        <Phone size={18} /> Liên hệ tư vấn miễn phí
      </button>

      <button className="pd-btn-primary" style={{ backgroundColor: '#8B5CF6', borderColor: '#8B5CF6', marginBottom: '15px' }} onClick={() => {
        if (addToast) addToast({
          title: 'AI Home Advisor',
          message: 'Đang mở trợ lý AI cho căn nhà này...',
          type: 'info'
        });
        // Integrate with actual AI system if present
        console.log('Open AI Context:', { intent: "PROPERTY_DETAIL", propertyId: property.id });
      }}>
        <Sparkles size={18} /> Hỏi AI về căn nhà này
      </button>

      <div className="pd-pricing-actions">
        <button 
          className="pd-btn-secondary" 
          onClick={(e) => { e.preventDefault(); if(property) toggleFavorite(property); }}
          style={{ color: favorited ? '#ef4444' : '', borderColor: favorited ? '#ef4444' : '' }}
        >
          <Bookmark size={16} fill={favorited ? '#ef4444' : 'none'} /> {favorited ? 'Đã lưu' : 'Lưu vào My Home'}
        </button>
        <button className="pd-btn-secondary" onClick={handleShare}>
          <Share2 size={16} /> Chia sẻ
        </button>
      </div>
    </div>
  );
};

export default PricingCard;
