import React from 'react';
import './ExpertiseStyles.css';

const ExpertiseStyles = () => {
  const styles = [
    { id: 1, name: 'Hiện đại', isPrimary: true },
    { id: 2, name: 'Tối giản (Minimalist)', isPrimary: false },
    { id: 3, name: 'Japandi', isPrimary: false },
    { id: 4, name: 'Indochine', isPrimary: false },
    { id: 5, name: 'Luxury', isPrimary: false },
    { id: 6, name: 'Biệt thự nghỉ dưỡng', isPrimary: false },
  ];

  return (
    <div className="architect-section expertise-styles-section">
      <h2 className="architect-section-title">Phong cách chuyên môn</h2>
      <div className="styles-tags-container">
        {styles.map((style) => (
          <span 
            key={style.id} 
            className={`style-tag ${style.isPrimary ? 'primary' : 'secondary'}`}
          >
            {style.name}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ExpertiseStyles;
