import React from 'react';
import { Mail, Check } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useArticles } from '../../../context/ArticlesContext';
import './NewsSidebar.css';

const popularTopics = [
  { id: 1, title: 'Thiết kế nhà', count: '128 bài viết', image: '/images/News/topic-1.png' },
  { id: 2, title: 'Thị trường BĐS', count: '95 bài viết', image: '/images/News/topic-2.png' },
  { id: 3, title: 'Phong thủy', count: '78 bài viết', image: '/images/News/topic-3.png' },
  { id: 4, title: 'Nội thất', count: '64 bài viết', image: '/images/News/topic-4.png' },
  { id: 5, title: 'Pháp lý', count: '53 bài viết', image: '/images/News/topic-5.png' },
];

const NewsSidebar = () => {
  const { articles, setCategory, setSearch } = useArticles();
  const navigate = useNavigate();

  // Lấy 5 bài viết được xem nhiều nhất từ data thực
  const mostReadArticles = [...articles].sort((a, b) => b.views - a.views).slice(0, 5);

  const handleTopicClick = (topicTitle, e) => {
    e.preventDefault();
    setCategory(topicTitle);
  };

  return (
    <div className="news-sidebar">
      {/* Widget 1: Newsletter */}
      <div className="sidebar-widget widget-newsletter">
        <Mail className="bg-icon-mail" size={120} strokeWidth={1} />
        <h3 className="widget-title text-white">Đăng ký nhận tin</h3>
        <p className="widget-desc text-white">
          Nhận những bài viết mới nhất và thông tin hữu ích hàng tuần.
        </p>
        <div className="newsletter-form">
          <input type="email" placeholder="Nhập email của bạn..." />
          <button className="btn-gold" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>Đăng ký ngay</button>
        </div>
        <p className="privacy-text">Chúng tôi tôn trọng quyền riêng tư của bạn.</p>
      </div>

      {/* Widget 2: Popular Topics */}
      <div className="sidebar-widget widget-white">
        <div className="widget-header">
          <h3 className="widget-title">Chủ đề được quan tâm</h3>
          <a href="#" onClick={(e) => { e.preventDefault(); setCategory('Tất cả'); setSearch(''); }} className="widget-link">Xem tất cả</a>
        </div>
        <div className="topics-list">
          {popularTopics.map(topic => (
            <div key={topic.id} className="topic-item" onClick={(e) => handleTopicClick(topic.title, e)} style={{ cursor: 'pointer' }}>
              <div className="topic-rank">{topic.id}</div>
              <img src={topic.image} alt={topic.title} className="topic-image" />
              <div className="topic-info">
                <h4>{topic.title}</h4>
                {/* <span>{topic.count}</span> */}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Widget 3: Most Read */}
      <div className="sidebar-widget widget-white">
        <div className="widget-header">
          <h3 className="widget-title">Bài viết được đọc nhiều</h3>
          <a href="#" onClick={(e) => { e.preventDefault(); setCategory('Tất cả'); setSearch(''); }} className="widget-link">Xem tất cả</a>
        </div>
        <div className="most-read-list">
          {mostReadArticles.map(article => (
            <Link key={article.id} to={`/chi-tiet-bai-viet/${article.id}`} className="most-read-item" style={{ textDecoration: 'none', color: 'inherit' }}>
              <img src={article.thumbnail} alt={article.title} className="most-read-image" />
              <div className="most-read-info">
                <h4>{article.title}</h4>
                <span>{(article.views / 1000).toFixed(1)}K lượt đọc</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Widget 4: Free Consultation */}
      <div className="sidebar-widget widget-consultation">
        <img src="/images/News/consultation-bg.png" alt="Consultation" className="consultation-bg-img" />
        <div className="consultation-content">
          <h3 className="widget-title text-white">Tư vấn thiết kế miễn phí</h3>
          <p className="widget-desc text-white">
            Đội ngũ kiến trúc sư giàu kinh nghiệm sẵn sàng tư vấn cho bạn.
          </p>
          <ul className="consultation-features">
            <li><Check size={16} color="#DEB878" /> Tư vấn 1:1 với kiến trúc sư</li>
            <li><Check size={16} color="#DEB878" /> Phương án thiết kế phù hợp</li>
            <li><Check size={16} color="#DEB878" /> Báo giá chi tiết và minh bạch</li>
          </ul>
          <button 
            className="btn-gold-outline" 
            onClick={(e) => { 
              e.preventDefault(); 
              e.currentTarget.style.transform = 'scale(0.95)'; 
              setTimeout(() => {
                e.currentTarget.style.transform = '';
                navigate('/yeu-cau-tu-van');
              }, 150); 
            }}
          >
            Đặt lịch tư vấn
          </button>
        </div>
      </div>
    </div>
  );
};

export default NewsSidebar;
