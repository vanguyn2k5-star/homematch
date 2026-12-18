import React from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useArchitects } from '../../../../context/ArchitectsContext';
import { useArticles } from '../../../../context/ArticlesContext';
import './SidebarWidgets.css';

const AuthorWidget = ({ article }) => {
  const navigate = useNavigate();
  const { architects } = useArchitects();
  const { articles } = useArticles();

  if (!article || !article.author) return null;

  // Find real architect data if author is an architect
  const architect = article.author.id ? architects.find(a => String(a.id) === String(article.author.id)) : null;
  
  // Calculate real article count for this author
  const authorArticleCount = articles.filter(a => a.author && a.author.id === article.author.id).length;

  return (
    <div className="nd-widget">
      <h3 className="nd-widget-title">Tác giả bài viết</h3>
      
      <div 
        className="nd-author-header" 
        onClick={(e) => { 
          if (article.author.id) {
            e.preventDefault(); 
            navigate(`/kien-truc-su/${article.author.id}`);
          }
        }}
        style={{ cursor: article.author.id ? 'pointer' : 'default' }}
      >
        <img src={architect ? architect.avatar : article.author.avatar} alt={architect ? architect.name : article.author.name} className="nd-author-avatar" />
        <div className="nd-author-info">
          <h4>
            {architect ? architect.name : article.author.name} 
            {architect && architect.verified && <CheckCircle2 size={14} className="badge" style={{ color: '#3b82f6', marginLeft: '4px' }} />}
          </h4>
          <p>{architect ? architect.title : article.author.role}</p>
        </div>
      </div>
      
      <p className="nd-author-bio">
        {architect ? architect.bio : "Chuyên gia thường xuyên chia sẻ kiến thức hữu ích về bất động sản và thiết kế."}
      </p>
      
      <div className="nd-author-stats">
        <div className="stat-item">
          <span className="stat-value">{authorArticleCount}</span>
          <span className="stat-label">Bài viết</span>
        </div>
        {architect && (
          <>
            <div className="stat-item">
              <span className="stat-value">{architect.experienceYears} năm</span>
              <span className="stat-label">Kinh nghiệm</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">{architect.projectsCount}</span>
              <span className="stat-label">Dự án</span>
            </div>
          </>
        )}
      </div>
      
      {article.author.id && (
        <button 
          className="nd-widget-btn" 
          onClick={(e) => { 
            e.preventDefault(); 
            const t = e.currentTarget;
            t.style.transform = 'scale(0.95)'; 
            setTimeout(() => {
              if (t) t.style.transform = '';
              navigate(`/kien-truc-su/${article.author.id}`);
            }, 150); 
          }}
        >
          Xem hồ sơ tác giả <ArrowRight size={16} />
        </button>
      )}
    </div>
  );
};

export default AuthorWidget;
