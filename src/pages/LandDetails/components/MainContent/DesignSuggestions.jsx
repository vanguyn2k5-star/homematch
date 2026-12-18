import React from 'react';
import { useNavigate } from 'react-router-dom';
import './DesignSuggestions.css';

const DesignSuggestions = ({ land }) => {
  const navigate = useNavigate();
  const designs = [
    {
      img: '/images/thiet-ke/preview/modern-024-1.jpg',
      title: 'Nhà phố hiện đại',
      specs: '3 tầng, 4x17m',
      cost: '2.2 - 2.6 tỷ'
    },
    {
      img: '/images/thiet-ke/preview/modern-024-3.jpg',
      title: 'Nhà phố mái bằng',
      specs: '3 tầng, 4.5x18m',
      cost: '2.4 - 2.8 tỷ'
    },
    {
      img: '/images/thiet-ke/preview/minimal-017-1.jpg',
      title: 'Nhà phố tân cổ điển',
      specs: '4 tầng, 5x18m',
      cost: '2.8 - 3.2 tỷ'
    }
  ];

  return (
    <div className="ld-block">
      <h3 className="ld-block-title" style={{ marginBottom: '8px' }}>Gợi ý sử dụng & thiết kế</h3>
      <p className="ld-design-desc">Gợi ý phương án xây dựng trên lô đất này</p>

      <div className="ld-design-grid">
        {designs.map((design, index) => (
          <div key={index} className="ld-design-card">
            <div className="ld-design-img">
              <img src={design.img} alt={design.title} />
            </div>
            <div className="ld-design-info">
              <h4 className="ld-design-title">{design.title}</h4>
              <p className="ld-design-specs">{design.specs}</p>
              <p className="ld-design-cost">Chi phí dự kiến: <strong>{design.cost}</strong></p>
            </div>
          </div>
        ))}
      </div>

      <div className="ld-design-footer">
        <button className="ld-btn-more-designs" onClick={() => navigate('/thiet-ke')}>Xem thêm thiết kế phù hợp</button>
      </div>
    </div>
  );
};

export default DesignSuggestions;
