import React from 'react';
import { useNavigate } from 'react-router-dom';
import { mockLands } from '../../../../data/mockLands';
import './QuickCompare.css';

const QuickCompare = ({ land }) => {
  const navigate = useNavigate();

  // Find a competitor that is not the same land, but same category
  const competitor = mockLands.find(l => l.id !== land?.id && l.category === land?.category) || mockLands[0];

  const pricePerM2 = (l) => l?.priceVal && l?.area ? Math.round(l.priceVal / l.area / 1000000) : 0;
  
  const handleCompareClick = (e) => {
    e.preventDefault();
    navigate('/so-sanh-thiet-ke', { state: { items: [land, competitor], type: 'land' } });
  };
  return (
    <div className="ld-block">
      <h3 className="ld-block-title" style={{ marginBottom: '16px' }}>
        So sánh nhanh
        <span className="ld-link-action">Xem thêm</span>
      </h3>
      
      <div className="ld-compare-cols">
        {/* Current Property */}
        <div className="ld-compare-col">
          <img src={land?.images?.[0] || land?.img} alt={land?.title} className="ld-compare-img" />
          <h4 className="ld-compare-name">{land?.title?.substring(0, 20)}...</h4>
          <p className="ld-compare-loc">{land?.location?.split(',')[0]}</p>
          
          <div className="ld-compare-specs">
            <div className="ld-compare-spec-row">
              <span className="ld-compare-spec-val highlight">{land?.price}</span>
              <span className="ld-compare-spec-val">{land?.area} m²</span>
            </div>
            <div className="ld-compare-spec-row">
              <span className="ld-compare-spec-val">{pricePerM2(land)} tr/m²</span>
              <span className="ld-compare-spec-val">Đường {land?.roadWidth || 12}m</span>
            </div>
          </div>
        </div>

        {/* Competitor Property */}
        <div className="ld-compare-col" onClick={() => navigate(`/chi-tiet-dat/${competitor.id}`)} style={{ cursor: 'pointer' }}>
          <img src={competitor?.img} alt="Competitor Land" className="ld-compare-img" />
          <h4 className="ld-compare-name">{competitor?.title?.substring(0, 20)}...</h4>
          <p className="ld-compare-loc">{competitor?.location?.split(',')[0]}</p>
          
          <div className="ld-compare-specs">
            <div className="ld-compare-spec-row">
              <span className="ld-compare-spec-val highlight">{competitor?.price}</span>
              <span className="ld-compare-spec-val">{competitor?.area} m²</span>
            </div>
            <div className="ld-compare-spec-row">
              <span className="ld-compare-spec-val">{pricePerM2(competitor)} tr/m²</span>
              <span className="ld-compare-spec-val">Đường {competitor?.roadWidth || 10}m</span>
            </div>
          </div>
        </div>
      </div>

      <button className="ld-btn-compare-detail" onClick={handleCompareClick}>So sánh chi tiết</button>
    </div>
  );
};

export default QuickCompare;
