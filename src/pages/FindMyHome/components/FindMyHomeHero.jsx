import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Sparkles } from 'lucide-react';
import './FindMyHomeHero.css';

const FindMyHomeHero = () => {
  return (
    <div className="fmh-hero-section">
      <div className="fmh-hero-background">
      </div>
      
      <div className="fmh-container fmh-hero-content">
        <div className="fmh-breadcrumb">
          <Link to="/" className="fmh-bc-link">Trang chủ</Link>
          <ChevronRight size={14} color="#888" />
          <Link to="/thiet-ke" className="fmh-bc-link">Thiết kế</Link>
          <ChevronRight size={14} color="#888" />
          <span className="current">Find My Home</span>
        </div>

        <div className="fmh-title-row">
          <h1 className="fmh-title">Find My Home</h1>
          <div className="fmh-ai-badge">
            <Sparkles size={16} className="fmh-sparkle-icon" />
            AI Matching
          </div>
        </div>
        
        <p className="fmh-desc">
          Trả lời vài câu hỏi, chúng tôi sẽ tìm nhà, đất và thiết kế phù hợp nhất với bạn.
        </p>
      </div>
    </div>
  );
};

export default FindMyHomeHero;
