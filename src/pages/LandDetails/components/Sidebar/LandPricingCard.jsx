import React from 'react';
import { Calculator, Contact, MessageSquare, Phone, Bookmark, Share2, ShoppingCart, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../../../context/AppContext';
import './LandPricingCard.css';

const LandPricingCard = ({ land }) => {
  const navigate = useNavigate();
  const { toggleFavorite, isFavorite, addToCart } = useAppContext();
  const favorited = land ? isFavorite(land.id) : false;

  const pricePerM2 = land?.priceVal && land?.area ? Math.round(land.priceVal / land.area) : null;
  const formatVND = (val) => new Intl.NumberFormat('vi-VN').format(val) + ' đ/m²';

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: land?.title || 'Khu đất',
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        alert('Đã copy link khu đất!');
      }
    } catch (err) {
      // Ignored
    }
  };
  return (
    <div className="ld-block ld-pricing-card">
      <span className="ld-pricing-label">Giá bán</span>
      
      <div className="ld-pricing-price-wrap">
        <span className="ld-pricing-val">{land?.price}</span>
        {pricePerM2 && <span className="ld-pricing-sub">({formatVND(pricePerM2)})</span>}
      </div>

      <p className="ld-pricing-note">Ước thương lượng chính chủ</p>

      <button 
        className="ld-btn-calc" 
        onClick={() => document.querySelector('.pd-loan-block')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <Calculator size={16} /> Ước tính vay ngân hàng
      </button>

      <button 
        className="btn-luxury-purchase btn-purchase-land" 
        style={{ marginBottom: '10px' }}
        onClick={() => {
          if (!land) return;
          addToCart({
            id: land.id,
            productId: typeof land.id === 'number' ? land.id : (parseInt(String(land.id).replace(/\D/g, ''), 10) || 1),
            name: land.title || 'Lô đất nền',
            price: land.priceVal || 9200000000,
            image: land.img || land.images?.[0] || '/images/muadat/land-1.jpg',
            category: land.category || 'Đất nền',
            type: 'land',
            productType: 'Land',
            quantity: 1
          });
          navigate('/gio-hang');
        }}
      >
        <span className="btn-shimmer-sweep"></span>
        <ShoppingCart size={20} className="btn-cart-icon" />
        <span>Mua Đất</span>
        <Sparkles size={18} className="btn-sparkle-tail" />
      </button>

      <button className="ld-btn-contact-main" onClick={() => navigate('/dashboard/tin-nhan', { state: { land } })}>
        <Contact size={16} /> Đặt lịch xem đất
      </button>

      <div className="ld-pricing-actions-row">
        <button className="ld-btn-action" onClick={() => navigate('/dashboard/tin-nhan')}>
          <MessageSquare size={16} /> Nhắn tin
        </button>
        <button className="ld-btn-action" onClick={() => window.location.href = `tel:${land?.seller?.phone || '0901234567'}`}>
          <Phone size={16} /> Gọi điện
        </button>
      </div>

      <div className="ld-pricing-actions-row">
        <button 
          className="ld-btn-action" 
          onClick={() => land && toggleFavorite({
            id: land.id,
            title: land.title,
            price: land.price,
            location: land.location,
            img: land.img || land.images?.[0],
            type: 'land'
          })}
          style={{ color: favorited ? '#ef4444' : '' }}
        >
          <Bookmark size={16} fill={favorited ? '#ef4444' : 'none'} /> {favorited ? 'Đã lưu' : 'Lưu vào My Home'}
        </button>
        <button className="ld-btn-action" onClick={handleShare}>
          <Share2 size={16} /> Chia sẻ
        </button>
      </div>
    </div>
  );
};

export default LandPricingCard;
