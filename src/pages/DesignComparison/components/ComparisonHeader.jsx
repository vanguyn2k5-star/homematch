import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronRight, Plus, Share2, CheckCircle, LayoutGrid, Copy } from 'lucide-react';
import './ComparisonHeader.css';

const ComparisonHeader = ({ designs = [] }) => {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="ch-wrapper">
      {/* Left: Breadcrumb + Title */}
      <div className="ch-left">
        <div className="ch-breadcrumbs">
          <Link to="/" className="ch-bc-link">Trang chủ</Link>
          <ChevronRight size={14} color="#94A3B8" />
          <Link to="/thiet-ke" className="ch-bc-link">Thiết kế</Link>
          <ChevronRight size={14} color="#94A3B8" />
          <span className="ch-bc-current">So sánh thiết kế</span>
        </div>
        <h1 className="ch-title">So sánh thiết kế</h1>
        <p className="ch-subtitle">
          So sánh các phương án thiết kế để chọn ra lựa chọn phù hợp nhất<br />
          với nhu cầu và ngân sách của bạn.
        </p>
      </div>

      {/* Right: Premium Widget */}
      <div className="ch-widget">
        <div className="ch-widget-visual">
          <img
            src="/images/comparison-hero.png"
            alt="So sánh thiết kế"
            className="ch-widget-hero-img"
          />
        </div>
        <div className="ch-widget-content">
          <div className="ch-widget-badge">
            <LayoutGrid size={14} />
            <span>Đang so sánh</span>
          </div>
          <h4 className="ch-widget-title">
            Đang so sánh <strong>{designs.length}</strong> thiết kế
          </h4>
          <p className="ch-widget-desc">
            Bạn có thể thêm tối đa <strong>4</strong> thiết kế để so sánh cùng lúc.
          </p>

          {/* Thumbnail strip */}
          <div className="ch-widget-thumbs">
            {designs.slice(0, 4).map((d, index) => (
              <div className="ch-thumb" key={d.id} style={{ zIndex: 4 - index }}>
                <img src={d.img || d.image} alt={d.title || d.name} />
              </div>
            ))}
            {designs.length < 4 && (
              <button className="ch-thumb ch-thumb-add" onClick={() => navigate('/thiet-ke')}>
                <Plus size={16} />
              </button>
            )}
          </div>

          {/* Actions */}
          <div className="ch-widget-actions">
            <button className="ch-btn-add" onClick={() => navigate('/thiet-ke')}>
              <Plus size={14} /> Thêm thiết kế khác
            </button>
            <button className="ch-btn-share" onClick={handleShare}>
              {copied ? <CheckCircle size={14} /> : <Copy size={14} />}
              {copied ? 'Đã sao chép!' : 'Chia sẻ'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComparisonHeader;
