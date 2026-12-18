import React from 'react';
import './AIAdvisor.css';
import { ArrowRight, Sparkles,  Lightbulb, Clock,  User } from 'lucide-react';
import { Link } from 'react-router-dom';

const AIAdvisor = () => {
  return (
    <section className="ai-advisor-section">
      <div className="container">
        <div className="ai-advisor-container">
          <div className="ai-content">
            <div className="ai-badge">
              <Sparkles className="sparkle-icon" size={16} color="#DEB878" /> <span>AI HOME ADVISOR</span>
            </div>
            <h2 className="ai-title">AI tư vấn, đề xuất<br/>ngôi nhà phù hợp nhất cho bạn</h2>
            <p className="ai-desc">
              Chỉ cần chia sẻ nhu cầu, AI sẽ phân tích và gợi ý những thiết kế,<br/>
              bất động sản phù hợp với bạn trong vài giây.
            </p>
            
            <div className="ai-features">
              <div className="ai-feature"><User size={16} strokeWidth={2.5} color="#DEB878" /> Phân tích nhu cầu</div>
              <div className="ai-feature"><Lightbulb size={16} strokeWidth={2.5} color="#DEB878" /> Đề xuất thông minh</div>
              <div className="ai-feature"><Clock size={16} strokeWidth={2.5} color="#DEB878" /> Tiết kiệm thời gian</div>
            </div>
            
            <div className="ai-actions">
              <Link to="/ai-home-advisor" className="btn-primary" style={{ textDecoration: 'none' }}>Trải nghiệm ngay</Link>
              <Link to="/find-my-home" className="btn-secondary" style={{ textDecoration: 'none' }}>Tìm hiểu thêm <ArrowRight size={16}/></Link>
            </div>
          </div>
          
          <div className="ai-visual">
            <div className="chat-interface">
              <div className="chat-msg ai-msg">
                <div className="avatar ai-avatar"><img src="https://i.pravatar.cc/100?img=47" alt="AI" /></div>
                <div className="msg-bubble">Bạn muốn tìm gì?</div>
              </div>
              <div className="chat-msg user-msg">
                <div className="msg-bubble">
                  Tôi muốn xây nhà 5x20m,<br/>3 tầng, 3 phòng ngủ, có gara
                  <div className="gold-coin"><Sparkles size={10} color="#fff" /></div>
                </div>
              </div>
              <div className="chat-msg ai-msg">
                <div className="avatar ai-avatar"><img src="https://i.pravatar.cc/100?img=47" alt="AI" /></div>
                <div className="msg-bubble">
                  Đây là những mẫu phù hợp<br/>với nhu cầu của bạn
                  <div className="msg-images">
                    <img src="/images/trang-chu/modern-house-024.jpg" alt="[File: modern-house-024.jpg]" style={{ minHeight: '60px', backgroundColor: '#F3F4F6' }} />
                    <img src="/images/trang-chu/japandi-house-031.jpg" alt="[File: japandi-house-031.jpg]" style={{ minHeight: '60px', backgroundColor: '#F3F4F6' }} />
                    <img src="/images/trang-chu/minimal-house-017.jpg" alt="[File: minimal-house-017.jpg]" style={{ minHeight: '60px', backgroundColor: '#F3F4F6' }} />
                  </div>
                </div>
              </div>
            </div>
            
            <div className="ai-atom-container">
              <img src="/images/trang-chu/ai-atom.png" alt="[File cần thêm: ai-atom.png]" className="ai-atom-img" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIAdvisor;
