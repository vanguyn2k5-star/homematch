import React, { useState, useEffect, useRef } from 'react';
import { Heart, Play, Maximize2, X, ChevronLeft, ChevronRight, Box, Grid as GridIcon, Image as ImageIcon } from 'lucide-react';
import { useAppContext } from '../../../../context/AppContext';
import { useLocation } from 'react-router-dom';
import Panorama360Viewer from '../../../DesignDetails/components/MainContent/Panorama360Viewer';
import { buildPropertyVirtualTour } from '../../../../data/propertyAssets';
import './PropertyGallery.css';

const photoLabels = [
  'Mặt tiền chính ngôi nhà',
  'Phòng khách sang trọng',
  'Khu vực bếp & bàn ăn gia đình',
  'Phòng ngủ Master ấm cúng',
  'Phòng ngủ thứ 2 tiện nghi',
  'Phòng tắm Master hiện đại',
  'Sân thượng & không gian thư giãn',
  'Sân vườn xanh mát & tiểu cảnh',
  'Ban công thoáng đãng đón ánh sáng',
  'Góc làm việc & đọc sách yên tĩnh'
];

const PropertyGallery = ({ property }) => {
  const { toggleFavorite, isFavorite } = useAppContext();
  const location = useLocation();
  const favorited = property ? isFavorite(property.id) : false;

  const rawCover = Array.isArray(property?.img) ? property.img[0] : (property?.img || property?.image);
  const houseNumMatch = rawCover?.match(/nha-(\d+)/) || (property?.previews && property.previews[0]?.match(/nha-(\d+)/));
  const houseNum = houseNumMatch
    ? parseInt(houseNumMatch[1], 10)
    : (property?.id ? ((((parseInt(property.id) || 1) - 1) % 4) + 1) : 1);
  const fallbackCover = rawCover || `/images/muanha/nha-${houseNum}.jpg`;

  // Always build exactly 10 preview images for the house
  const previewList = (property?.previews && property.previews.length >= 10)
    ? property.previews
    : Array.from({ length: 10 }, (_, i) => `/images/muanha/preview/nha-${houseNum}.${i + 1}.png`);

  const galleryImages = previewList;

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [viewMode, setViewMode] = useState('slideshow'); // 'slideshow' | 'grid'
  const [show360, setShow360] = useState(() => {
    const params = new URLSearchParams(location.search);
    return params.get('view') === '360';
  });

  const openLightbox = (index = 0, mode = 'slideshow') => {
    setLightboxIndex(index);
    setViewMode(mode);
    setLightboxOpen(true);
  };

  const closeLightbox = () => setLightboxOpen(false);
  const lightboxPrev = () => setLightboxIndex(prev => (prev - 1 + galleryImages.length) % galleryImages.length);
  const lightboxNext = () => setLightboxIndex(prev => (prev + 1) % galleryImages.length);

  useEffect(() => {
    if (!lightboxOpen) return;
    const handler = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') lightboxPrev();
      if (e.key === 'ArrowRight') lightboxNext();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [lightboxOpen, galleryImages.length]);

  const activeTour = (property?.virtualTour?.scenes?.length >= 10)
    ? property.virtualTour
    : buildPropertyVirtualTour(property);
  const has360 = Boolean(activeTour?.enabled && activeTour?.scenes?.length > 0);

  const container360Ref = useRef(null);

  useEffect(() => {
    if (show360) {
      const timer = setTimeout(() => {
        container360Ref.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [show360]);

  if (show360 && has360) {
    return (
      <div 
        ref={container360Ref} 
        className="pd-gallery-container" 
        style={{ position: 'relative', minHeight: '620px', height: 'auto', display: 'block' }}
      >
        <Panorama360Viewer 
          design={{ ...property, virtualTour: activeTour }} 
          onClose={() => {
            setShow360(false);
            const params = new URLSearchParams(window.location.search);
            params.delete('view');
            const newUrl = `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ''}`;
            window.history.replaceState({}, '', newUrl);
          }} 
        />
      </div>
    );
  }

  return (
    <>
      <div className="pd-gallery-container">
        {/* Large Main Cover on Left */}
        <div className="pd-gallery-main">
          <img 
            src={fallbackCover} 
            alt="Main Property" 
            className="pd-gallery-img" 
            onClick={() => openLightbox(0)}
            style={{ cursor: 'pointer' }}
            onError={(e) => { e.currentTarget.src = galleryImages[0] || `/images/muanha/nha-1.jpg`; }}
          />
          <div className="pd-badge-match">
            ⭐ 97% phù hợp
          </div>
          <button 
            className={`pd-btn-favorite ${favorited ? 'active' : ''}`} 
            onClick={(e) => { 
              e.preventDefault(); 
              if (property) toggleFavorite(property);
            }}
            style={{ color: favorited ? '#ef4444' : '' }}
          >
            <Heart size={20} fill={favorited ? '#ef4444' : 'none'} />
          </button>
          <div className="pd-gallery-actions">
            <button className="pd-gallery-action-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>
              <Play size={14} style={{fill: 'currentColor'}} /> Video
            </button>
            {has360 && (
              <button 
                className="pd-gallery-action-btn pd-gallery-action-360" 
                onClick={() => {
                  setShow360(true);
                  const params = new URLSearchParams(window.location.search);
                  params.set('view', '360');
                  const newUrl = `${window.location.pathname}?${params.toString()}`;
                  window.history.replaceState({}, '', newUrl);
                }}
              >
                <Box size={14} /> 360° Tour
              </button>
            )}
            <button className="pd-gallery-action-btn" onClick={() => openLightbox(0)}>
              <Maximize2 size={14} /> Xem 10 ảnh
            </button>
          </div>
        </div>

        {/* 3 Stacked Preview Images on Right */}
        <div className="pd-gallery-side">
          {/* Side Image 1 - Phòng khách */}
          <div className="pd-gallery-side-img" onClick={() => openLightbox(1)} style={{ cursor: 'pointer' }}>
            <img 
              src={galleryImages[1] || galleryImages[0]} 
              alt="Phòng khách" 
              className="pd-gallery-img" 
              onError={(e) => { e.currentTarget.src = `/images/muanha/preview/nha-1.2.png`; }}
            />
          </div>

          {/* Side Image 2 - Khu bếp & bàn ăn */}
          <div className="pd-gallery-side-img" onClick={() => openLightbox(2)} style={{ cursor: 'pointer' }}>
            <img 
              src={galleryImages[2] || galleryImages[1]} 
              alt="Khu vực bếp" 
              className="pd-gallery-img" 
              onError={(e) => { e.currentTarget.src = `/images/muanha/preview/nha-1.3.png`; }}
            />
          </div>

          {/* Side Image 3 with Overlay to view all 10 - Phòng ngủ Master */}
          <div 
            className="pd-gallery-side-img" 
            onClick={() => openLightbox(3)} 
            style={{ cursor: 'pointer' }}
          >
            <img 
              src={galleryImages[3] || galleryImages[2]} 
              alt="Phòng ngủ Master" 
              className="pd-gallery-img" 
              onError={(e) => { e.currentTarget.src = `/images/muanha/preview/nha-1.4.png`; }}
            />
            <div 
              className="pd-gallery-overlay"
              onClick={(e) => {
                e.stopPropagation();
                openLightbox(0, 'grid');
              }}
            >
              <div className="pd-overlay-content">
                <span className="pd-overlay-count">+ 7 ảnh</span>
                <span className="pd-overlay-sub">Xem tất cả 10 ảnh</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Redesigned Fullscreen 10-Photos Lightbox Modal */}
      {lightboxOpen && (
        <div className="pd-lightbox-modal" onClick={closeLightbox}>
          {/* Modal Header */}
          <div className="pd-lightbox-header" onClick={(e) => e.stopPropagation()}>
            <div className="pd-lightbox-title-area">
              <h4 className="pd-lightbox-title">{property?.title || 'Bộ sưu tập hình ảnh'}</h4>
              <span className="pd-lightbox-counter-badge">10 ảnh chụp</span>
            </div>

            <div className="pd-lightbox-tabs">
              <button 
                className={`pd-lightbox-tab-btn ${viewMode === 'slideshow' ? 'active' : ''}`}
                onClick={() => setViewMode('slideshow')}
              >
                <ImageIcon size={16} /> Trình chiếu
              </button>
              <button 
                className={`pd-lightbox-tab-btn ${viewMode === 'grid' ? 'active' : ''}`}
                onClick={() => setViewMode('grid')}
              >
                <GridIcon size={16} /> Lưới 10 ảnh
              </button>
            </div>

            <button className="pd-lightbox-close-btn" onClick={closeLightbox}>
              <X size={18} /> Đóng (Esc)
            </button>
          </div>

          {/* Modal Body */}
          <div className="pd-lightbox-body" onClick={(e) => e.stopPropagation()}>
            {viewMode === 'slideshow' ? (
              <>
                {/* Main Viewing Area */}
                <div className="pd-lightbox-main-view">
                  <button 
                    className="pd-lightbox-nav-btn prev" 
                    onClick={lightboxPrev}
                    title="Ảnh trước (Mũi tên trái)"
                  >
                    <ChevronLeft size={28} />
                  </button>

                  <img 
                    key={lightboxIndex}
                    src={galleryImages[lightboxIndex]} 
                    alt={`Photo ${lightboxIndex + 1}`} 
                    className="pd-lightbox-main-img" 
                    onError={(e) => { e.currentTarget.src = `/images/muanha/preview/nha-1.${lightboxIndex + 1}.png`; }}
                  />

                  <button 
                    className="pd-lightbox-nav-btn next" 
                    onClick={lightboxNext}
                    title="Ảnh tiếp theo (Mũi tên phải)"
                  >
                    <ChevronRight size={28} />
                  </button>

                  <div className="pd-lightbox-photo-caption">
                    Ảnh {lightboxIndex + 1} / 10 • {photoLabels[lightboxIndex] || `Góc chụp ${lightboxIndex + 1}`}
                  </div>
                </div>

                {/* Bottom 10 Thumbnails Strip */}
                <div className="pd-lightbox-thumb-strip">
                  {galleryImages.map((img, idx) => (
                    <div 
                      key={idx} 
                      className={`pd-lightbox-thumb-item ${lightboxIndex === idx ? 'active' : ''}`}
                      onClick={() => setLightboxIndex(idx)}
                      title={`Xem ảnh ${idx + 1}: ${photoLabels[idx] || ''}`}
                    >
                      <img 
                        src={img} 
                        alt={`Thumb ${idx + 1}`} 
                        className="pd-lightbox-thumb-img"
                        onError={(e) => { e.currentTarget.src = `/images/muanha/preview/nha-1.${idx + 1}.png`; }}
                      />
                      <span className="pd-lightbox-thumb-idx">{idx + 1}</span>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              /* Grid View of all 10 Photos */
              <div className="pd-lightbox-grid-view">
                <div className="pd-lightbox-grid-container">
                  {galleryImages.map((img, idx) => (
                    <div 
                      key={idx} 
                      className="pd-lightbox-grid-card"
                      onClick={() => {
                        setLightboxIndex(idx);
                        setViewMode('slideshow');
                      }}
                    >
                      <span className="pd-lightbox-grid-badge">#{idx + 1}</span>
                      <img 
                        src={img} 
                        alt={`Photo ${idx + 1}`} 
                        className="pd-lightbox-grid-img"
                        onError={(e) => { e.currentTarget.src = `/images/muanha/preview/nha-1.${idx + 1}.png`; }}
                      />
                      <div className="pd-lightbox-grid-label">
                        {photoLabels[idx] || `Góc chụp ${idx + 1}`}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default PropertyGallery;
