import React from 'react';
import { ThumbsUp, ThumbsDown } from 'lucide-react';
import { useArticles } from '../../../../context/ArticlesContext';
import './ArticleFeedback.css';

const ArticleFeedback = ({ article }) => {
  const { likedArticles, dislikedArticles, toggleLike, toggleDislike } = useArticles();

  const isLiked = likedArticles.includes(article.id);
  const isDisliked = dislikedArticles.includes(article.id);

  const handleLike = (e) => {
    e.preventDefault();
    const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150);
    toggleLike(article.id);
  };

  const handleDislike = (e) => {
    e.preventDefault();
    const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150);
    toggleDislike(article.id);
  };

  return (
    <div className="af-wrapper">
      <div className="af-content">
        <h4>Bài viết hữu ích với bạn?</h4>
        <p>Chia sẻ cảm nhận để chúng tôi cải thiện nội dung tốt hơn.</p>
      </div>
      <div className="af-actions">
        <button 
          className={`af-btn positive ${isLiked ? 'active' : ''}`} 
          onClick={handleLike}
          style={{ background: isLiked ? '#dcfce7' : '', color: isLiked ? '#166534' : '' }}
        >
          <ThumbsUp size={16} /> Hữu ích ({article.likes + (isLiked ? 1 : 0)})
        </button>
        <button 
          className={`af-btn negative ${isDisliked ? 'active' : ''}`} 
          onClick={handleDislike}
          style={{ background: isDisliked ? '#fee2e2' : '', color: isDisliked ? '#991b1b' : '' }}
        >
          <ThumbsDown size={16} /> Chưa hữu ích ({isDisliked ? 1 : 0})
        </button>
      </div>
    </div>
  );
};

export default ArticleFeedback;
