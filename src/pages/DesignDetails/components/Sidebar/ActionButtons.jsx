import React from 'react';
import { Heart, LayoutGrid, Share2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../../../context/AppContext';
import './ActionButtons.css';

const ActionButtons = ({ design }) => {
  const navigate = useNavigate();
  const { toggleFavorite, isFavorite, addToCompare } = useAppContext();

  const [copied, setCopied] = React.useState(false);

  const handleCompare = () => {
    if (design) {
      addToCompare(design);
    }
    navigate('/so-sanh-thiet-ke');
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const designObj = design || { id: 1, title: 'Modern House' };
  const favorited = isFavorite(designObj.id);

  return (
    <div className="dd-v2-action-buttons">
      <button className={`action-btn ${favorited ? 'active' : ''}`} onClick={() => toggleFavorite(designObj)} style={{ color: favorited ? '#ef4444' : '' }}>
        <Heart size={16} fill={favorited ? '#ef4444' : 'none'} /> {favorited ? 'Đã lưu' : 'Lưu thiết kế'}
      </button>
      <button className="action-btn" onClick={handleCompare}>
        <LayoutGrid size={16} /> So sánh
      </button>
      <button className="action-btn" onClick={handleShare}>
        <Share2 size={16} /> {copied ? 'Đã copy!' : 'Chia sẻ'}
      </button>
    </div>
  );
};

export default ActionButtons;
