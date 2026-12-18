import React from 'react';
import { ArrowLeft, Clock, Flame, ChevronRight, Home, MapPin, PenTool, User } from 'lucide-react';
import './SearchHero.css';
import { Link, useSearchParams } from 'react-router-dom';

const SearchHero = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || 'Tất cả bất động sản';
  return (
    <div className="search-hero">
      <img src="/images/find_my_home_hero_bg.png" alt="Background" className="search-hero-bg" />
      <div className="search-hero-overlay"></div>
      
      <div className="search-hero-content">
        <div className="search-hero-left">
          <Link to="/" className="search-breadcrumb">
            <ArrowLeft size={16} />
            <span>Kết quả tìm kiếm</span>
          </Link>
          
          <h1 className="search-title">{query}</h1>
          <p className="search-subtitle">
            Tìm thấy kết quả phù hợp với <strong>"{query}"</strong>
          </p>
          
          <div className="search-tags">
            {query !== 'Tất cả bất động sản' && <Link to={`/tim-kiem?q=${query}`} className="search-tag">{query}</Link>}
            <Link to="/tim-kiem?q=Nhà phố" className="search-tag" style={{textDecoration: 'none'}}>Nhà phố</Link>
            <Link to="/tim-kiem?q=Biệt thự" className="search-tag" style={{textDecoration: 'none'}}>Biệt thự</Link>
            <Link to="/tim-kiem?q=Đất nền" className="search-tag" style={{textDecoration: 'none'}}>Đất nền</Link>
          </div>
        </div>
        
        <div className="search-hero-right">
          {/* History Box */}
          <div className="search-history-box">
            <h3 className="history-box-title">
              <Clock size={16} /> Lịch sử tìm kiếm
            </h3>
            <ul className="history-list">
              <li><Link to="/tim-kiem?q=Nhà phố hiện đại 3 tầng" className="history-link"><Clock size={14} className="icon-gray" /> Nhà phố hiện đại 3 tầng</Link></li>
              <li><Link to="/tim-kiem?q=Đất nền Thủ Đức" className="history-link"><Clock size={14} className="icon-gray" /> Đất nền Thủ Đức</Link></li>
              <li><Link to="/tim-kiem?q=Thiết kế nhà 1 tầng" className="history-link"><Clock size={14} className="icon-gray" /> Thiết kế nhà 1 tầng</Link></li>
              <li><Link to="/tim-kiem?q=Kiến trúc sư phong cách hiện đại" className="history-link"><Clock size={14} className="icon-gray" /> Kiến trúc sư hiện đại</Link></li>
            </ul>
            <Link to="/tim-kiem" className="history-view-all">Xem tất cả</Link>
          </div>
          
          {/* Trending Box */}
          <div className="search-history-box">
            <h3 className="history-box-title fire-title">
              <Flame size={16} className="icon-orange" /> Tìm kiếm gần đây
            </h3>
            <ul className="history-list">
              <li><Link to="/tim-kiem?q=Nhà phố" className="history-link"><Home size={14} className="icon-gray" /> Nhà phố</Link></li>
              <li><Link to="/tim-kiem?q=Biệt thự" className="history-link"><Home size={14} className="icon-gray" /> Biệt thự</Link></li>
              <li><Link to="/tim-kiem?q=Đất nền" className="history-link"><MapPin size={14} className="icon-gray" /> Đất nền</Link></li>
              <li><Link to="/tim-kiem?q=Thiết kế" className="history-link"><PenTool size={14} className="icon-gray" /> Thiết kế</Link></li>
              <li><Link to="/tim-kiem?q=Kiến trúc sư" className="history-link"><User size={14} className="icon-gray" /> Kiến trúc sư</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchHero;
