import React from 'react';
import { Check, ShoppingCart, Edit3, ShieldCheck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../../../../context/AppContext';
import './PricingCard.css';

const PricingCard = ({ design }) => {
  const { addToCart } = useAppContext();
  const navigate = useNavigate();

  const rawPrice = design?.priceVal ? Number(design.priceVal) : (design?.EstimatedCost ? Number(design.EstimatedCost) : 12000000);
  const priceVal = isNaN(rawPrice) || rawPrice <= 0 ? 12000000 : rawPrice;
  const currentPrice = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(priceVal);
  const originalPrice = design?.originalPrice || new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(Math.round(priceVal * 1.25));
  const discountBadge = design?.badge?.type === 'discount' ? design.badge.text : '-20%';

  const product = {
    id: design?.id ? (parseInt(design.id, 10) || design.id) : 1,
    productId: design?.id ? (parseInt(design.id, 10) || design.id) : 1,
    name: design?.title || 'Thiết kế kiến trúc hiện đại',
    price: priceVal,
    image: design?.img || '/images/thiet-ke/design-1.jpg',
    category: design?.style ? `Thiết kế ${design.style}` : 'Bản vẽ thiết kế',
    type: 'design',
    productType: 'Design'
  };

  const handleAddToCart = () => {
    addToCart(product);
  };

  const handleBuyNow = () => {
    addToCart(product);
    navigate('/thanh-toan');
  };

  return (
    <div className="dd-v2-pricing-card">
      <div className="pricing-header">
        <span className="pricing-title">GIÁ THIẾT KẾ</span>
        <div className="price-row">
          <span className="current-price">{currentPrice}</span>
          <span className="original-price">{originalPrice}</span>
          <span className="discount-badge">{discountBadge}</span>
        </div>
      </div>

      <ul className="pricing-benefits">
        <li><Check size={16} className="check-icon" /> Bộ hồ sơ thiết kế đầy đủ</li>
        <li><Check size={16} className="check-icon" /> Hỗ trợ chỉnh sửa theo yêu cầu</li>
        <li><Check size={16} className="check-icon" /> Tư vấn kiến trúc sư 1-1</li>
        <li><Check size={16} className="check-icon" /> Bảo hành hồ sơ trọn đời</li>
      </ul>

      <div className="pricing-actions">
        <button className="btn-buy-now" onClick={handleBuyNow}>
          <ShoppingCart size={16} /> Mua thiết kế ngay
        </button>
        <button className="btn-add-cart" onClick={handleAddToCart}>
          <ShoppingCart size={16} /> Thêm vào giỏ hàng
        </button>
        <Link to={`/thiet-ke/${design?.id || 1}/tuy-chinh`} style={{ textDecoration: 'none' }}>
          <button className="btn-request-edit" style={{ width: '100%' }}>
            <Edit3 size={16} /> Yêu cầu chỉnh sửa
          </button>
        </Link>
      </div>

      <div className="commitment-box">
        <div className="commitment-header">
          <span className="commitment-title">Cam kết từ HomeMatch</span>
          <ShieldCheck size={32} className="shield-icon" strokeWidth={1} />
        </div>
        <ul className="commitment-list">
          <li><Check size={14} className="check-icon-small" /> Hồ sơ thiết kế chuẩn, chi tiết</li>
          <li><Check size={14} className="check-icon-small" /> Hoàn tiền 100% nếu không hài lòng</li>
          <li><Check size={14} className="check-icon-small" /> Bảo mật thông tin tuyệt đối</li>
          <li><Check size={14} className="check-icon-small" /> Hỗ trợ 24/7 trong suốt quá trình xây dựng</li>
        </ul>
      </div>
    </div>
  );
};

export default PricingCard;
