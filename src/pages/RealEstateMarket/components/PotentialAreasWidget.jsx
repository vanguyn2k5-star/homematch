import React from 'react';
import { ArrowRight, Star, TrendingUp } from 'lucide-react';

const areas = [
  {
    rank: 1,
    name: 'TP. Thủ Đức',
    province: 'TP. Hồ Chí Minh',
    growth: 15.2,
    stars: 4.5,
    image: 'https://images.unsplash.com/photo-1574681650383-7d84f98cd5a5?q=80&w=600&auto=format&fit=crop'
  },
  {
    rank: 2,
    name: 'Nhơn Trạch',
    province: 'Đồng Nai',
    growth: 13.8,
    stars: 4,
    image: 'https://images.unsplash.com/photo-1506456345638-7f9e8a09f3e4?q=80&w=600&auto=format&fit=crop'
  },
  {
    rank: 3,
    name: 'Dĩ An',
    province: 'Bình Dương',
    growth: 12.7,
    stars: 4.5,
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=600&auto=format&fit=crop'
  },
  {
    rank: 4,
    name: 'Long Thành',
    province: 'Đồng Nai',
    growth: 11.9,
    stars: 4,
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=600&auto=format&fit=crop'
  },
  {
    rank: 5,
    name: 'Bến Lức',
    province: 'Long An',
    growth: 10.4,
    stars: 4.5,
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=600&auto=format&fit=crop'
  }
];

const PotentialAreasWidget = () => {
  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (i <= Math.floor(rating)) {
        stars.push(<Star key={i} size={12} fill="#F59E0B" color="#F59E0B" />);
      } else if (i - 0.5 === rating) {
        stars.push(<Star key={i} size={12} fill="url(#halfGradient)" color="#F59E0B" />);
      } else {
        stars.push(<Star key={i} size={12} color="#D1D5DB" />);
      }
    }
    return stars;
  };

  return (
    <div className="prediction-widget potential-areas-widget" style={{ background: '#fff', borderRadius: '16px', border: '1px solid #E5E7EB', padding: '24px', boxShadow: '0 4px 20px rgba(0,0,0,0.02)', height: 'auto' }}>
      {/* SVG Gradient for Half Star */}
      <svg width="0" height="0">
        <defs>
          <linearGradient id="halfGradient">
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="50%" stopColor="transparent" />
          </linearGradient>
        </defs>
      </svg>

      <div className="widget-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h3 className="widget-title" style={{ fontSize: '16px', fontWeight: 700, color: '#111827', margin: 0 }}>
          Khu vực tiềm năng
        </h3>
        <a href="#" onClick={(e) => e.preventDefault()} style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', fontWeight: 500, color: '#6B7280', textDecoration: 'none' }}>
          Xem tất cả <ArrowRight size={12} />
        </a>
      </div>

      <div className="areas-list" style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
        {areas.map((area, index) => (
          <div
            key={index}
            className="area-item"
            style={{
              display: 'grid',
              gridTemplateColumns: '48px 24px 1fr auto auto',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 0',
              borderBottom: index < areas.length - 1 ? '1px solid #F3F4F6' : 'none'
            }}
          >
            {/* Image */}
            <img
              src={area.image}
              alt={area.name}
              style={{
                width: '48px',
                height: '40px',
                borderRadius: '8px',
                objectFit: 'cover'
              }}
            />

            {/* Rank */}
            <span style={{
              fontSize: '14px',
              fontWeight: 700,
              color: index === 0 ? '#F59E0B' : '#9CA3AF',
              textAlign: 'center'
            }}>
              {area.rank}
            </span>

            {/* Name & Province */}
            <div style={{ minWidth: 0 }}>
              <h4 style={{
                fontSize: '14px',
                fontWeight: 600,
                color: '#111827',
                margin: '0 0 2px 0',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis'
              }}>
                {area.name}
              </h4>
              <p style={{ fontSize: '11px', color: '#9CA3AF', margin: 0 }}>
                {area.province}
              </p>
            </div>

            {/* Growth */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '3px',
              background: '#ECFDF5',
              color: '#10B981',
              padding: '3px 8px',
              borderRadius: '20px',
              fontSize: '12px',
              fontWeight: 600,
              whiteSpace: 'nowrap'
            }}>
              <TrendingUp size={12} />
              {area.growth}%
            </div>

            {/* Stars */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-end',
              gap: '2px'
            }}>
              <span style={{
                fontSize: '10px',
                color: '#9CA3AF',
                fontWeight: 500
              }}>
                Tiềm năng
              </span>
              <div style={{ display: 'flex', gap: '1px' }}>
                {renderStars(area.stars)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PotentialAreasWidget;
