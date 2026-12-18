import React from 'react';
import { useNavigate } from 'react-router-dom';
import { mockLands } from '../../../../data/mockLands';
import { MapPin, Expand, Heart } from 'lucide-react';
import './SimilarLands.css';
import { useAppContext } from '../../../../context/AppContext';

const SimilarLands = ({ land }) => {
  const navigate = useNavigate();
  const { toggleFavorite, isFavorite } = useAppContext();

  // Find similar lands based on category or location, exclude current land
  const similarLands = mockLands
    .filter(l => l.id !== land?.id)
    .filter(l => l.category === land?.category || l.location?.includes(land?.address?.district || ''))
    .slice(0, 4);

  if (similarLands.length === 0) return null;

  return (
    <div className="ld-similar-lands">
      <h2 className="ld-similar-title">Đất tương tự</h2>
      <div className="ld-similar-grid">
        {similarLands.map(item => {
          const favorited = isFavorite(item.id);
          const pricePerM2 = item.priceVal && item.area ? Math.round(item.priceVal / item.area / 1000000) : 0;
          return (
            <div key={item.id} className="ld-similar-card" onClick={() => navigate(`/chi-tiet-dat/${item.id}`)}>
              <div className="ld-similar-img-wrapper">
                <img src={item.img} alt={item.title} className="ld-similar-img" />
                <button 
                  className={`ld-similar-fav-btn ${favorited ? 'active' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite({
                      id: item.id,
                      title: item.title,
                      price: item.price,
                      location: item.location,
                      img: item.img,
                      type: 'land'
                    });
                  }}
                  style={{ color: favorited ? '#ef4444' : '' }}
                >
                  <Heart size={18} fill={favorited ? '#ef4444' : 'none'} />
                </button>
              </div>
              <div className="ld-similar-content">
                <div className="ld-similar-price">{item.price} <span style={{fontSize:'12px', color:'#64748b', fontWeight:'normal'}}>({pricePerM2} tr/m²)</span></div>
                <h3 className="ld-similar-name">{item.title}</h3>
                <div className="ld-similar-loc">
                  <MapPin size={14} />
                  <span>{item.location}</span>
                </div>
                <div className="ld-similar-meta">
                  <div className="ld-similar-meta-item">
                    <Expand size={14} />
                    <span>{item.area} m²</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SimilarLands;
