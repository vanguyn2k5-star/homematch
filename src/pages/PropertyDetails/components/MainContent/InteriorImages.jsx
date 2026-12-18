import React, { useState, useRef } from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import './InteriorImages.css';

const InteriorImages = ({ property }) => {
  const [activeTab, setActiveTab] = useState('all');
  const scrollRef = useRef(null);

  const tabs = [
    { id: 'all', label: 'Tất cả' },
    { id: 'living', label: 'Phòng khách' },
    { id: 'kitchen', label: 'Phòng bếp' },
    { id: 'bedroom', label: 'Phòng ngủ' },
    { id: 'bathroom', label: 'Phòng tắm' },
    { id: 'rooftop', label: 'Sân thượng' },
  ];

  const baseImages = property?.previews && property.previews.length >= 6
    ? property.previews
    : [
        '/images/thiet-ke/preview/modern-024-1.jpg',
        '/images/thiet-ke/preview/modern-024-2.jpg',
        '/images/thiet-ke/preview/modern-024-3.jpg',
        '/images/thiet-ke/preview/modern-024-4.jpg',
        '/images/thiet-ke/preview/modern-024-5.jpg',
        '/images/thiet-ke/preview/modern-024-6.jpg',
        '/images/thiet-ke/preview/modern-024-7.jpg',
        '/images/thiet-ke/preview/modern-024-8.jpg',
        '/images/thiet-ke/preview/modern-024-9.jpg',
        '/images/thiet-ke/preview/modern-024-10.jpg',
      ];

  const getFilteredImages = () => {
    if (activeTab === 'all') return baseImages;
    
    // Map room types to specific indices assuming standard mocked order
    const roomIndices = {
      'living': [1], // modern-024-2.jpg (Phòng khách)
      'kitchen': [2], // modern-024-3.jpg (Phòng bếp)
      'bedroom': [3, 9, 4], // modern-024-4.jpg, modern-024-10.jpg, modern-024-5.jpg (Phòng ngủ)
      'bathroom': [5], // modern-024-6.jpg (Phòng tắm)
      'rooftop': [6], // modern-024-7.jpg (Sân thượng)
    };

    const indices = roomIndices[activeTab] || [];
    const filtered = indices.map(idx => baseImages[idx]).filter(Boolean);
    return filtered.length > 0 ? filtered : baseImages;
  };

  const images = getFilteredImages();

  const handleScroll = (dir) => {
    if (scrollRef.current) {
      const scrollAmount = dir === 'right' ? 300 : -300;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="pd-block">
      <h3 className="pd-block-title">Hình ảnh nội thất</h3>
      
      <div className="pd-interior-tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`pd-interior-tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="pd-interior-gallery-wrap" style={{ position: 'relative' }}>
        <button 
          className="pd-interior-next-btn left-btn" 
          onClick={() => handleScroll('left')}
          style={{ position: 'absolute', left: '-15px', top: '50%', transform: 'translateY(-50%)', zIndex: 10, background: 'white', borderRadius: '50%', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', border: 'none', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
        >
          <ChevronLeft size={20} />
        </button>

        <div className="pd-interior-gallery" ref={scrollRef} style={{ display: 'flex', overflowX: 'auto', gap: '16px', padding: '10px 0', scrollbarWidth: 'none' }}>
          {images.map((img, index) => (
            <div key={index} className="pd-interior-img-item" style={{ minWidth: '280px', height: '200px', flexShrink: 0, borderRadius: '8px', overflow: 'hidden' }}>
              <img 
                src={img} 
                alt={`Interior ${index + 1}`} 
                onError={(e) => { e.currentTarget.src = property?.img || property?.image || '/images/muanha/nha-1.jpg'; }}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
              />
            </div>
          ))}
        </div>

        <button 
          className="pd-interior-next-btn right-btn" 
          onClick={() => handleScroll('right')}
          style={{ position: 'absolute', right: '-15px', top: '50%', transform: 'translateY(-50%)', zIndex: 10, background: 'white', borderRadius: '50%', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', border: 'none', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default InteriorImages;
