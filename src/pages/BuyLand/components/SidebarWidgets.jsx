import React from 'react';
import { Bell, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const SidebarWidgets = () => {
  return (
    <aside className="buy-house-sidebar-right">
      
      {/* Map Widget */}
      <div className="widget map-widget">
        <div className="map-widget-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h4 style={{ fontSize: '15px', fontWeight: '700', color: '#111827', margin: 0 }}>Tìm kiếm trên bản đồ</h4>
          <X size={16} color="#6B7280" style={{ cursor: 'pointer' }} />
        </div>
        <Link to="/ban-do" className="map-placeholder" style={{ display: 'block', textDecoration: 'none', color: 'inherit' }}>
          <img src="/images/muanha/map-bg.jpg" alt="[Cần thêm ảnh: map-bg.jpg]" className="map-bg-image" />
          
          <button className="btn-draw-map-floating">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
            Vẽ khu vực tìm kiếm
          </button>
          <div className="map-marker" style={{top: '20%', left: '30%'}}>32</div>
          <div className="map-marker" style={{top: '40%', left: '20%'}}>45</div>
          <div className="map-marker" style={{top: '30%', left: '70%'}}>18</div>
          <div className="map-marker" style={{top: '60%', left: '80%'}}>27</div>
          <div className="map-marker" style={{top: '55%', left: '45%'}}>19</div>
          <div className="map-marker" style={{top: '80%', left: '35%'}}>23</div>
          <div className="map-controls">
            <button>+</button>
            <button>-</button>
          </div>
        </Link>
      </div>

      {/* Save Search Widget */}
      <div className="widget save-search-widget">
        <h4>Lưu tìm kiếm này</h4>
        <p>Nhận thông báo khi có đất phù hợp với tiêu chí của bạn.</p>
        <button className="btn-save-search" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>
          <Bell size={16} /> Lưu tìm kiếm
        </button>
      </div>

      {/* Useful Tools Widget */}
      <div className="widget useful-tools-widget" style={{ background: '#fff', borderRadius: '16px', padding: '24px', border: '1px solid #E5E7EB', marginBottom: '24px', marginTop: '24px' }}>
        <h4 style={{ fontSize: '15px', fontWeight: '700', color: '#111827', marginBottom: '16px' }}>Công cụ hữu ích</h4>
        <div className="tool-list" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="tool-item" style={{ display: 'flex', gap: '12px' }}>
            <div className="tool-icon" style={{ width: '40px', height: '40px', borderRadius: '8px', background: '#FDF6EE', color: '#C39268', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>🏠</div>
            <div>
              <div style={{ fontSize: '14px', fontWeight: '600', color: '#111827' }}>Ước tính chi phí xây dựng</div>
              <div style={{ fontSize: '12px', color: '#6B7280' }}>Tính sơ bộ chi phí xây nhà trên đất này</div>
            </div>
          </div>
          <div className="tool-item" style={{ display: 'flex', gap: '12px' }}>
            <div className="tool-icon" style={{ width: '40px', height: '40px', borderRadius: '8px', background: '#F9FAFB', color: '#4B5563', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>📋</div>
            <div>
              <div style={{ fontSize: '14px', fontWeight: '600', color: '#111827' }}>Kiểm tra quy hoạch</div>
              <div style={{ fontSize: '12px', color: '#6B7280' }}>Xem thông tin quy hoạch chi tiết</div>
            </div>
          </div>
          <div className="tool-item" style={{ display: 'flex', gap: '12px' }}>
            <div className="tool-icon" style={{ width: '40px', height: '40px', borderRadius: '8px', background: '#F9FAFB', color: '#4B5563', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>⚖️</div>
            <div>
              <div style={{ fontSize: '14px', fontWeight: '600', color: '#111827' }}>So sánh nhiều lô đất</div>
              <div style={{ fontSize: '12px', color: '#6B7280' }}>So sánh tối đa 4 lô đất cùng lúc</div>
            </div>
          </div>
          <div className="tool-item" style={{ display: 'flex', gap: '12px' }}>
            <div className="tool-icon" style={{ width: '40px', height: '40px', borderRadius: '8px', background: '#FDF6EE', color: '#C39268', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>🧑‍⚖️</div>
            <div>
              <div style={{ fontSize: '14px', fontWeight: '600', color: '#111827' }}>Tư vấn pháp lý miễn phí</div>
              <div style={{ fontSize: '12px', color: '#6B7280' }}>Đội ngũ chuyên gia hỗ trợ 24/7</div>
            </div>
          </div>
        </div>
      </div>

      {/* Market Stats Widget */}
      <div className="widget market-stats-widget" style={{ background: '#fff', borderRadius: '16px', padding: '24px', border: '1px solid #E5E7EB' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', gap: '8px' }}>
          <h4 style={{ fontSize: '15px', fontWeight: '700', color: '#111827', margin: 0, lineHeight: 1.2 }}>Thị trường đất nền TP.HCM</h4>
          <span style={{ fontSize: '12px', color: '#064E3B', fontWeight: '600', cursor: 'pointer', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '4px' }}>
            Xem chi tiết <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </span>
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div className="stat-block" style={{ border: '1px solid #F3F4F6', borderRadius: '8px', padding: '12px 16px' }}>
            <div style={{ fontSize: '12px', color: '#6B7280', marginBottom: '8px' }}>Giá trung bình</div>
            <div style={{ fontSize: '18px', fontWeight: '800', color: '#064E3B' }}>32.5 triệu/m²</div>
            <div style={{ fontSize: '12px', color: '#10B981', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '6px' }}>
              ↗ 5.2% <span style={{ color: '#6B7280', fontWeight: '400' }}>so với tháng trước</span>
            </div>
          </div>
          
          <div className="stat-block" style={{ border: '1px solid #F3F4F6', borderRadius: '8px', padding: '12px 16px' }}>
            <div style={{ fontSize: '12px', color: '#6B7280', marginBottom: '8px' }}>Lượng tin đăng</div>
            <div style={{ fontSize: '16px', fontWeight: '700', color: '#064E3B' }}>1,248 tin</div>
            <div style={{ fontSize: '12px', color: '#10B981', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '6px' }}>
              ↗ 12% <span style={{ color: '#6B7280', fontWeight: '400' }}>so với tháng trước</span>
            </div>
          </div>

          <div className="stat-block" style={{ border: '1px solid #F3F4F6', borderRadius: '8px', padding: '12px 16px' }}>
            <div style={{ fontSize: '12px', color: '#6B7280', marginBottom: '8px' }}>Lượt quan tâm</div>
            <div style={{ fontSize: '16px', fontWeight: '700', color: '#064E3B' }}>45,678 lượt</div>
            <div style={{ fontSize: '12px', color: '#10B981', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '6px' }}>
              ↗ 8.5% <span style={{ color: '#6B7280', fontWeight: '400' }}>so với tháng trước</span>
            </div>
          </div>
        </div>
      </div>

    </aside>
  );
};

export default SidebarWidgets;
