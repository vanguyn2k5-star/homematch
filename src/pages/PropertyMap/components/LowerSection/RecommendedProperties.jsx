import React from 'react';
import { ChevronLeft, ChevronRight, Heart, MapPin, ChevronDown } from 'lucide-react';
import { useMapContext } from '../../context/MapContext';
import { useAppContext } from '../../../../context/AppContext';
import { useNavigate } from 'react-router-dom';
import './RecommendedProperties.css';

const RecommendedProperties = () => {
  const { allProperties } = useMapContext();
  const { favorites, toggleFavorite } = useAppContext();
  const navigate = useNavigate();
  const carouselRef = React.useRef(null);

  // Pick top 4 featured properties
  const properties = allProperties.filter(p => p.featured).slice(0, 8); // more properties for scrolling

  if (properties.length === 0) return null;

  const scrollLeft = () => {
    if (carouselRef.current) carouselRef.current.scrollBy({ left: -300, behavior: 'smooth' });
  };

  const scrollRight = () => {
    if (carouselRef.current) carouselRef.current.scrollBy({ left: 300, behavior: 'smooth' });
  };

  return (
    <div className="pm-rec-section">
      {/* Section Header */}
      <div className="pm-rec-header">
        <div className="pm-rec-header-left">
          <h2 className="pm-rec-title">Phù hợp nhất với bạn</h2>
          <div className="pm-rec-sort">
            <span>Sắp xếp:</span>
            <strong>Phù hợp nhất</strong>
            <ChevronDown size={14} />
          </div>
        </div>
      </div>

      {/* Carousel */}
      <div className="pm-rec-carousel">
        <button className="pm-rec-arrow left" onClick={(e) => { e.preventDefault(); scrollLeft(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}><ChevronLeft size={20} /></button>
        
        <div className="pm-rec-grid" ref={carouselRef} style={{ overflowX: 'auto', scrollBehavior: 'smooth', scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
          {properties.map((item, i) => {
            const isFav = favorites?.some(f => String(f.id) === String(item.originalId));
            return (
              <div key={i} className="pm-rec-card" onClick={() => navigate(item.propertyUrl)} style={{ cursor: 'pointer', flexShrink: 0 }}>
                <div className="pm-rec-card-img">
                  <img src={item.thumbnail} alt={item.title} />
                  <div className="pm-rec-badge" style={{ background: item.type === 'house' ? '#10B981' : '#F59E0B' }}>{item.type === 'house' ? 'Nhà' : 'Đất'}</div>
                  <button 
                    className={`pm-rec-fav ${isFav ? 'active' : ''}`} 
                    onClick={(e) => { 
                      e.stopPropagation();
                      e.preventDefault(); 
                      if (toggleFavorite) toggleFavorite({
                        id: item.originalId,
                        title: item.title,
                        price: item.priceFormatted,
                        location: item.location.address,
                        img: item.thumbnail
                      });
                    }}
                    style={{ color: isFav ? '#ef4444' : '' }}
                  >
                    <Heart size={14} fill={isFav ? '#ef4444' : 'none'} />
                  </button>
                </div>
                <div className="pm-rec-card-body">
                  <h4 className="pm-rec-card-title">{item.title}</h4>
                  <div className="pm-rec-card-loc"><MapPin size={12} /> {item.location.address}</div>
                  <div className="pm-rec-card-specs">{item.area ? `${item.area}m²` : ''} {item.bedrooms ? `· ${item.bedrooms} PN` : ''}</div>
                  <div className="pm-rec-card-price">
                    <span className="pm-rec-price">{item.priceFormatted}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <button className="pm-rec-arrow right" onClick={(e) => { e.preventDefault(); scrollRight(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}><ChevronRight size={20} /></button>
      </div>
    </div>
  );
};

export default RecommendedProperties;
