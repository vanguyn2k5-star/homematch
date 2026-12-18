import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Maximize2, BedDouble, Bath } from 'lucide-react';
import './FeaturedProjects.css';

const FeaturedProjects = ({ architect }) => {
  const navigate = useNavigate();
  if (!architect || !architect.portfolio || architect.portfolio.length === 0) return null;

  return (
    <div className="ad-card">
      <div className="ad-card-header">
        <h3 className="ad-card-title">Dự án tiêu biểu</h3>
        <button 
          onClick={(e) => { 
            e.preventDefault(); 
            const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); 
            navigate(`/thiet-ke?architect=${architect.id}`);
          }} 
          className="ad-view-all" 
          style={{ background: 'none', border: 'none', color: '#3B82F6', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '14px', fontWeight: '500' }}
        >
          Xem tất cả <ArrowRight size={14} />
        </button>
      </div>
      
      <div className="fp-grid">
        {architect.portfolio.map(proj => (
          <div key={proj.id} className="fp-card">
            <div className="fp-image-wrap">
              <img src={proj.thumbnail || proj.img} alt={proj.title} />
              <span className="fp-tag">{proj.type || proj.style}</span>
            </div>
            <div className="fp-info">
              <h4 className="fp-title">{proj.title}</h4>
              <div className="fp-specs">
                {proj.area && <span className="fp-spec"><Maximize2 size={12} /> {proj.area} m²</span>}
                <span className="fp-spec" style={{ fontSize: '12px', color: '#64748B' }}>{proj.style}</span>
                <span className="fp-spec" style={{ fontSize: '12px', color: '#64748B' }}>{proj.year}</span>
              </div>
              <button 
                className="fp-btn" 
                onClick={(e) => { 
                  e.preventDefault(); 
                  navigate(`/thiet-ke/${proj.id}`); 
                }}
              >
                Xem chi tiết <ArrowRight size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedProjects;
