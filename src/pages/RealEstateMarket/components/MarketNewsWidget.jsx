import React from 'react';
import { ArrowRight, Clock, Bookmark } from 'lucide-react';

const news = [
  {
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=600&auto=format&fit=crop',
    title: 'Thị trường bất động sản Việt Nam dần phục hồi nửa cuối năm 2024',
    category: 'Phân tích',
    date: '15/05/2024',
    readTime: '5 phút đọc'
  },
  {
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=600&auto=format&fit=crop',
    title: 'Lãi suất ngân hàng giảm – Cơ hội vàng cho người mua nhà lần đầu',
    category: 'Tin tức',
    date: '12/05/2024',
    readTime: '3 phút đọc'
  },
  {
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=600&auto=format&fit=crop',
    title: 'Hạ tầng thúc đẩy thị trường bất động sản khu đông TP.HCM mạnh mẽ',
    category: 'Xu hướng',
    date: '10/05/2024',
    readTime: '4 phút đọc'
  }
];

const categoryColors = {
  'Phân tích': { bg: '#EEF2FF', color: '#4F46E5' },
  'Tin tức': { bg: '#FEF3C7', color: '#D97706' },
  'Xu hướng': { bg: '#ECFDF5', color: '#059669' }
};

const MarketNewsWidget = () => {
  return (
    <div className="market-news-widget" style={{ marginBottom: '32px' }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px'
      }}>
        <h2 style={{ fontSize: '18px', fontWeight: 700, color: '#111827', margin: 0 }}>
          Tin tức & Phân tích
        </h2>
        <a href="#" onClick={(e) => e.preventDefault()} style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          fontSize: '13px',
          fontWeight: 600,
          color: '#3B82F6',
          textDecoration: 'none',
          transition: 'gap 0.2s'
        }}>
          Xem tất cả <ArrowRight size={14} />
        </a>
      </div>

      {/* News cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
        gap: '20px'
      }}>
        {news.map((item, index) => {
          const catStyle = categoryColors[item.category] || { bg: '#F3F4F6', color: '#4B5563' };
          return (
            <div
              key={index}
              style={{
                background: '#fff',
                border: '1px solid #E5E7EB',
                borderRadius: '16px',
                overflow: 'hidden',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 1px 3px rgba(0,0,0,0.04)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.04)';
              }}
            >
              {/* Image */}
              <div style={{ position: 'relative', overflow: 'hidden' }}>
                <img
                  src={item.image}
                  alt={item.title}
                  style={{
                    width: '100%',
                    height: '160px',
                    objectFit: 'cover',
                    display: 'block',
                    transition: 'transform 0.4s ease'
                  }}
                  onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                  onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                />
                {/* Category badge */}
                <span style={{
                  position: 'absolute',
                  top: '12px',
                  left: '12px',
                  background: catStyle.bg,
                  color: catStyle.color,
                  fontSize: '11px',
                  fontWeight: 700,
                  padding: '4px 10px',
                  borderRadius: '6px',
                  letterSpacing: '0.02em'
                }}>
                  {item.category}
                </span>
                {/* Bookmark icon */}
                <div style={{
                  position: 'absolute',
                  top: '12px',
                  right: '12px',
                  width: '28px',
                  height: '28px',
                  borderRadius: '8px',
                  background: 'rgba(255,255,255,0.85)',
                  backdropFilter: 'blur(4px)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}>
                  <Bookmark size={14} color="#64748B" />
                </div>
              </div>

              {/* Content */}
              <div style={{ padding: '16px 18px' }}>
                <h4 style={{
                  fontSize: '14px',
                  fontWeight: 700,
                  color: '#0F172A',
                  margin: '0 0 12px 0',
                  lineHeight: 1.5,
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden'
                }}>
                  {item.title}
                </h4>

                {/* Meta info */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  fontSize: '11px',
                  color: '#94A3B8',
                  fontWeight: 500
                }}>
                  <span>{item.date}</span>
                  <span style={{
                    width: '3px',
                    height: '3px',
                    borderRadius: '50%',
                    background: '#CBD5E1'
                  }} />
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Clock size={11} />
                    {item.readTime}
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

export default MarketNewsWidget;
