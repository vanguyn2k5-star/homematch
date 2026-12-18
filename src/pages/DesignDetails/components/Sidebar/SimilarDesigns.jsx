import React from 'react';
import { Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { mockDesigns } from '../../../../data/mockDesigns';
import './SimilarDesigns.css';

const SimilarDesigns = ({ design }) => {
  // Lọc thiết kế tương tự: cùng category hoặc cùng styleId, loại bỏ design hiện tại
  const similar = mockDesigns
    .filter(d => d.id !== design?.id)
    .filter(d => d.category === design?.category || d.styleId === design?.styleId)
    .slice(0, 4);

  // Nếu không đủ similar, lấy thêm từ tất cả
  const fallback = similar.length < 2
    ? mockDesigns.filter(d => d.id !== design?.id && !similar.find(s => s.id === d.id)).slice(0, 4 - similar.length)
    : [];

  const displayDesigns = [...similar, ...fallback];

  return (
    <div className="dd-v2-block dd-v2-similar-designs">
      <div className="dd-v2-similar-header">
        <h3 className="dd-v2-block-title">Thiết kế tương tự</h3>
        <Link to="/thiet-ke" className="view-all-link" style={{ textDecoration: 'none' }}>Xem tất cả</Link>
      </div>

      <div className="dd-v2-similar-list">
        {displayDesigns.map(d => (
          <Link key={d.id} to={`/thiet-ke/${d.id}`} className="similar-item" style={{ textDecoration: 'none', color: 'inherit' }}>
            <img src={d.img} alt={d.title} className="similar-img" />
            <div className="similar-info">
              <h4 className="similar-title">{d.title}</h4>
              <p className="similar-specs">{d.specs}</p>
              <div className="similar-price-row">
                <span className="similar-price">{d.price}</span>
                <span className="similar-rating"><Star size={12} fill="#F59E0B" color="#F59E0B" /> {d.rating}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default SimilarDesigns;
