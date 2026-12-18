import React, { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';
import './LandActualImages.css';

const LandActualImages = ({ land }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const images = land?.images?.map((src, idx) => ({ src, caption: `Hình ảnh ${idx + 1}` })) || [
    { src: '/images/thiet-ke/preview/modern-024-1.jpg', caption: 'Mặt trước lô đất' },
    { src: '/images/thiet-ke/preview/modern-024-2.jpg', caption: 'Mặt sau lô đất' },
    { src: '/images/thiet-ke/preview/modern-024-3.jpg', caption: 'Đường trước nhà' },
    { src: '/images/thiet-ke/preview/modern-024-4.jpg', caption: 'Đường bên trái' },
    { src: '/images/thiet-ke/preview/minimal-017-1.jpg', caption: 'Đường bên phải' },
  ];

  const handleScroll = (dir) => {
    if (scrollRef.current) {
      const scrollAmount = 200;
      scrollRef.current.scrollBy({ left: dir === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };

  const openLightbox = (index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <div className="ld-block">
      <h3 className="ld-block-title">Hình ảnh thực tế</h3>
      
      <div className="ld-actual-images-wrap">
        <button className="ld-carousel-btn left" onClick={() => handleScroll('left')}>
          <ChevronLeft size={20} />
        </button>

        <div className="ld-actual-images-scroll" ref={scrollRef} style={{ display: 'flex', overflowX: 'auto', gap: '12px', scrollBehavior: 'smooth', scrollbarWidth: 'none' }}>
          {images.map((item, index) => (
            <div 
              key={index} 
              className={`ld-actual-img-item ${activeIndex === index ? 'active' : ''}`}
              onClick={() => { setActiveIndex(index); openLightbox(index); }}
              style={{ minWidth: '160px', cursor: 'pointer' }}
            >
              <div className="ld-actual-img-box">
                <img src={item.src} alt={item.caption} style={{ width: '100%', height: '120px', objectFit: 'cover', borderRadius: '8px' }} />
              </div>
              <div className="ld-actual-caption">{item.caption}</div>
            </div>
          ))}
        </div>

        <button className="ld-carousel-btn right" onClick={() => handleScroll('right')}>
          <ChevronRight size={20} />
        </button>
      </div>

      <Lightbox
        open={lightboxOpen}
        close={() => setLightboxOpen(false)}
        index={lightboxIndex}
        slides={images.map(img => ({ src: img.src }))}
      />
    </div>
  );
};

export default LandActualImages;
