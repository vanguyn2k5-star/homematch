import React from 'react';
import { Eye, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useArticles } from '../../../context/ArticlesContext';
import './FeaturedArticle.css';

const FeaturedArticle = () => {
  const { articles, search, category } = useArticles();

  // Chỉ hiện FeaturedArticle nếu không có search và đang ở chuyên mục "Tất cả"
  if (search || category !== 'Tất cả') {
    return null;
  }

  const featured = articles.find(a => a.featured) || articles[0];

  if (!featured) return null;

  const dateObj = new Date(featured.publishedAt);
  const day = String(dateObj.getDate()).padStart(2, '0');
  const month = `Th${String(dateObj.getMonth() + 1).padStart(2, '0')}`;

  return (
    <div className="featured-article-section">
      <h2 className="section-title">Bài viết nổi bật</h2>
      
      <Link to={`/chi-tiet-bai-viet/${featured.id}`} className="featured-article-card" style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
        <div className="featured-image-wrapper">
          <span className="badge-trend" style={{ textTransform: 'uppercase' }}>{featured.category}</span>
          <img src={featured.thumbnail} alt={featured.title} />
          <div className="date-badge">
            <span className="day">{day}</span>
            <span className="month">{month}</span>
          </div>
        </div>
        
        <div className="featured-content">
          <h3 className="featured-title">
            {featured.title}
          </h3>
          <p className="featured-desc">
            {featured.excerpt}
          </p>
          
          <div className="article-meta">
            <div className="author-info">
              <img src={featured.author.avatar} alt={featured.author.name} className="author-avatar" />
              <div className="author-text">
                <span className="author-name">{featured.author.name}</span>
                <span className="author-role">{featured.author.role}</span>
              </div>
            </div>
            
            <div className="stats-info">
              <span className="stat-item">
                <Eye size={16} />
                {(featured.views / 1000).toFixed(1)}K
              </span>
              <span className="stat-item">
                <Clock size={16} />
                {featured.readingTime} phút đọc
              </span>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default FeaturedArticle;
