import React from 'react';
import { Home, Move,  CornerUpLeft, Sun, Scan, Expand, Edit } from 'lucide-react';
import './CustomizationRightPanel.css';

const CustomizationRightPanel = () => {
  return (
    <>
      {/* Xem trước thiết kế 3D */}
      <div className="right-panel-card viewer-card">
        <div className="rp-header-row mb-16">
          <h3 className="rp-title mb-0">Xem trước thiết kế 3D</h3>
          <div className="view-toggle-pills">
            <button className="view-pill" onClick={(e) => { e.preventDefault(); const p = e.currentTarget.parentElement; if(p) { p.querySelectorAll('button').forEach(b => b.classList.remove('active')); } e.currentTarget.classList.add('active'); }}>2D</button>
            <button className="view-pill active" onClick={(e) => { e.preventDefault(); const p = e.currentTarget.parentElement; if(p) { p.querySelectorAll('button').forEach(b => b.classList.remove('active')); } e.currentTarget.classList.add('active'); }}>3D</button>
          </div>
        </div>

        <div className="viewer-main-area">
          <img src="/images/thiet-ke/design-1.jpg" alt="3D View" className="viewer-main-img" />
          
          {/* Floating Left Toolbar */}
          <div className="viewer-left-toolbar">
            <button className="v-tool-btn active" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>
              <Home size={18} />
              <span>Mặt trước</span>
            </button>
            <button className="v-tool-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>
              <Move size={18} />
              <span>Mặt sau</span>
            </button>
            <button className="v-tool-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>
              <CornerUpLeft size={18} />
              <span>Góc trái</span>
            </button>
            <button className="v-tool-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>
              <CornerUpLeft size={18} style={{ transform: 'scaleX(-1)' }} />
              <span>Góc phải</span>
            </button>
          </div>

          {/* Floating Bottom Right Toolbar */}
          <div className="viewer-br-toolbar">
            <button className="v-icon-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}><Sun size={16} /></button>
            <button className="v-icon-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}><Scan size={16} /></button>
            <button className="v-icon-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}><Expand size={16} /></button>
          </div>
        </div>

        {/* Bottom Thumbnails */}
        <div className="viewer-thumbnails mt-16">
          <div className="v-thumb-item active">
            <img src="/images/thiet-ke/design-1.jpg" alt="Mặt trước" />
            <span>Mặt trước</span>
          </div>
          <div className="v-thumb-item">
            <img src="/images/thiet-ke/preview/modern-024-1.jpg" alt="Phòng khách" />
            <span>Phòng khách</span>
          </div>
          <div className="v-thumb-item">
            <img src="/images/thiet-ke/preview/modern-024-2.jpg" alt="Phòng bếp" />
            <span>Phòng bếp</span>
          </div>
          <div className="v-thumb-item">
            <img src="/images/thiet-ke/preview/modern-024-3.jpg" alt="Phòng ngủ master" />
            <span>Phòng ngủ master</span>
          </div>
          <div className="v-thumb-item">
            <img src="/images/thiet-ke/preview/modern-024-4.jpg" alt="Phòng ngủ 2" />
            <span>Phòng ngủ 2</span>
          </div>
          <div className="v-thumb-item">
            <img src="/images/thiet-ke/preview/modern-024-5.jpg" alt="Sân thượng" />
            <span>Sân thượng</span>
          </div>
        </div>
      </div>

      {/* Grid Thông tin */}
      <div className="info-grid-2x2">
        {/* Mặt bằng công năng */}
        <div className="right-panel-card rp-grid-item">
          <div className="rp-header-row mb-12">
            <h4 className="rp-subtitle mb-0">Mặt bằng công năng</h4>
            <button className="btn-text-link" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}><Edit size={12} /> Chỉnh sửa</button>
          </div>
          <div className="floorplan-mini-list">
            <div className="fp-mini-item">
              <img src="/images/thiet-ke/floorplan/modern-024-1.jpg" alt="Tầng 1" />
              <span>Tầng 1 <Scan size={10} className="ml-4" /></span>
            </div>
            <div className="fp-mini-item">
              <img src="/images/thiet-ke/floorplan/modern-024-2.jpg" alt="Tầng 2" />
              <span>Tầng 2 <Scan size={10} className="ml-4" /></span>
            </div>
            <div className="fp-mini-item">
              <img src="/images/thiet-ke/floorplan/modern-024-3.jpg" alt="Tầng 3" />
              <span>Tầng 3 <Scan size={10} className="ml-4" /></span>
            </div>
          </div>
        </div>

        {/* Thông tin tổng quan */}
        <div className="right-panel-card rp-grid-item">
          <h4 className="rp-subtitle mb-12">Thông tin tổng quan</h4>
          <div className="specs-table">
            <div className="spec-row">
              <span className="spec-label">Phong cách</span>
              <span className="spec-val">Hiện đại</span>
            </div>
            <div className="spec-row">
              <span className="spec-label">Số tầng</span>
              <span className="spec-val">3 tầng</span>
            </div>
            <div className="spec-row">
              <span className="spec-label">Số phòng</span>
              <span className="spec-val">3 phòng</span>
            </div>
            <div className="spec-row">
              <span className="spec-label">Số phòng vệ sinh</span>
              <span className="spec-val">4 phòng</span>
            </div>
            <div className="spec-row">
              <span className="spec-label">Diện tích đất</span>
              <span className="spec-val">5x20m (100m²)</span>
            </div>
            <div className="spec-row">
              <span className="spec-label">Tổng diện tích sàn</span>
              <span className="spec-val">180 m²</span>
            </div>
            <div className="spec-row">
              <span className="spec-label">Hướng đất</span>
              <span className="spec-val">Tây Bắc</span>
            </div>
            <div className="spec-row">
              <span className="spec-label">Ngân sách dự kiến</span>
              <span className="spec-val">2 - 3 tỷ</span>
            </div>
          </div>
        </div>

        {/* Nội thất nổi bật */}
        <div className="right-panel-card rp-grid-item col-span-2-mobile">
          <div className="rp-header-row mb-12">
            <h4 className="rp-subtitle mb-0">Nội thất nổi bật</h4>
            <button className="btn-text-link" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}><Edit size={12} /> Thay đổi</button>
          </div>
          <div className="interior-mini-list">
            <div className="int-mini-img"><img src="/images/thiet-ke/preview/modern-024-1.jpg" alt="Int 1"/></div>
            <div className="int-mini-img"><img src="/images/thiet-ke/preview/modern-024-2.jpg" alt="Int 2"/></div>
            <div className="int-mini-img"><img src="/images/thiet-ke/preview/modern-024-3.jpg" alt="Int 3"/></div>
          </div>
        </div>

        {/* Ước tính chi phí */}
        <div className="right-panel-card rp-grid-item col-span-2-mobile cost-card">
          <div className="rp-header-row mb-12">
            <h4 className="rp-subtitle mb-0">Ước tính chi phí</h4>
            <button className="btn-text-link" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>Chi tiết</button>
          </div>
          <div className="cost-main">
            <span className="cost-label">Tổng chi phí dự kiến</span>
            <span className="cost-big">2.68 - 2.95 tỷ</span>
          </div>
          <div className="cost-breakdown">
            <div className="cost-part">
              <span className="cost-label">Chi phí xây dựng</span>
              <span className="cost-val">2.28 - 2.50 tỷ</span>
            </div>
            <div className="cost-part">
              <span className="cost-label">Chi phí nội thất</span>
              <span className="cost-val">400 - 450 triệu</span>
            </div>
          </div>
          <p className="cost-note">* Chi phí chỉ mang tính tham khảo</p>
        </div>
      </div>
    </>
  );
};

export default CustomizationRightPanel;
