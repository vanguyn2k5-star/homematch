import React from 'react';
import { ChevronDown, ArrowRight, Check } from 'lucide-react';
import './ArchitectWidgets.css';

const ArchitectWidgets = () => {
  return (
    <div className="architects-widgets">
      
      {/* Widget 1: Lead Gen Form */}
      <div className="widget-card lead-gen-widget">
        <h4 className="widget-title">Bạn cần thiết kế gì?</h4>
        <p className="widget-desc">Nhận báo giá từ kiến trúc sư phù hợp với nhu cầu của bạn.</p>
        
        <div className="lead-gen-image">
          <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="House Design" style={{ mixBlendMode: 'multiply' }} />
        </div>
        
        <form className="lead-gen-form">
          <div className="form-group select-wrapper">
            <select className="form-control">
              <option value="">Loại công trình</option>
              <option value="nhapho">Nhà phố</option>
              <option value="bietthu">Biệt thự</option>
            </select>
            <ChevronDown size={16} className="select-icon" />
          </div>
          
          <div className="form-group select-wrapper">
            <select className="form-control">
              <option value="">Diện tích (m²)</option>
              <option value="<100">Dưới 100m²</option>
              <option value="100-200">100 - 200m²</option>
            </select>
            <ChevronDown size={16} className="select-icon" />
          </div>
          
          <div className="form-group select-wrapper">
            <select className="form-control">
              <option value="">Phong cách mong muốn</option>
              <option value="modern">Hiện đại</option>
              <option value="classic">Cổ điển</option>
            </select>
            <ChevronDown size={16} className="select-icon" />
          </div>
          
          <div className="form-group select-wrapper">
            <select className="form-control">
              <option value="">Ngân sách dự kiến</option>
              <option value="<500">Dưới 500 triệu</option>
              <option value="500-1000">500 - 1 tỷ</option>
            </select>
            <ChevronDown size={16} className="select-icon" />
          </div>
          
          <button type="button" className="btn-submit-lead" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>
            Đăng yêu cầu tư vấn
            <span className="btn-subtext">Hoàn toàn miễn phí</span>
          </button>
        </form>
      </div>

      {/* Widget 2: Process */}
      <div className="widget-card process-widget">
        <h4 className="widget-title">Quy trình làm việc</h4>
        <p className="widget-desc">4 bước đơn giản</p>
        
        <div className="architect-process-steps">
          <div className="architect-step-item">
            <div className="architect-step-number">1</div>
            <div className="architect-step-content">
              <h5 className="architect-step-title">Đăng yêu cầu</h5>
              <p className="architect-step-text">Chia sẻ nhu cầu và thông tin dự án</p>
            </div>
          </div>
          
          <div className="architect-step-item">
            <div className="architect-step-number">2</div>
            <div className="architect-step-content">
              <h5 className="architect-step-title">Nhận đề xuất</h5>
              <p className="architect-step-text">KTS phù hợp sẽ liên hệ và đề xuất</p>
            </div>
          </div>
          
          <div className="architect-step-item">
            <div className="architect-step-number">3</div>
            <div className="architect-step-content">
              <h5 className="architect-step-title">Trao đổi & Báo giá</h5>
              <p className="architect-step-text">Trao đổi chi tiết và nhận báo giá</p>
            </div>
          </div>
          
          <div className="architect-step-item">
            <div className="architect-step-number">4</div>
            <div className="architect-step-content">
              <h5 className="architect-step-title">Ký hợp đồng</h5>
              <p className="architect-step-text">Thống nhất và bắt đầu dự án</p>
            </div>
          </div>
        </div>
      </div>

      {/* Widget 3: CTA Dark */}
      <div className="widget-card dark-cta-widget">
        <div className="dark-cta-bg"></div>
        <div className="dark-cta-content">
          <h4 className="dark-cta-title">Trở thành kiến trúc sư<br/>cùng HomeMatch</h4>
          
          <ul className="dark-cta-list">
            <li><Check size={16} color="#D49B55" strokeWidth={3} /> Tiếp cận hàng ngàn khách hàng chất lượng</li>
            <li><Check size={16} color="#D49B55" strokeWidth={3} /> Quản lý dự án dễ dàng</li>
            <li><Check size={16} color="#D49B55" strokeWidth={3} /> Xây dựng thương hiệu cá nhân</li>
          </ul>
          
          <button className="btn-register-pro" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>Đăng ký ngay</button>
          <a href="#" onClick={(e) => e.preventDefault()} className="link-learn-more">Tìm hiểu thêm <ArrowRight size={14} /></a>
        </div>
      </div>
      
    </div>
  );
};

export default ArchitectWidgets;
