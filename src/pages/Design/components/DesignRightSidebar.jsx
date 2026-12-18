import React from 'react';
import { Star, Sparkles, Wand2, LayoutGrid, BadgeDollarSign, ShieldCheck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const popularDesigns = [
  {
    id: 1,
    title: 'Modern House 024',
    specs: '5x20m • 3 tầng',
    rating: '4.9',
    img: '/images/thiet-ke/design-1.jpg'
  },
  {
    id: 2,
    title: 'Minimal House 017',
    specs: '5x18m • 2 tầng',
    rating: '4.8',
    img: '/images/thiet-ke/design-2.jpg'
  },
  {
    id: 3,
    title: 'Villa Green 012',
    specs: '10x20m • 3 tầng',
    rating: '5.0',
    img: '/images/thiet-ke/design-4.jpg'
  }
];

const DesignRightSidebar = ({ filters, setFilters }) => {
  const navigate = useNavigate();

  return (
    <aside className="design-right-sidebar">
      {/* Smart Tools */}
      <div className="design-widget">
        <h4>Công cụ thiết kế thông minh</h4>
        
        <div className="smart-tool-item highlight" onClick={() => navigate('/find-my-home')} style={{ cursor: 'pointer' }}>
          <div className="tool-icon highlight-icon"><Sparkles size={24} strokeWidth={2.5} /></div>
          <div className="tool-content">
            <h5 className="highlight-text">AI GỢI Ý MẪU NHÀ</h5>
            <p>Trả lời vài câu hỏi để AI đề xuất mẫu nhà phù hợp nhất với bạn.</p>
            <button className="btn-start-now" onClick={(e) => { e.stopPropagation(); navigate('/find-my-home'); }}>Bắt đầu ngay</button>
          </div>
        </div>

        <div className="smart-tool-item" onClick={() => navigate('/thiet-ke/1/tuy-chinh')} style={{ cursor: 'pointer' }}>
          <div className="tool-icon normal-icon"><Wand2 size={24} strokeWidth={2.5} /></div>
          <div className="tool-content">
            <h5>Tùy chỉnh thiết kế</h5>
            <p>Điều chỉnh kích thước, công năng theo nhu cầu.</p>
          </div>
        </div>

        <Link to="/so-sanh-thiet-ke" style={{ textDecoration: 'none', color: 'inherit' }}>
          <div className="smart-tool-item">
            <div className="tool-icon normal-icon"><LayoutGrid size={24} strokeWidth={2.5} /></div>
            <div className="tool-content">
              <h5>So sánh thiết kế</h5>
              <p>So sánh tối đa 3 mẫu nhà cùng lúc.</p>
            </div>
          </div>
        </Link>

        <div className="smart-tool-item" onClick={() => navigate('/du-toan')} style={{ cursor: 'pointer' }}>
          <div className="tool-icon normal-icon"><BadgeDollarSign size={24} strokeWidth={2.5} /></div>
          <div className="tool-content">
            <h5>Ước tính chi phí</h5>
            <p>Dự toán chi phí xây dựng chi tiết cho từng mẫu.</p>
          </div>
        </div>
      </div>

      {/* Promo Banner */}
      <div className="design-promo-banner">
        <div className="promo-content">
          <h4>Bạn có mảnh đất<br />5x20m?</h4>
          <p>Khám phá ngay các mẫu thiết kế tối ưu cho mảnh đất 5x20m</p>
          <button className="btn-view-now" onClick={(e) => { 
            e.preventDefault(); 
            const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150);
            if (setFilters) {
              setFilters({ ...filters, searchQuery: '5x20m' });
            }
            document.querySelector('.design-list-section')?.scrollIntoView({ behavior: 'smooth' });
          }}>Xem ngay</button>
        </div>
        <img src="/images/thiet-ke/promo-3d-house.png" alt="3D House Model" className="promo-3d-graphic" />
      </div>

      {/* Popular Designs */}
      <div className="design-widget">
        <div className="widget-header">
          <h4>Thiết kế được yêu thích</h4>
          <span className="view-all" onClick={() => document.querySelector('.design-list-section')?.scrollIntoView({ behavior: 'smooth' })} style={{ cursor: 'pointer' }}>Xem tất cả</span>
        </div>
        
        <div className="popular-list">
          {popularDesigns.map(item => (
            <Link to={`/thiet-ke/${item.id}`} key={item.id} style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="popular-item">
                <img src={item.img} alt={item.title} className="p-img" />
                <div className="p-content">
                  <h5>{item.title}</h5>
                  <div className="p-meta">
                    <p>{item.specs}</p>
                    <div className="p-rating">
                      <Star size={14} fill="#F59E0B" color="#F59E0B" /> <span>{item.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Guarantees */}
      <div className="design-widget guarantees-widget">
        <h4>Cam kết từ HomeMatch</h4>
        <div className="guarantees-list">
          <div className="g-item">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C39268" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg>
            Bản vẽ chuẩn xác, chi tiết
          </div>
          <div className="g-item">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C39268" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg>
            Hồ sơ đầy đủ, dễ thi công
          </div>
          <div className="g-item">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C39268" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg>
            Hỗ trợ chỉnh sửa theo yêu cầu
          </div>
          <div className="g-item">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C39268" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg>
            Hoàn tiền 100% nếu không hài lòng
          </div>
        </div>
        <div className="guarantees-watermark">
          <ShieldCheck size={90} strokeWidth={1} />
        </div>
      </div>
    </aside>
  );
};

export default DesignRightSidebar;
