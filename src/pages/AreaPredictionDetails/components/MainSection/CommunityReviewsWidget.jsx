import React, { useRef } from 'react';
import { Star, ChevronRight } from 'lucide-react';
import './CommunityReviewsWidget.css';

const reviews = [
  {
    id: 1,
    name: 'Minh Tuấn',
    time: '5 ngày trước',
    avatar: 'https://ui-avatars.com/api/?name=M+T&background=3B82F6&color=fff',
    rating: 5,
    text: 'Khu vực rất đáng sống, hạ tầng phát triển nhanh, tiện ích đầy đủ.'
  },
  {
    id: 2,
    name: 'Thu Thảo',
    time: '2 tuần trước',
    avatar: 'https://ui-avatars.com/api/?name=T+T&background=10B981&color=fff',
    rating: 5,
    text: 'Không gian sống xanh, yên tĩnh, phù hợp cho gia đình.'
  },
  {
    id: 3,
    name: 'Quang Huy',
    time: '1 tháng trước',
    avatar: 'https://ui-avatars.com/api/?name=Q+H&background=F59E0B&color=fff',
    rating: 4,
    text: 'Giá bất động sản tăng trưởng tốt, thanh khoản cao.'
  },
  {
    id: 4,
    name: 'Anh Vũ',
    time: '2 tháng trước',
    avatar: 'https://ui-avatars.com/api/?name=A+V&background=8B5CF6&color=fff',
    rating: 5,
    text: 'Tiềm năng tăng giá cực kỳ lớn sau khi mở tuyến Metro.'
  }
];

const CommunityReviewsWidget = () => {
  const scrollRef = useRef(null);

  const handleScroll = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 280, behavior: 'smooth' });
    }
  };

  return (
    <div className="apd-block">
      <div className="apd-block-header">
        <h3>Đánh giá từ cộng đồng</h3>
        <span className="apd-link-blue" style={{ cursor: 'pointer' }}>Xem tất cả</span>
      </div>
      
      <div className="crw-content-modern">
        <div className="crw-overview-modern">
          <div className="crw-score-wrap-modern">
            <span className="crw-score-big-modern">4.8</span>
            <span className="crw-score-max-modern">/5</span>
          </div>
          <div className="crw-stars-big-modern">
            <Star size={18} fill="#F59E0B" color="#F59E0B" />
            <Star size={18} fill="#F59E0B" color="#F59E0B" />
            <Star size={18} fill="#F59E0B" color="#F59E0B" />
            <Star size={18} fill="#F59E0B" color="#F59E0B" />
            <Star size={18} fill="#F59E0B" color="#F59E0B" />
          </div>
          <div className="crw-total-reviews-modern">(128 đánh giá)</div>
        </div>
        
        <div className="crw-reviews-wrap-modern">
          <div className="crw-reviews-grid-modern" ref={scrollRef}>
            {reviews.map(r => (
              <div key={r.id} className="crw-review-card-modern">
                <div className="crw-rc-head-modern">
                  <div className="crw-rc-avatar-modern"><img src={r.avatar} alt={r.name} /></div>
                  <div className="crw-rc-info-modern">
                    <h4>{r.name}</h4>
                    <span className="crw-rc-time-modern">{r.time}</span>
                  </div>
                </div>
                <div className="crw-rc-stars-modern">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill={i < r.rating ? "#F59E0B" : "#E2E8F0"} color={i < r.rating ? "#F59E0B" : "#E2E8F0"} />
                  ))}
                </div>
                <p className="crw-rc-text-modern">{r.text}</p>
              </div>
            ))}
          </div>
          
          <button className="crw-btn-next-modern" onClick={handleScroll}>
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CommunityReviewsWidget;
