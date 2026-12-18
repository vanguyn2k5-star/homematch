import React from 'react';
import { Heart, Star, Map, Building, BedDouble, Bath, CheckCircle2, ChevronRight, PhoneCall, MessageCircle, ShieldCheck, Maximize, Search } from 'lucide-react';
import './CustomizationSidebar.css';

const CustomizationSidebar = () => {
  return (
    <div className="customization-sidebar">
      {/* Block 1 */}
      <div className="sidebar-card">
        <h3 className="sidebar-title">Thiết kế bạn đang chọn</h3>
        <div className="selected-design-card">
          <div className="design-img-wrapper">
            <img src="/images/thiet-ke/design-1.jpg" alt="Modern House 024" />
            <button className="expand-btn"><Maximize size={16} /></button>
            <button className="heart-btn" onClick={(e) => { e.preventDefault(); e.currentTarget.classList.toggle('active'); e.currentTarget.style.color = e.currentTarget.classList.contains('active') ? '#ef4444' : ''; }}><Heart size={16} /></button>
            <div className="view-detail-overlay">
              <span className="icon"><Search size={14} /></span> Xem chi tiết thiết kế
            </div>
          </div>
          <div className="design-basic-info">
            <div className="design-title-row">
              <h4>Modern House 024</h4>
              <div className="design-rating">
                <Star size={14} fill="#F59E0B" color="#F59E0B" /> <span><strong style={{color: '#F59E0B'}}>4.9</strong> <span style={{color: '#94A3B8', fontWeight: 400}}>(126 đánh giá)</span></span> <ChevronRight size={14} color="#94A3B8" />
              </div>
            </div>
            <div className="design-specs-grid">
              <div className="spec-item">
                <Map size={16} color="#64748B" />
                <span className="spec-val">5x20m</span>
                <span className="spec-label">Kích thước đất</span>
              </div>
              <div className="spec-item">
                <Building size={16} color="#64748B" />
                <span className="spec-val">3 tầng</span>
                <span className="spec-label">Số tầng</span>
              </div>
              <div className="spec-item">
                <BedDouble size={16} color="#64748B" />
                <span className="spec-val">3 PN</span>
                <span className="spec-label">Phòng ngủ</span>
              </div>
              <div className="spec-item">
                <Bath size={16} color="#64748B" />
                <span className="spec-val">4 WC</span>
                <span className="spec-label">Phòng tắm</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Block 2 */}
      <div className="sidebar-card">
        <h3 className="sidebar-title">Tóm tắt yêu cầu tùy chỉnh</h3>
        
        <div className="summary-list">
          <div className="summary-group">
            <h5>Chỉnh sửa kích thước</h5>
            <div className="summary-item">
              <span className="label">5x20m</span>
              <span className="status neutral">Giữ nguyên</span>
            </div>
            <div className="summary-item">
              <span className="label">Số tầng</span>
              <span className="status neutral">Giữ nguyên</span>
            </div>
            <div className="summary-item">
              <span className="label">Phòng ngủ</span>
              <span className="status neutral">Giữ nguyên</span>
            </div>
          </div>

          <div className="summary-group">
            <h5>Công năng thay đổi</h5>
            <div className="summary-item">
              <span className="label">Phòng thờ</span>
              <span className="status added">+ Thêm mới</span>
            </div>
            <div className="summary-item">
              <span className="label">Gara ô tô</span>
              <span className="status neutral">Giữ nguyên</span>
            </div>
            <div className="summary-item">
              <span className="label">Tiểu cảnh / Sân vườn</span>
              <span className="status added">+ Thêm mới</span>
            </div>
            <div className="summary-item">
              <span className="label">Sân thượng</span>
              <span className="status added">+ Thêm mới</span>
            </div>
          </div>
        </div>
        
        <button className="btn-outline-full mt-16" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>Xem chi tiết yêu cầu</button>
      </div>

      {/* Block 3 */}
      <div className="sidebar-card highlight-card">
        <h3 className="sidebar-title">Dự kiến chi phí & thời gian</h3>
        
        <div className="cost-time-row">
          <div className="ct-col">
            <span className="ct-label">Phí thiết kế tùy chỉnh</span>
            <span className="ct-val">1.500.000đ</span>
            <span className="ct-sub">Đã bao gồm VAT</span>
          </div>
          <div className="ct-col">
            <span className="ct-label">Thời gian dự kiến</span>
            <span className="ct-val">5 - 7 ngày</span>
            <span className="ct-sub">Kể từ khi thống nhất phương án</span>
          </div>
        </div>

        <div className="free-consult-note">
          <CheckCircle2 size={14} color="#64748B" /> Miễn phí tư vấn & chỉnh sửa 2 lần
        </div>

        <div className="promo-banner">
          <div className="promo-icon"><ShieldCheck size={16} color="#EAB308" /> Ưu đãi mới</div>
          <p>Giảm 10% khi thanh toán online</p>
          <div className="promo-price">Chỉ còn 1.350.000đ</div>
          <span className="promo-date">Áp dụng đến hết 31/12/2024</span>
        </div>
      </div>

      {/* Block 4 */}
      <div className="sidebar-card">
        <h3 className="sidebar-title">Quy trình thực hiện</h3>
        
        <div className="timeline">
          <div className="timeline-item">
            <div className="tl-number">1</div>
            <div className="tl-content">
              <h4>Tiếp nhận yêu cầu</h4>
              <p>Xác nhận thông tin và nhu cầu của bạn</p>
            </div>
            <div className="tl-time">1 - 2 giờ</div>
          </div>
          <div className="timeline-item">
            <div className="tl-number">2</div>
            <div className="tl-content">
              <h4>Tư vấn & báo giá</h4>
              <p>Kiến trúc sư liên hệ và gửi báo giá chi tiết</p>
            </div>
            <div className="tl-time">Trong 24h</div>
          </div>
          <div className="timeline-item">
            <div className="tl-number">3</div>
            <div className="tl-content">
              <h4>Ký hợp đồng & thanh toán</h4>
              <p>Thống nhất phương án và tiến hành thiết kế</p>
            </div>
            <div className="tl-time">1 - 2 ngày</div>
          </div>
          <div className="timeline-item">
            <div className="tl-number">4</div>
            <div className="tl-content">
              <h4>Thiết kế & chỉnh sửa</h4>
              <p>Thiết kế và chỉnh sửa theo yêu cầu</p>
            </div>
            <div className="tl-time">3 - 5 ngày</div>
          </div>
          <div className="timeline-item">
            <div className="tl-number">5</div>
            <div className="tl-content">
              <h4>Bàn giao hồ sơ</h4>
              <p>Bàn giao đầy đủ hồ sơ thiết kế</p>
            </div>
            <div className="tl-time">1 - 2 ngày</div>
          </div>
        </div>
      </div>

      {/* Block 5 */}
      <div className="sidebar-card support-card">
        <h3 className="sidebar-title">Cần hỗ trợ thêm?</h3>
        <div className="support-actions">
          <button className="btn-outline-pill" onClick={(e) => { e.preventDefault(); const p = e.currentTarget.parentElement; if(p) { p.querySelectorAll('button').forEach(b => b.classList.remove('active')); } e.currentTarget.classList.add('active'); }}><PhoneCall size={16}/> Gọi ngay</button>
          <button className="btn-outline-pill" onClick={(e) => { e.preventDefault(); const p = e.currentTarget.parentElement; if(p) { p.querySelectorAll('button').forEach(b => b.classList.remove('active')); } e.currentTarget.classList.add('active'); }}><MessageCircle size={16}/> Chat Zalo</button>
        </div>
      </div>
    </div>
  );
};

export default CustomizationSidebar;
