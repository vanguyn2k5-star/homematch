import React from 'react';
import { useNavigate } from 'react-router-dom';
import './DesignStyles.css';

const getStyleImage = (style) => {
  const map = {
    'modern': 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&q=80',
    'minimalist': 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&q=80',
    'classic': 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=400&q=80',
    'scandinavian': 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=400&q=80',
    'indochine': 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&q=80',
    'tropical': 'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=400&q=80',
    'japandi': '/images/phong-cach/japandi.jpg',
    'luxury': 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=400&q=80',
    'contemporary': 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?w=400&q=80',
    'traditional': 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=400&q=80'
  };
  return map[style.toLowerCase()] || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&q=80';
};

const mapToStyleId = (style) => {
  const map = {
    'modern': 'hien-dai',
    'minimalist': 'toi-gian',
    'japandi': 'japandi',
    'classic': 'tan-co-dien',
    'indochine': 'indochine',
    'luxury': 'luxury',
    'contemporary': 'duong-dai',
    'traditional': 'truyen-thong'
  };
  return map[style.toLowerCase()] || style.toLowerCase();
};

const DesignStyles = ({ architect }) => {
  const navigate = useNavigate();

  if (!architect || !architect.styles || architect.styles.length === 0) return null;

  return (
    <div className="ad-card">
      <h3 className="ad-card-title">Phong cách thế mạnh</h3>
      
      <div className="ds-grid">
        {architect.styles.map((style, idx) => (
          <div 
            key={idx} 
            className="ds-item" 
            onClick={() => navigate(`/thiet-ke?architect=${architect.id}&style=${mapToStyleId(style)}`)}
            style={{ cursor: 'pointer' }}
          >
            <div className="ds-image-wrap">
              <img src={getStyleImage(style)} alt={style} />
            </div>
            <p className="ds-name" style={{ textTransform: 'capitalize' }}>{style}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DesignStyles;
