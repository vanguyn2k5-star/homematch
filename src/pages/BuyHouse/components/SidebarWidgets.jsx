import React, { useState } from 'react';
import { Bell, X, Check } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../../../context/AppContext';

const SidebarWidgets = () => {
  const { compareList, removeFromCompare, clearCompare, addSavedSearch } = useAppContext();
  const [isSaved, setIsSaved] = useState(false);
  const navigate = useNavigate();

  const handleSaveSearch = (e) => {
    e.preventDefault();
    const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150);
    
    addSavedSearch({ id: Date.now(), title: 'Tìm kiếm mua nhà', time: new Date().toLocaleDateString() });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };
  return (
    <aside className="buy-house-sidebar-right">
      
      {/* Map Widget */}
      <div className="widget map-widget">
        <div className="map-widget-tabs">
          <Link to="/ban-do" className="btn-map-tab active" style={{ textDecoration: 'none' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"></polygon><line x1="8" y1="2" x2="8" y2="18"></line><line x1="16" y1="6" x2="16" y2="22"></line></svg>
            Bản đồ
          </Link>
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
        <p>Nhận thông báo khi có bất động sản mới phù hợp với tiêu chí của bạn.</p>
        <button className="btn-save-search" onClick={handleSaveSearch} style={{ backgroundColor: isSaved ? '#10b981' : '', color: isSaved ? '#fff' : '' }}>
          {isSaved ? <Check size={16} /> : <Bell size={16} />} 
          {isSaved ? ' Đã lưu tìm kiếm' : ' Lưu tìm kiếm'}
        </button>
      </div>

      {/* Compare Widget */}
      <div className="widget compare-widget">
        <div className="compare-header">
          <h4>So sánh ({compareList.length}/3)</h4>
          {compareList.length > 0 && <span className="compare-clear" onClick={clearCompare} style={{ cursor: 'pointer' }}>Xóa tất cả</span>}
        </div>
        
        <div className="compare-list">
          {compareList.length > 0 ? compareList.map(item => (
            <div className="compare-item" key={item.id}>
              <img src={item.img} alt="Thumb" />
              <div className="compare-info">
                <span className="c-title">{item.title}</span>
                <span className="c-price">{item.price}</span>
              </div>
              <button className="c-remove" onClick={(e) => { e.preventDefault(); removeFromCompare(item.id); }}><X size={14}/></button>
            </div>
          )) : (
            <p style={{ fontSize: '13px', color: '#6B7280', margin: '10px 0' }}>Chưa có bất động sản nào để so sánh. Bạn có thể thêm từ trang chi tiết.</p>
          )}
        </div>
        
        <button 
          className="btn-compare" 
          onClick={(e) => { 
            e.preventDefault(); 
            const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150);
            if (compareList.length > 0) navigate('/so-sanh-thiet-ke');
          }}
          disabled={compareList.length === 0}
          style={{ opacity: compareList.length === 0 ? 0.5 : 1, cursor: compareList.length === 0 ? 'not-allowed' : 'pointer' }}
        >
          So sánh ngay
        </button>
      </div>

      {/* Promo Widget */}
      <div className="widget promo-widget">
        <div className="promo-content">
          <h4>Bán nhà nhanh hơn với HomeMatch</h4>
          <p>Tiếp cận hàng ngàn khách hàng tiềm năng chỉ trong 48h.</p>
          <button className="btn-promo" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>Đăng tin ngay</button>
        </div>
      </div>

    </aside>
  );
};

export default SidebarWidgets;
