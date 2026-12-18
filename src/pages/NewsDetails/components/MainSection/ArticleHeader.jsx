import React, { useState } from 'react';
import { Clock, Calendar, Eye, Heart, Share2, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useArticles } from '../../../../context/ArticlesContext';
import './ArticleHeader.css';

const ArticleHeader = ({ article }) => {
  const { favorites, toggleFavorite } = useArticles();
  const [shareText, setShareText] = useState('Chia sẻ');
  
  const isFavorited = favorites.includes(article.id);

  const handleShare = async (e) => {
    e.preventDefault();
    const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150);

    try {
      if (navigator.share) {
        await navigator.share({
          title: article.title,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setShareText('Đã copy!');
        setTimeout(() => setShareText('Chia sẻ'), 2000);
      }
    } catch (err) {
      console.log('Lỗi chia sẻ:', err);
    }
  };

  const handleFavorite = (e) => {
    e.preventDefault();
    const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150);
    toggleFavorite(article.id);
  };

  const dateObj = new Date(article.publishedAt);
  const formattedDate = `${String(dateObj.getDate()).padStart(2, '0')}/${String(dateObj.getMonth() + 1).padStart(2, '0')}/${dateObj.getFullYear()}`;

  return (
    <div className="ah-wrapper">
      <div className="ah-tags">
        <Link to={`/tin-tuc?category=${encodeURIComponent(article.category)}`} className="ah-tag active" style={{ textDecoration: 'none' }}>
          {article.category}
        </Link>
        {article.tags.map((tag, idx) => (
          <Link to={`/tin-tuc?search=${encodeURIComponent(tag)}`} key={idx} className="ah-tag" style={{ textDecoration: 'none' }}>
            #{tag}
          </Link>
        ))}
      </div>
      
      <h1 className="ah-title">{article.title}</h1>
      
      <p className="ah-sapo">
        {article.excerpt}
      </p>
      
      <div className="ah-meta-row">
        <div className="ah-author-info">
          <img className="ah-author-avatar" src={article.author.avatar} alt={article.author.name} />
          <div className="ah-author-text">
            <div className="ah-author-name">
              {article.author.name} <CheckCircle2 size={12} className="ah-author-badge" />
            </div>
            <div className="ah-author-role">{article.author.role}</div>
          </div>
        </div>
        
        <div className="ah-meta-stats">
          <span className="ah-meta-item"><Clock size={14} /> {article.readingTime} phút đọc</span>
          <span className="ah-meta-item"><Calendar size={14} /> {formattedDate}</span>
          <span className="ah-meta-item"><Eye size={14} /> {(article.views / 1000).toFixed(1)}K</span>
        </div>
        
        <div className="ah-actions">
          <button 
            className="ah-btn-action" 
            onClick={handleFavorite}
            style={{ color: isFavorited ? '#F43F5E' : 'inherit' }}
          >
            <Heart size={16} fill={isFavorited ? '#F43F5E' : 'none'} /> 
            {isFavorited ? 'Đã lưu' : 'Lưu bài viết'}
          </button>
          <button className="ah-btn-action" onClick={handleShare}>
            <Share2 size={16} /> {shareText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ArticleHeader;
