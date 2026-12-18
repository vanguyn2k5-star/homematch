import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useArticles } from '../../../../context/ArticlesContext';
import './SidebarWidgets.css';

const RelatedArticlesWidget = ({ article }) => {
  const { articles } = useArticles();
  const navigate = useNavigate();

  if (!article) return null;

  // Lọc các bài viết cùng danh mục, loại bỏ bài hiện tại
  let relatedArticles = articles
    .filter(a => a.category === article.category && a.id !== article.id)
    .slice(0, 5);

  // Nếu không có bài cùng danh mục, lấy ngẫu nhiên/mới nhất để tránh trống UI
  if (relatedArticles.length === 0) {
    relatedArticles = articles
      .filter(a => a.id !== article.id)
      .slice(0, 3);
  }

  if (relatedArticles.length === 0) return null;

  return (
    <div className="nd-widget">
      <h3 className="nd-widget-title">Bài viết liên quan</h3>
      
      <div className="nd-related-list">
        {relatedArticles.map(rel => {
          const dateObj = new Date(rel.publishedAt);
          const formattedDate = `${String(dateObj.getDate()).padStart(2, '0')}/${String(dateObj.getMonth() + 1).padStart(2, '0')}/${dateObj.getFullYear()}`;
          return (
            <Link key={rel.id} to={`/chi-tiet-bai-viet/${rel.id}`} className="nd-related-item" style={{ textDecoration: 'none' }}>
              <img src={rel.thumbnail} alt={rel.title} className="nd-related-img" />
              <div className="nd-related-info">
                <h4>{rel.title}</h4>
                <span>{formattedDate}</span>
              </div>
            </Link>
          );
        })}
      </div>
      
      <button 
        className="nd-widget-btn" 
        onClick={(e) => { 
          e.preventDefault(); 
          const t = e.currentTarget;
          t.style.transform = 'scale(0.95)'; 
          setTimeout(() => {
            if (t) t.style.transform = '';
            navigate(`/tin-tuc?category=${encodeURIComponent(article.category)}`);
          }, 150); 
        }}
      >
        Xem tất cả bài viết <ArrowRight size={16} />
      </button>
    </div>
  );
};

export default RelatedArticlesWidget;
