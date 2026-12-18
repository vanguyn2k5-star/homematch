import React, { useState } from 'react';
import './News.css';
import { ArrowRight, Eye, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const News = () => {
  const news = [
    { id: 1, category: 'Kinh nghiệm', title: 'Kinh nghiệm mua nhà lần đầu không thể bỏ qua', date: '12/05/2024', views: '1.2K', img: '/images/trang-chu/kinh-nghiem.jpg' },
    { id: 2, category: 'Phong thủy', title: 'Phong thủy nhà ở: 7 điều gia chủ cần lưu ý', date: '10/05/2024', views: '856', img: '/images/trang-chu/phong-thuy.jpg' },
    { id: 3, category: 'Thiết kế', title: 'Xu hướng thiết kế nhà 2024 được ưa chuộng', date: '08/05/2024', views: '1.5K', img: '/images/trang-chu/thiet-ke.jpg' },
  ];

  const testimonials = [
    { id: 1, text: '"Nhờ HomeMatch, gia đình tôi đã tìm được mẫu nhà ưng ý và phù hợp với ngân sách. Quá trình rất nhanh chóng và dễ dàng!"', author: 'Anh Minh Tuấn', location: 'TP. Thủ Đức, TP. HCM', avatar: '/images/trang-chu/avatar.jpg' },
    { id: 2, text: '"Tuyệt vời! Tôi đã nhận được sự tư vấn cực kỳ tận tình từ kiến trúc sư, thiết kế sát với mong muốn của tôi."', author: 'Chị Lan Ngọc', location: 'Quận 7, TP. HCM', avatar: 'https://i.pravatar.cc/150?img=5' },
    { id: 3, text: '"Tính năng dự toán chi phí xây dựng rất chính xác, giúp tôi chủ động tài chính rất nhiều."', author: 'Anh Hoàng Hải', location: 'Bình Thạnh, TP. HCM', avatar: 'https://i.pravatar.cc/150?img=11' }
  ];
  
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  return (
    <section className="news-section">
      <div className="container">
        <div className="news-layout">
          {/* Left Column: News */}
          <div className="news-col">
            <div className="section-header">
              <h2 className="section-title">Cẩm nang & Tin tức</h2>
              <Link to="/tin-tuc" className="view-all-link">Xem thêm bài viết <ArrowRight size={16} /></Link>
            </div>
            
            <div className="news-grid">
              {news.map((item) => (
                <Link to={`/chi-tiet-bai-viet/${item.id}`} key={item.id} className="news-card" style={{ textDecoration: 'none', color: 'inherit' }}>
                  <div className="news-img">
                    <img src={item.img} alt={item.title} />
                    <span className="news-badge">{item.category}</span>
                  </div>
                  <div className="news-content">
                    <h3 className="news-title">{item.title}</h3>
                    <div className="news-meta">
                      <span className="news-date">{item.date}</span>
                      <span className="news-views"><Eye size={14}/> {item.views}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
          
          {/* Right Column: Testimonial */}
          <div className="testimonial-col">
            <div className="testimonial-card">
              <div className="testimonial-bg-effects">
                <img src="/images/trang-chu/testimonial-bg.jpg" alt="testimonial bg" className="testimonial-bg-img" />
              </div>
              <div className="testimonial-content-wrapper">
                <h3 className="testimonial-title">Khách hàng nói gì về chúng tôi</h3>
                <div className="testimonial-quote-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2">
                    <path d="M10 11h-4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h4v8zm10 0h-4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h4v8z" />
                  </svg>
                </div>
                <div className="testimonial-quote">
                  {testimonials[activeTestimonial].text}
                </div>
              
              <div className="testimonial-author">
                <div className="author-avatar">
                  <img src={testimonials[activeTestimonial].avatar} alt={testimonials[activeTestimonial].author} />
                </div>
                <div className="author-info">
                  <div className="author-name">{testimonials[activeTestimonial].author}</div>
                  <div className="author-desc">{testimonials[activeTestimonial].location}</div>
                  <div className="author-rating">
                    <Star size={12} fill="#F59E0B" color="#F59E0B" />
                    <Star size={12} fill="#F59E0B" color="#F59E0B" />
                    <Star size={12} fill="#F59E0B" color="#F59E0B" />
                    <Star size={12} fill="#F59E0B" color="#F59E0B" />
                    <Star size={12} fill="#F59E0B" color="#F59E0B" />
                  </div>
                </div>
              </div>
              
              <div className="testimonial-nav">
                {testimonials.map((_, idx) => (
                  <div 
                    key={idx} 
                    className={`dot ${activeTestimonial === idx ? 'active' : ''}`}
                    onClick={() => setActiveTestimonial(idx)}
                    style={{ cursor: 'pointer' }}
                  ></div>
                ))}
              </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default News;
