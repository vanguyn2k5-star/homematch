import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Heart, Share2, Maximize2, Play, X, ChevronLeft, ChevronRight, Box } from 'lucide-react';
import { useAppContext } from '../../../../context/AppContext';
import Panorama360Viewer from './Panorama360Viewer';
import './DesignGallery.css';

const DesignGallery = ({ design }) => {
  const { toggleFavorite, isFavorite } = useAppContext();
  const [searchParams, setSearchParams] = useSearchParams();
  
  const designObj = design || { id: 1, title: 'Modern House' };
  const favorited = isFavorite(designObj.id);
  
  // Lấy gallery images từ design data - ưu tiên bộ previews (8-10 ảnh), fallback sang các ảnh xem trước chất lượng cao
  const defaultPreviews = [
    '/images/thiet-ke/preview/modern-024-1.jpg',
    '/images/thiet-ke/preview/modern-024-2.jpg',
    '/images/thiet-ke/preview/modern-024-3.jpg',
    '/images/thiet-ke/preview/modern-024-4.jpg',
    '/images/thiet-ke/preview/modern-024-5.jpg',
    '/images/thiet-ke/preview/modern-024-6.jpg',
    '/images/thiet-ke/preview/modern-024-7.jpg',
    '/images/thiet-ke/preview/modern-024-8.jpg'
  ];

  const rawImages = (design?.previews && design.previews.length > 1) 
    ? design.previews 
    : (design?.images && design.images.length > 1)
      ? design.images
      : (design?.previews && design.previews.length === 1 && !defaultPreviews.includes(design.previews[0]))
        ? [design.previews[0], ...defaultPreviews.slice(1)]
        : defaultPreviews;
  const galleryImages = Array.from(new Set(rawImages.filter(Boolean)));

  const [activeImage, setActiveImage] = useState(galleryImages[0]);

  React.useEffect(() => {
    if (galleryImages.length > 0) {
      setActiveImage(galleryImages[0]);
    }
  }, [design?.id]);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [show360, setShow360] = useState(() => searchParams.get('view') === '360');

  const openLightbox = (index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => setLightboxOpen(false);

  const lightboxPrev = () => setLightboxIndex(prev => (prev - 1 + galleryImages.length) % galleryImages.length);
  const lightboxNext = () => setLightboxIndex(prev => (prev + 1) % galleryImages.length);

  // Keyboard navigation cho lightbox
  React.useEffect(() => {
    if (!lightboxOpen) return;
    const handler = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') lightboxPrev();
      if (e.key === 'ArrowRight') lightboxNext();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [lightboxOpen]);

  const has360 = Boolean(design?.virtualTour?.enabled && design?.virtualTour?.scenes?.length > 0);

  // Nếu đang xem 360°
  if (show360 && has360) {
    return (
      <div className="dd-v2-gallery" style={{ position: 'relative' }}>
        <Panorama360Viewer 
          design={design} 
          onClose={() => {
            setShow360(false);
            searchParams.delete('view');
            setSearchParams(searchParams);
          }} 
        />
      </div>
    );
  }

  return (
    <>
      <div className="dd-v2-gallery">
        {/* Thumbnails Column - Hiển thị toàn bộ các ảnh preview từ 1 đến 8 */}
        <div className="dd-v2-gallery-thumbs">
          {galleryImages.map((img, index) => (
            <div 
              key={index} 
              className={`dd-v2-thumb-item ${activeImage === img ? 'active' : ''}`}
              onClick={() => setActiveImage(img)}
            >
              <img src={img} alt={`Preview ${index + 1}`} />
              {index === 0 && design?.badge && (
                <div className="dd-v2-badge-top-left">
                  <span>{design.badge.text}</span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Main Image */}
        <div className="dd-v2-gallery-main">
          <img 
            src={activeImage} 
            alt={design?.title || 'Design'} 
            className="dd-v2-main-img" 
            onClick={() => openLightbox(galleryImages.indexOf(activeImage))}
            style={{ cursor: 'pointer' }}
          />
          
          {/* Top Right Actions */}
          <div className="dd-v2-gallery-actions">
            <button className={`dd-v2-btn-circle ${favorited ? 'active' : ''}`} onClick={(e) => { 
              e.preventDefault(); 
              toggleFavorite(designObj); 
            }}>
              <Heart size={18} fill={favorited ? '#ef4444' : 'none'} color={favorited ? '#ef4444' : '#0F172A'} />
            </button>
            <button className="dd-v2-btn-circle" onClick={(e) => { 
              e.preventDefault(); 
              navigator.clipboard.writeText(window.location.href);
              const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150);
            }}>
              <Share2 size={18} color="#0F172A" />
            </button>
          </div>

          {/* Bottom Actions */}
          <div className="dd-v2-gallery-bottom-actions">
            {has360 && (
              <button 
                className="dd-v2-btn-pill" 
                onClick={() => {
                  setShow360(true);
                  searchParams.set('view', '360');
                  setSearchParams(searchParams);
                }}
              >
                <Box size={16} /> 360°
              </button>
            )}
            <button className="dd-v2-btn-pill" onClick={() => openLightbox(galleryImages.indexOf(activeImage))}>
              <Maximize2 size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="dd-lightbox-overlay" onClick={closeLightbox}>
          <div className="dd-lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="dd-lightbox-close" onClick={closeLightbox}><X size={24} /></button>
            <button className="dd-lightbox-prev" onClick={lightboxPrev}><ChevronLeft size={32} /></button>
            <img src={galleryImages[lightboxIndex]} alt={`Photo ${lightboxIndex + 1}`} className="dd-lightbox-img" />
            <button className="dd-lightbox-next" onClick={lightboxNext}><ChevronRight size={32} /></button>
            <div className="dd-lightbox-counter">{lightboxIndex + 1} / {galleryImages.length}</div>
          </div>
        </div>
      )}
    </>
  );
};

export default DesignGallery;
