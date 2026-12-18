import React from 'react';
import './CustomerReviews.css';

const CustomerReviews = () => {
  const reviews = [
    {
      id: 1,
      author: 'Lê Minh Nhật',
      projectType: 'Nhà phố 3 tầng - TP. Thủ Đức',
      time: '2 tuần trước',
      rating: 5,
      content: 'Rất hài lòng với thiết kế và cách làm việc chuyên nghiệp của KTS. Nam. Bản vẽ chi tiết, dễ thi công và tối ưu công năng.',
      avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026024d'
    },
    {
      id: 2,
      author: 'Phạm Thanh Hằng',
      projectType: 'Biệt thự sân vườn - Đồng Nai',
      time: '1 tháng trước',
      rating: 5,
      content: 'KTS. Nam rất tinh tế, lắng nghe nhu cầu và đưa ra giải pháp thiết kế vượt mong đợi. Highly recommend!',
      avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d'
    }
  ];

  const ratingBars = [
    { stars: 5, count: 112, width: '85%' },
    { stars: 4, count: 12, width: '15%' },
    { stars: 3, count: 3, width: '5%' },
    { stars: 2, count: 1, width: '2%' },
    { stars: 1, count: 0, width: '0%' },
  ];

  const renderStars = (rating) => {
    return Array(5).fill(0).map((_, index) => (
      <svg 
        key={index} 
        width="16" 
        height="16" 
        viewBox="0 0 24 24" 
        fill={index < rating ? "#FFB800" : "#E0E0E0"} 
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
      </svg>
    ));
  };

  return (
    <div className="architect-section customer-reviews-section">
      <div className="architect-section-title">
        Đánh giá từ khách hàng
        <span className="view-all">Xem tất cả đánh giá <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg></span>
      </div>
      
      <div className="reviews-summary-container">
        <div className="reviews-overall">
          <div className="overall-score">
            <span className="score-number">4.9</span>
            <span className="score-max">/5</span>
          </div>
          <div className="overall-stars">
            {renderStars(5)}
          </div>
          <div className="overall-total">(128 đánh giá)</div>
        </div>
        
        <div className="reviews-bars">
          {ratingBars.map((bar) => (
            <div key={bar.stars} className="rating-bar-row">
              <span className="bar-label">{bar.stars} sao</span>
              <div className="bar-track">
                <div className="bar-fill" style={{ width: bar.width }}></div>
              </div>
              <span className="bar-count">{bar.count}</span>
            </div>
          ))}
        </div>
      </div>
      
      <div className="reviews-list">
        {reviews.map((review) => (
          <div key={review.id} className="review-item">
            <div className="review-header">
              <img src={review.avatar} alt={review.author} className="review-avatar" />
              <div className="review-author-info">
                <h4 className="review-author">{review.author}</h4>
                <p className="review-project">{review.projectType}</p>
                <div className="review-stars">
                  {renderStars(review.rating)}
                </div>
              </div>
              <span className="review-time">{review.time}</span>
            </div>
            <p className="review-content">{review.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CustomerReviews;
