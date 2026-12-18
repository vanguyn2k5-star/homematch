import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Hero.css';
import {  ArrowRight, Search,  Maximize,  Home, Map, Layout, Calculator } from 'lucide-react';

const Hero = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('buy-house');
  const [searchParams, setSearchParams] = useState({
    keyword: '',
    type: '',
    price: '',
    area: ''
  });

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (searchParams.keyword) params.append('q', searchParams.keyword);
    if (searchParams.type) params.append('type', searchParams.type);
    if (searchParams.price) params.append('price', searchParams.price);
    if (searchParams.area) params.append('area', searchParams.area);
    
    if (activeTab === 'buy-house') {
      navigate(`/mua-nha?${params.toString()}`);
    } else if (activeTab === 'buy-land') {
      navigate(`/mua-dat?${params.toString()}`);
    } else if (activeTab === 'design') {
      navigate(`/thiet-ke?${params.toString()}`);
    } else {
      params.append('category', activeTab);
      navigate(`/tim-kiem?${params.toString()}`);
    }
  };

  return (
    <section className="hero-section">
      <div className="hero-bg">
        <div className="hero-overlay"></div>
      </div>

      <div className="container hero-content">
        <div className="hero-text-area">
          <p className="hero-subtitle">TÌM NHÀ - TÌM ĐẤT - THIẾT KẾ NGÔI NHÀ MƠ ƯỚC</p>
          <h1 className="hero-title">
            Ngôi nhà phù hợp<br />
            cho <span className="text-gold">cuộc sống</span> của bạn
          </h1>
          <p className="hero-description">
            HomeMatch giúp bạn tìm bất động sản, khám phá thiết kế<br />
            và ước tính chi phí xây dựng một cách nhanh chóng và chính xác.
          </p>

          {/* Mobile Quick Category Banner Strip */}
          <div className="hero-mobile-categories">
            <Link to="/mua-nha" className="hero-cat-btn">
              <span className="hero-cat-icon"><Home size={18} strokeWidth={2.2} /></span>
              <span>Mua nhà</span>
            </Link>
            <Link to="/mua-dat" className="hero-cat-btn">
              <span className="hero-cat-icon"><Map size={18} strokeWidth={2.2} /></span>
              <span>Mua đất</span>
            </Link>
            <Link to="/thiet-ke" className="hero-cat-btn">
              <span className="hero-cat-icon"><Layout size={18} strokeWidth={2.2} /></span>
              <span>Thiết kế</span>
            </Link>
            <Link to="/du-doan/xay-nha" className="hero-cat-btn">
              <span className="hero-cat-icon"><Calculator size={18} strokeWidth={2.2} /></span>
              <span>Dự toán</span>
            </Link>
          </div>

          <div className="hero-features">
            <div className="feature-item">
              <div className="feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#C09A6E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 21V10a8 8 0 0 1 16 0v11" />
                  <path d="M8 21v-7a4 4 0 0 1 8 0v7" />
                  <path d="M12 14v7" />
                </svg>
              </div>
              <div>
                <h4>Thiết kế đa dạng</h4>
                <p>1000+ mẫu nhà đẹp</p>
              </div>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#C09A6E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
                  <path d="M12 12a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" />
                </svg>
              </div>
              <div>
                <h4>Tư vấn thông minh</h4>
                <p>AI đề xuất phù hợp</p>
              </div>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#C09A6E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l-3 3" />
                </svg>
              </div>
              <div>
                <h4>Tiết kiệm thời gian</h4>
                <p>Tất cả trong một nền tảng</p>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-highlight-card">
          <div className="highlight-image">
             <img src="/images/thiet-ke/design-1.jpg" alt="Modern Villa" />
          </div>
          <div className="highlight-info">
            <span className="highlight-badge">MẪU NỔI BẬT</span>
            <h3>Modern Villa 024</h3>
            <p className="highlight-specs">
              <Maximize size={12} color="#9BA3AF"/> 5x20m • 3 tầng • 3 PN
            </p>
            <Link to="/thiet-ke/1" state={{ design: { id: 1, title: 'Modern Villa 024', badge: 'MẪU NỔI BẬT', price: '799.000đ', rating: '4.9', reviews: 128, img: '/images/thiet-ke/design-1.jpg', specs: '5x20m • 3 tầng • 3 PN', previews: [], floorPlans: [] } }} className="highlight-link">Xem chi tiết <ArrowRight size={14} /></Link>
          </div>
        </div>
      </div>

      <div className="container search-container-wrapper">
        <div className="search-box">
          <div className="search-tabs">
            <button className={`search-tab ${activeTab === 'buy-house' ? 'active' : ''}`} onClick={() => setActiveTab('buy-house')}>
              <span className="tab-icon-wrapper"><Home size={16} strokeWidth={2}/></span> Mua nhà
            </button>
            <button className={`search-tab ${activeTab === 'buy-land' ? 'active' : ''}`} onClick={() => setActiveTab('buy-land')}>
              <span className="tab-icon-wrapper"><Map size={16} strokeWidth={2}/></span> Mua đất
            </button>
            <button className={`search-tab ${activeTab === 'design' ? 'active' : ''}`} onClick={() => setActiveTab('design')}>
              <span className="tab-icon-wrapper"><Layout size={16} strokeWidth={2}/></span> Tìm thiết kế
            </button>
            <button className={`search-tab ${activeTab === 'estimate' ? 'active' : ''}`} onClick={() => navigate('/du-doan/xay-nha')}>
              <span className="tab-icon-wrapper"><Calculator size={16} strokeWidth={2}/></span> Dự toán xây dựng
            </button>
          </div>
          <div className="search-inputs">
            <div className="input-group main-input">
              <Search size={18} color="#9BA3AF"/>
              <input 
                type="text" 
                placeholder="Nhập khu vực, dự án, đường..." 
                value={searchParams.keyword}
                onChange={e => setSearchParams({...searchParams, keyword: e.target.value})}
                onKeyDown={e => e.key === 'Enter' && handleSearch()}
              />
            </div>
            <div className="input-group select-group">
              <select value={searchParams.type} onChange={e => setSearchParams({...searchParams, type: e.target.value})}>
                <option value="" disabled hidden>{activeTab === 'buy-land' ? 'Loại hình đất' : 'Loại bất động sản'}</option>
                {activeTab === 'buy-land' ? (
                  <>
                    <option value="Đất thổ cư">Đất thổ cư</option>
                    <option value="Đất dự án phân lô">Đất dự án phân lô</option>
                    <option value="Đất vườn / Nông nghiệp">Đất vườn / Nông nghiệp</option>
                  </>
                ) : (
                  <>
                    <option value="Nhà phố">Nhà phố</option>
                    <option value="Biệt thự">Biệt thự</option>
                    <option value="Căn hộ">Căn hộ / Chung cư</option>
                  </>
                )}
              </select>
            </div>
            <div className="input-group select-group">
              <select value={searchParams.price} onChange={e => setSearchParams({...searchParams, price: e.target.value})}>
                <option value="" disabled hidden>Khoảng giá</option>
                <option value="<5">Dưới 5 tỷ</option>
                <option value="5-10">5 - 10 tỷ</option>
                <option value=">10">Trên 10 tỷ</option>
              </select>
            </div>
            <div className="input-group select-group">
              <select value={searchParams.area} onChange={e => setSearchParams({...searchParams, area: e.target.value})}>
                <option value="" disabled hidden>Diện tích</option>
                <option value="<50">Dưới 50m2</option>
                <option value="50-100">50 - 100m2</option>
                <option value=">100">Trên 100m2</option>
              </select>
            </div>
            <button className="search-submit" onClick={handleSearch}>
              <Search size={18} strokeWidth={2.5} />
              Tìm kiếm
            </button>
          </div>
          <div className="search-tags">
            <span className="tag-label">Tìm kiếm phổ biến:</span>
            <Link to="/tim-kiem?q=Nhà phố" className="tag">Nhà phố</Link>
            <Link to="/tim-kiem?q=Chung cư" className="tag">Chung cư</Link>
            <Link to="/tim-kiem?q=Biệt thự" className="tag">Biệt thự</Link>
            <Link to="/tim-kiem?q=Đất nền" className="tag">Đất nền</Link>
            <Link to="/tim-kiem?q=Nhà mặt tiền" className="tag">Nhà mặt tiền</Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
