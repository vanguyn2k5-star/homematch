import React from 'react';
import { ArrowRight, BadgePercent, MapPin, PenTool, ShieldCheck, Heart } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import './SearchRightSidebar.css';

const SearchRightSidebar = () => {
  const navigate = useNavigate();
  return (
    <div className="search-right-sidebar">
      
      {/* Promo Banner */}
      <div className="right-promo-banner">
        <img src="/images/trang-chu/modern_townhouse_1.jpg" alt="Promo" className="promo-bg" />
        <div className="sr-promo-overlay"></div>
        <div className="sr-promo-content">
          <h3 className="sr-promo-title">Thiết kế ngôi nhà trong mơ của bạn</h3>
          <p className="sr-promo-desc">Hàng ngàn mẫu thiết kế đẹp, hiện đại</p>
          <button className="sr-promo-btn" onClick={() => navigate('/thiet-ke')}>Khám phá ngay <ArrowRight size={14} /></button>
        </div>
      </div>

      {/* Offers List */}
      <div className="right-box">
        <div className="box-header">
          <h3 className="box-title">Ưu đãi nổi bật</h3>
          <a href="#" onClick={(e) => { e.preventDefault(); navigate('/thiet-ke'); }} className="box-link">Xem tất cả</a>
        </div>
        <div className="offer-list">
          <Link to="/thiet-ke" className="offer-item">
            <div className="offer-icon bg-orange-light text-orange"><BadgePercent size={20} /></div>
            <div className="offer-info">
              <h4 className="offer-title">Giảm 15% thiết kế nhà phố</h4>
              <p className="offer-desc">Áp dụng đến 30/06/2026</p>
            </div>
          </Link>
          <Link to="/thiet-ke" className="offer-item">
            <div className="offer-icon bg-green-light text-green"><ShieldCheck size={20} /></div>
            <div className="offer-info">
              <h4 className="offer-title">Miễn phí tư vấn kiến trúc sư</h4>
              <p className="offer-desc">Cho khách hàng mới</p>
            </div>
          </Link>
          <Link to="/thiet-ke" className="offer-item">
            <div className="offer-icon bg-blue-light text-blue"><PenTool size={20} /></div>
            <div className="offer-info">
              <h4 className="offer-title">Ưu đãi bản vẽ 3D</h4>
              <p className="offer-desc">Giảm đến 20%</p>
            </div>
          </Link>
        </div>
      </div>

      {/* Related Items */}
      <div className="right-box">
        <div className="box-header">
          <h3 className="box-title">Có thể bạn quan tâm</h3>
        </div>
        <div className="related-list">
          
          <Link to="/tim-kiem?q=Biệt thự hiện đại 3 tầng" className="related-item">
            <div className="related-image-wrap">
              <img src="/images/trang-chu/luxury_villa_1.jpg" alt="Biệt thự hiện đại" className="related-image" />
              <button className="related-heart" onClick={(e) => { e.preventDefault(); e.currentTarget.classList.toggle('active'); e.currentTarget.style.color = e.currentTarget.classList.contains('active') ? '#ef4444' : ''; }}><Heart size={14} /></button>
            </div>
            <div className="related-info">
              <h4 className="related-title">Biệt thự hiện đại 3 tầng</h4>
              <p className="related-meta">Từ 6.5 tỷ <span className="dot"></span> Quận 2</p>
            </div>
          </Link>
          
          <Link to="/tim-kiem?q=Nhà phố tân cổ điển" className="related-item">
            <div className="related-image-wrap">
              <img src="/images/trang-chu/modern_townhouse_1.jpg" alt="Nhà phố tân cổ điển" className="related-image" />
              <button className="related-heart" onClick={(e) => { e.preventDefault(); e.currentTarget.classList.toggle('active'); e.currentTarget.style.color = e.currentTarget.classList.contains('active') ? '#ef4444' : ''; }}><Heart size={14} /></button>
            </div>
            <div className="related-info">
              <h4 className="related-title">Nhà phố tân cổ điển</h4>
              <p className="related-meta">Từ 4.8 tỷ <span className="dot"></span> Gò Vấp</p>
            </div>
          </Link>
          
          <Link to="/tim-kiem?q=Đất nền view đẹp" className="related-item">
            <div className="related-image-wrap">
              <img src="/images/trang-chu/mua-dat.jpg" alt="Đất nền" className="related-image" />
              <button className="related-heart" onClick={(e) => { e.preventDefault(); e.currentTarget.classList.toggle('active'); e.currentTarget.style.color = e.currentTarget.classList.contains('active') ? '#ef4444' : ''; }}><Heart size={14} /></button>
            </div>
            <div className="related-info">
              <h4 className="related-title">Đất nền view đẹp</h4>
              <p className="related-meta">Từ 2.1 tỷ <span className="dot"></span> Thủ Đức</p>
            </div>
          </Link>
          
          <Link to="/tim-kiem?q=Thiết kế nhà phố 3 tầng" className="related-item">
            <div className="related-image-wrap">
              <img src="/images/trang-chu/thiet-ke.jpg" alt="Thiết kế nhà phố" className="related-image" />
              <button className="related-heart" onClick={(e) => { e.preventDefault(); e.currentTarget.classList.toggle('active'); e.currentTarget.style.color = e.currentTarget.classList.contains('active') ? '#ef4444' : ''; }}><Heart size={14} /></button>
            </div>
            <div className="related-info">
              <h4 className="related-title">Thiết kế nhà phố 3 tầng</h4>
              <p className="related-meta">Từ 15 triệu <span className="dot"></span> 100 m²</p>
            </div>
          </Link>

        </div>
      </div>

    </div>
  );
};

export default SearchRightSidebar;
