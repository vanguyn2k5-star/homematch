import React, { useState, useEffect } from 'react';
import { Heart, Camera, Play, Map } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';
import { useAppContext } from '../../../../context/AppContext';
import Panorama360Viewer from '../../../DesignDetails/components/MainContent/Panorama360Viewer';
import './LandGallery.css';

const LandGallery = ({ land }) => {
  const { favorites, toggleFavorite } = useAppContext();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const isFavorite = favorites.some(f => f.id === land?.id);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);

  const images = land?.images?.length > 0 ? land.images : [land?.img || '/images/thiet-ke/preview/modern-024-1.jpg'];
  const slides = images.map(src => ({ src }));

  const has360 = land?.virtualTour?.enabled;
  
  const show360 = searchParams.get('view') === '360';

  const openLightbox = (index) => {
    setPhotoIndex(index);
    setLightboxOpen(true);
  };

  const handleOpen360 = () => {
    searchParams.set('view', '360');
    setSearchParams(searchParams);
  };

  if (show360 && has360) {
    return (
      <div className="ld-gallery-container" style={{ position: 'relative', minHeight: '680px', height: 'auto', display: 'block' }}>
        <Panorama360Viewer 
          design={land} 
          onClose={() => {
            searchParams.delete('view');
            setSearchParams(searchParams);
          }} 
        />
      </div>
    );
  }

  if (show360 && !has360) {
    return (
      <div className="ld-gallery-container" style={{ position: 'relative', height: '500px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
        <Camera size={48} color="#94a3b8" style={{ marginBottom: '16px' }} />
        <h3 style={{ fontSize: '18px', fontWeight: 600, color: '#0f172a', marginBottom: '8px' }}>360° chưa khả dụng cho khu đất này</h3>
        <p style={{ color: '#64748b', marginBottom: '24px' }}>Hình ảnh toàn cảnh 360° đang được cập nhật.</p>
        <button 
          className="ld-btn-orange" 
          onClick={() => {
            searchParams.delete('view');
            setSearchParams(searchParams);
          }}
          style={{ padding: '10px 20px', borderRadius: '8px', border: 'none', backgroundColor: '#EA580C', color: 'white', cursor: 'pointer', fontWeight: 600 }}
        >
          Tiếp tục xem ảnh
        </button>
      </div>
    );
  }

  return (
    <div className="ld-gallery-container">
      {/* Large Image on Left */}
      <div className="ld-gallery-main" onClick={() => openLightbox(0)} style={{ cursor: 'pointer' }}>
        <img
          src={images[0]}
          alt={land?.title}
          className="ld-gallery-img"
          onError={(event) => {
            event.currentTarget.src = '/images/muadat/land-1.jpg';
          }}
        />
        
        {land?.isHot && (
          <div className="ld-badge-match">
            ⭐ Đang hot
          </div>
        )}
        
        <button 
          className={`ld-btn-favorite ${isFavorite ? 'active' : ''}`} 
          onClick={(e) => { 
            e.stopPropagation(); 
            if (land) {
              toggleFavorite({
                id: land.id,
                title: land.title,
                price: land.price,
                location: land.location,
                img: land.img || images[0],
                type: 'land'
              });
            }
          }}
          style={{ color: isFavorite ? '#ef4444' : '' }}
        >
          <Heart size={20} fill={isFavorite ? '#ef4444' : 'none'} />
        </button>

        {/* Dimension Overlay */}
        {land?.dimensions && (
          <div className="ld-dimension-overlay">
            <svg className="ld-dimension-line" viewBox="0 0 100 10" preserveAspectRatio="none">
              <polyline points="0,10 5,0 95,0 100,10" fill="none" stroke="white" strokeWidth="2" strokeDasharray="5,5" />
            </svg>
            <span className="ld-dimension-text">{land.dimensions.split('x')[0]}m mặt tiền</span>
          </div>
        )}

        <div className="ld-gallery-actions">
          <button 
            className="ld-gallery-action-btn" 
            onClick={(e) => { e.stopPropagation(); handleOpen360(); }}
          >
            <Camera size={14} /> 360° View
          </button>
          <button 
            className="ld-gallery-action-btn" 
            onClick={(e) => { e.stopPropagation(); document.getElementById('ld-map-section')?.scrollIntoView({behavior: 'smooth'}); }}
          >
            <Map size={14} /> Bản đồ
          </button>
        </div>
      </div>

      {/* 3 Stacked Images on Right */}
      <div className="ld-gallery-side">
        <div className="ld-gallery-side-img" onClick={() => images.length > 1 && openLightbox(1)} style={{ cursor: images.length > 1 ? 'pointer' : 'default' }}>
          {images.length > 1 ? (
            <img src={images[1]} alt="Land 2" className="ld-gallery-img" onError={(event) => { event.currentTarget.src = '/images/muadat/land-2.jpg'; }} />
          ) : (
            <div style={{width: '100%', height: '100%', backgroundColor: '#f1f5f9'}} />
          )}
        </div>
        <div className="ld-gallery-side-img" onClick={() => images.length > 2 && openLightbox(2)} style={{ cursor: images.length > 2 ? 'pointer' : 'default' }}>
          {images.length > 2 ? (
            <img src={images[2]} alt="Land 3" className="ld-gallery-img" onError={(event) => { event.currentTarget.src = '/images/muadat/land-3.jpg'; }} />
          ) : (
            <div style={{width: '100%', height: '100%', backgroundColor: '#f1f5f9'}} />
          )}
        </div>
        <div className="ld-gallery-side-img" onClick={() => images.length > 3 && openLightbox(3)} style={{ cursor: images.length > 3 ? 'pointer' : 'default' }}>
          {images.length > 3 ? (
            <>
              <img src={images[3]} alt="Land 4" className="ld-gallery-img" onError={(event) => { event.currentTarget.src = '/images/muadat/land-4.jpg'; }} />
              {images.length > 4 && (
                <div className="ld-gallery-overlay">
                  <span>+ {images.length - 4} ảnh</span>
                </div>
              )}
            </>
          ) : (
            <div style={{width: '100%', height: '100%', backgroundColor: '#f1f5f9'}} />
          )}
        </div>
      </div>

      <Lightbox
        open={lightboxOpen}
        close={() => setLightboxOpen(false)}
        index={photoIndex}
        slides={slides}
      />
    </div>
  );
};

export default LandGallery;
