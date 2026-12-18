import React from 'react';
import { Star, Clock, FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './SellerProfile.css';

const SellerProfile = ({ land }) => {
  const navigate = useNavigate();
  const seller = land?.seller || {
    name: 'Trần Minh Nhật',
    avatar: '/images/Architects/hoang-nam.jpg',
  };

  return (
    <div className="ld-block">
      <div className="ld-seller-header">
        <h3 className="ld-block-title" style={{ margin: 0 }}>Thông tin người bán</h3>
        <span className="ld-seller-badge">Chính chủ</span>
      </div>

      <div className="ld-seller-profile">
        <img src={seller.avatar} alt={seller.name} className="ld-seller-avatar" />
        <div className="ld-seller-info">
          <h4 className="ld-seller-name">{seller.name}</h4>
          <div className="ld-seller-meta">Đã tham gia 2 năm</div>
          <div className="ld-seller-meta">18 tin đăng</div>
        </div>
      </div>

      <div className="ld-seller-rating">
        <span className="ld-rating-score">5.0</span>
        <div className="ld-rating-stars">
          <Star size={14} color="#F59E0B" fill="#F59E0B" />
          <Star size={14} color="#F59E0B" fill="#F59E0B" />
          <Star size={14} color="#F59E0B" fill="#F59E0B" />
          <Star size={14} color="#F59E0B" fill="#F59E0B" />
          <Star size={14} color="#F59E0B" fill="#F59E0B" />
        </div>
        <span className="ld-rating-count">(32 đánh giá)</span>
      </div>

      <div className="ld-seller-stats">
        <div className="ld-seller-stat-row">
          <span className="ld-seller-stat-label">Tỷ lệ phản hồi:</span>
          <span className="ld-seller-stat-val">98%</span>
        </div>
        <div className="ld-seller-stat-row">
          <span className="ld-seller-stat-label">
            <Clock size={14} /> Thời gian phản hồi:
          </span>
          <span className="ld-seller-stat-val">trong 15 phút</span>
        </div>
      </div>

      <button className="ld-btn-seller-more" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>
        <FileText size={16} /> Xem tất cả tin của người bán
      </button>
    </div>
  );
};

export default SellerProfile;
