import React, { useState } from 'react';
import { Eye, Clock, ArrowDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useArticles } from '../../../context/ArticlesContext';
import './LatestArticles.css';

const LatestArticles = () => {
  const { filteredArticles, sort, setSort, category, search } = useArticles();
  const [page, setPage] = useState(1);
  const itemsPerPage = 6;
  
  // Reset page when filter changes
  React.useEffect(() => {
    setPage(1);
  }, [category, search, sort]);

  const displayedArticles = filteredArticles.slice(0, page * itemsPerPage);
  const hasMore = displayedArticles.length < filteredArticles.length;

  const handleLoadMore = (e) => {
    e.preventDefault();
    e.currentTarget.style.transform = 'scale(0.95)';
    setTimeout(() => {
      e.currentTarget.style.transform = '';
      setPage(prev => prev + 1);
    }, 150);
  };

  if (filteredArticles.length === 0) {
    return (
      <div className="latest-articles-section">
        <div className="section-header-flex">
          <h2 className="section-title">Kết quả tìm kiếm</h2>
        </div>
        <div style={{ padding: '40px 0', textAlign: 'center', color: '#64748B' }}>
          Không tìm thấy bài viết nào phù hợp với điều kiện lọc.
        </div>
      </div>
    );
  }

  return (
    <div className="latest-articles-section">
      <div className="section-header-flex" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2 className="section-title">
          {search ? `Kết quả tìm kiếm cho "${search}"` : category !== 'Tất cả' ? `Chuyên mục: ${category}` : 'Bài viết mới nhất'}
        </h2>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <select 
            value={sort} 
            onChange={(e) => setSort(e.target.value)}
            style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid #E2E8F0', outline: 'none', background: '#F8FAFC', cursor: 'pointer' }}
          >
            <option value="newest">Mới nhất</option>
            <option value="oldest">Cũ nhất</option>
            <option value="views">Xem nhiều nhất</option>
            <option value="popular">Yêu thích nhất</option>
          </select>
        </div>
      </div>
      
      <div className="articles-grid">
        {displayedArticles.map(article => {
          const dateObj = new Date(article.publishedAt);
          const day = String(dateObj.getDate()).padStart(2, '0');
          const month = `Th${String(dateObj.getMonth() + 1).padStart(2, '0')}`;

          return (
            <Link to={`/chi-tiet-bai-viet/${article.id}`} key={article.id} className="article-card" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="article-image-wrapper">
                <span className="badge-category" style={{ textTransform: 'uppercase' }}>{article.category}</span>
                <img src={article.thumbnail} alt={article.title} />
                <div className="date-badge-small">
                  <span className="day">{day}</span>
                  <span className="month">{month}</span>
                </div>
              </div>
              
              <div className="article-content">
                <h3 className="article-title">{article.title}</h3>
                <p className="article-desc">{article.excerpt}</p>
                
                <div className="article-meta">
                  <div className="author-info">
                    <img src={article.author.avatar} alt={article.author.name} className="author-avatar-small" />
                    <div className="author-text">
                      <span className="author-name">{article.author.name}</span>
                      <span className="author-role">{article.author.role}</span>
                    </div>
                  </div>
                  
                  <div className="stats-info">
                    <span className="stat-item">
                      <Eye size={14} />
                      {(article.views / 1000).toFixed(1)}K
                    </span>
                    <span className="stat-item">
                      <Clock size={14} />
                      {article.readingTime} phút đọc
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
      
      {hasMore && (
        <div className="load-more-wrapper">
          <button className="load-more-btn" onClick={handleLoadMore}>
            Xem thêm bài viết
            <ArrowDown size={16} />
          </button>
        </div>
      )}
    </div>
  );
};

export default LatestArticles;
