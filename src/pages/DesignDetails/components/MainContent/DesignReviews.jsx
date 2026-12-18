import React from 'react';
import { Star } from 'lucide-react';
import './DesignReviews.css';

const DesignReviews = () => {
  return (
    <div className="dd-v2-block">
      <h3 className="dd-v2-block-title">Đánh giá từ khách hàng</h3>
      
      <div className="dd-v2-reviews-layout">
        {/* Rating Summary */}
        <div className="dd-v2-rating-summary">
          <div className="summary-score-box">
            <span className="huge-score">4.9</span>
            <div className="score-details">
              <span className="score-text">126 đánh giá<br/>được gửi</span>
              <div className="stars-group">
                <Star size={14} fill="#F59E0B" color="#F59E0B" />
                <Star size={14} fill="#F59E0B" color="#F59E0B" />
                <Star size={14} fill="#F59E0B" color="#F59E0B" />
                <Star size={14} fill="#F59E0B" color="#F59E0B" />
                <Star size={14} fill="#F59E0B" color="#F59E0B" />
              </div>
            </div>
          </div>
          
          <div className="rating-bars">
            {[5, 4, 3, 2, 1].map(star => (
              <div className="bar-row" key={star}>
                <span className="star-num">{star} <Star size={10} fill="#F59E0B" color="#F59E0B" /></span>
                <div className="bar-track">
                  <div className="bar-fill" style={{width: star === 5 ? '90%' : star === 4 ? '10%' : '0%'}}></div>
                </div>
                <span className="bar-count">({star === 5 ? 112 : star === 4 ? 10 : star === 3 ? 3 : star === 2 ? 1 : 0})</span>
              </div>
            ))}
          </div>
        </div>

        {/* Review Cards Grid */}
        <div className="dd-v2-reviews-grid">
          {/* Card 1 */}
          <div className="dd-v2-review-card">
            <div className="review-header">
              <img src="/images/trang-chu/avatar.jpg" alt="User" className="reviewer-avatar" />
              <div className="reviewer-info">
                <span className="reviewer-name">Trần Minh Hoàng</span>
                <span className="reviewer-type">Đã mua thiết kế</span>
              </div>
            </div>
            <div className="review-meta">
              <div className="stars-group">
                <Star size={12} fill="#F59E0B" color="#F59E0B" />
                <Star size={12} fill="#F59E0B" color="#F59E0B" />
                <Star size={12} fill="#F59E0B" color="#F59E0B" />
                <Star size={12} fill="#F59E0B" color="#F59E0B" />
                <Star size={12} fill="#F59E0B" color="#F59E0B" />
              </div>
              <span className="review-date">12/05/2024</span>
            </div>
            <p className="review-text">Thiết kế rất đẹp, công năng bố trí hợp lý. Hồ sơ chi tiết, dễ hiểu cho đội thi công. Rất hài lòng!</p>
            <div className="review-images">
              <img src="/images/thiet-ke/preview/modern-024-1.jpg" alt="Review img" />
              <img src="/images/thiet-ke/preview/modern-024-2.jpg" alt="Review img" />
              <img src="/images/thiet-ke/preview/modern-024-3.jpg" alt="Review img" />
            </div>
          </div>

          {/* Card 2 */}
          <div className="dd-v2-review-card">
            <div className="review-header">
              <img src="/images/trang-chu/avatar.jpg" alt="User" className="reviewer-avatar" />
              <div className="reviewer-info">
                <span className="reviewer-name">Nguyễn Thị Lan</span>
                <span className="reviewer-type">Đã mua thiết kế</span>
              </div>
            </div>
            <div className="review-meta">
              <div className="stars-group">
                <Star size={12} fill="#F59E0B" color="#F59E0B" />
                <Star size={12} fill="#F59E0B" color="#F59E0B" />
                <Star size={12} fill="#F59E0B" color="#F59E0B" />
                <Star size={12} fill="#F59E0B" color="#F59E0B" />
                <Star size={12} fill="#F59E0B" color="#F59E0B" />
              </div>
              <span className="review-date">20/04/2024</span>
            </div>
            <p className="review-text">Kiến trúc sư hỗ trợ chỉnh sửa theo yêu cầu rất nhanh. Mẫu nhà phù hợp với gia đình mình.</p>
            <div className="review-images">
              <img src="/images/thiet-ke/floorplan/modern-024-1.jpg" alt="Review img" />
              <img src="/images/thiet-ke/floorplan/modern-024-2.jpg" alt="Review img" />
            </div>
          </div>

          {/* Card 3 */}
          <div className="dd-v2-review-card">
            <div className="review-header">
              <img src="/images/trang-chu/avatar.jpg" alt="User" className="reviewer-avatar" />
              <div className="reviewer-info">
                <span className="reviewer-name">Lê Quốc Bảo</span>
                <span className="reviewer-type">Đã mua thiết kế</span>
              </div>
            </div>
            <div className="review-meta">
              <div className="stars-group">
                <Star size={12} fill="#F59E0B" color="#F59E0B" />
                <Star size={12} fill="#F59E0B" color="#F59E0B" />
                <Star size={12} fill="#F59E0B" color="#F59E0B" />
                <Star size={12} fill="#F59E0B" color="#F59E0B" />
                <Star size={12} fill="#F59E0B" color="#F59E0B" />
              </div>
              <span className="review-date">05/04/2024</span>
            </div>
            <p className="review-text">Chi phí xây dựng phù hợp dự toán, chất lượng hồ sơ rất tốt. Sẽ giới thiệu cho bạn bè.</p>
            <div className="review-images">
              <img src="/images/thiet-ke/preview/modern-024-3.jpg" alt="Review img" />
            </div>
          </div>
        </div>
      </div>

      <button className="btn-view-all-reviews" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>Xem tất cả 126 đánh giá</button>
    </div>
  );
};

export default DesignReviews;
