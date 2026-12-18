import React from 'react';
import { ArrowRight } from 'lucide-react';
import './TestimonialBanner.css';

const TestimonialBanner = ({ architect }) => {
  if (!architect || !architect.rating || architect.reviewCount === 0) return null;

  return (
    <div className="testimonial-banner">
      <div className="tb-bg-image">
        <img src="/images/thiet-ke/hien-dai-1.jpg" alt="Interior" />
        <div className="tb-overlay"></div>
      </div>
      <div className="tb-content">
        <div className="tb-text">
          <h3 className="tb-title">Khách hàng nói gì về tôi?</h3>
          <p className="tb-desc">Những đánh giá chân thực từ khách hàng đã sử dụng dịch vụ</p>
        </div>
        <button className="tb-btn" onClick={(e) => { 
          e.preventDefault(); 
          const t = e.currentTarget; 
          t.style.transform = 'scale(0.95)'; 
          setTimeout(() => { if(t) t.style.transform = ''; }, 150); 
          document.getElementById('overall-rating-section')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }}>Xem tất cả đánh giá <ArrowRight size={14} /></button>
      </div>
    </div>
  );
};

export default TestimonialBanner;
