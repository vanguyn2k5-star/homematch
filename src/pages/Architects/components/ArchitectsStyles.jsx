import React from 'react';
import { ArrowRight } from 'lucide-react';
import './ArchitectsStyles.css';

const STYLES_DATA = [
  { id: 1, name: 'Modern', count: '1,234 KTS', imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80' },
  { id: 2, name: 'Minimalist', count: '856 KTS', imageUrl: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80' },
  { id: 3, name: 'Japandi', count: '443 KTS', imageUrl: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80' },
  { id: 4, name: 'Luxury', count: '532 KTS', imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80' },
  { id: 5, name: 'Indochine', count: '412 KTS', imageUrl: 'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80' },
  { id: 6, name: 'Tropical', count: '398 KTS', imageUrl: 'https://images.unsplash.com/photo-1600566752229-250de471f009?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80' }
];

const ArchitectsStyles = () => {
  return (
    <div className="architects-styles-section container">
      <h3 className="section-title">Khám phá theo phong cách</h3>
      
      <div className="styles-grid">
        {STYLES_DATA.map(style => (
          <div key={style.id} className="style-card">
            <img src={style.imageUrl} alt={style.name} />
            <div className="style-overlay"></div>
            <h4 className="style-name">{style.name}</h4>
            <div className="style-badge">
              <span className="style-count">{style.count}</span>
            </div>
          </div>
        ))}
        
        <div className="style-card view-more-card">
          <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" alt="Xem thêm" />
          <div className="style-overlay view-more-overlay"></div>
          <span className="view-more-text">Xem thêm</span>
          <div className="view-more-icon-circle">
            <ArrowRight size={20} color="#fff" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArchitectsStyles;
