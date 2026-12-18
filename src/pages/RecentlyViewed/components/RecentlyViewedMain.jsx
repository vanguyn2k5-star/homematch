import React, { useState } from 'react';
import { Clock, Scale, Trash2, Search, ChevronDown, MapPin, Grid, ArrowRight, LayoutTemplate, Briefcase, Ruler, BadgeCheck, MessageCircle, Home, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../../context/AppContext';
import '../../Favorites/components/FavoritesMain.css'; // Reusing styles

const RecentlyViewedMain = () => {
  const { recentlyViewed, removeRecentlyViewed, clearRecentlyViewed, addToCompare, compareList } = useAppContext();
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('Tất cả');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState('Mới nhất');
  const [showSortDropdown, setShowSortDropdown] = useState(false);

  const handleRemove = (e, id) => {
    e.preventDefault();
    e.stopPropagation();
    removeRecentlyViewed(id);
  };

  const handleCompare = (e, item) => {
    e.preventDefault();
    e.stopPropagation();
    addToCompare(item);
    navigate('/so-sanh-thiet-ke');
  };

  const clearAll = () => {
    if (window.confirm("Bạn có chắc muốn xóa tất cả lịch sử đã xem?")) {
      clearRecentlyViewed();
    }
  };

  // Process filters
  let displayItems = recentlyViewed;
  if (searchQuery) {
    displayItems = displayItems.filter(f => f.title?.toLowerCase().includes(searchQuery.toLowerCase()) || f.name?.toLowerCase().includes(searchQuery.toLowerCase()));
  }

  // Sort
  if (sortOrder === 'Mới nhất') {
    displayItems.sort((a, b) => new Date(b.viewedAt || 0) - new Date(a.viewedAt || 0));
  } else if (sortOrder === 'Cũ nhất') {
    displayItems.sort((a, b) => new Date(a.viewedAt || 0) - new Date(b.viewedAt || 0));
  } else if (sortOrder === 'Giá: Thấp đến cao') {
    displayItems.sort((a, b) => {
      const priceA = parseInt(a.price?.replace(/\D/g, '') || '0');
      const priceB = parseInt(b.price?.replace(/\D/g, '') || '0');
      return priceA - priceB;
    });
  }

  const houses = displayItems.filter(f => f.type === 'house');
  const lands = displayItems.filter(f => f.type === 'land');
  const designs = displayItems.filter(f => f.type === 'design');
  const architects = displayItems.filter(f => f.type === 'architect');

  const getFilteredItems = (typeStr, items) => {
    if (activeFilter === 'Tất cả' || activeFilter === typeStr) return items;
    return [];
  };

  const filteredHouses = getFilteredItems('Nhà đã xem', houses);
  const filteredLands = getFilteredItems('Đất đã xem', lands);
  const filteredDesigns = getFilteredItems('Thiết kế đã xem', designs);
  const filteredArchitects = getFilteredItems('KTS đã xem', architects);

  // Time formatting helper
  const formatTimeAgo = (isoString) => {
    if (!isoString) return 'Gần đây';
    const seconds = Math.floor((new Date() - new Date(isoString)) / 1000);
    if (seconds < 60) return 'Vừa xong';
    if (seconds < 3600) return `${Math.floor(seconds / 60)} phút trước`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)} giờ trước`;
    return `${Math.floor(seconds / 86400)} ngày trước`;
  };

  return (
    <div className="fm-container">
      <div className="fm-scroll">
        
        {/* Header */}
        <div className="fm-header">
          <div className="fm-header-left">
            <h1 className="fm-title"><Clock size={28} className="fm-title-icon" style={{color: '#3B82F6', fill: '#EFF6FF'}} /> Đã xem gần đây</h1>
            <p className="fm-subtitle">Lịch sử các bất động sản và chuyên gia bạn vừa tham khảo</p>
          </div>
          <div className="fm-header-right">
            <button className="fm-btn-outline" onClick={() => navigate('/so-sanh-thiet-ke')}><Scale size={16} /> So sánh ({compareList.length})</button>
            <button className="fm-btn-outline danger" onClick={clearAll}><Trash2 size={16} /> Xóa lịch sử</button>
          </div>
        </div>

        {/* Categories */}
        <div className="fm-categories">
          <button className={`fm-cat-btn ${activeFilter === 'Tất cả' ? 'active' : ''}`} onClick={() => setActiveFilter('Tất cả')}>
            <Clock size={16} /> Tất cả <span className="fm-count">{recentlyViewed.length}</span>
          </button>
          <button className={`fm-cat-btn ${activeFilter === 'Nhà đã xem' ? 'active' : ''}`} onClick={() => setActiveFilter('Nhà đã xem')}>
            <Home size={16} /> Nhà <span className="fm-count">{houses.length}</span>
          </button>
          <button className={`fm-cat-btn ${activeFilter === 'Đất đã xem' ? 'active' : ''}`} onClick={() => setActiveFilter('Đất đã xem')}>
            <MapPin size={16} /> Đất <span className="fm-count">{lands.length}</span>
          </button>
          <button className={`fm-cat-btn ${activeFilter === 'Thiết kế đã xem' ? 'active' : ''}`} onClick={() => setActiveFilter('Thiết kế đã xem')}>
            <LayoutTemplate size={16} /> Thiết kế <span className="fm-count">{designs.length}</span>
          </button>
          <button className={`fm-cat-btn ${activeFilter === 'KTS đã xem' ? 'active' : ''}`} onClick={() => setActiveFilter('KTS đã xem')}>
            <Briefcase size={16} /> KTS <span className="fm-count">{architects.length}</span>
          </button>
        </div>

        {/* Search & Filter Bar */}
        <div className="fm-search-bar">
          <div className="fm-search-input-wrap">
            <Search size={18} className="fm-search-icon" />
            <input type="text" placeholder="Tìm kiếm trong lịch sử..." className="fm-search-input" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
          </div>
          <div className="fm-filter-group">
            <div className="fm-filter-dropdown-container">
              <button className="fm-filter-btn" onClick={(e) => { e.preventDefault(); setShowSortDropdown(!showSortDropdown); }}>
                Sắp xếp: {sortOrder} <ChevronDown size={16} style={{ transform: showSortDropdown ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
              </button>
              {showSortDropdown && (
                <div className="fm-filter-dropdown-menu">
                  <button className={`fm-filter-dropdown-item ${sortOrder === 'Mới nhất' ? 'active' : ''}`} onClick={() => { setSortOrder('Mới nhất'); setShowSortDropdown(false); }}>Mới nhất</button>
                  <button className={`fm-filter-dropdown-item ${sortOrder === 'Cũ nhất' ? 'active' : ''}`} onClick={() => { setSortOrder('Cũ nhất'); setShowSortDropdown(false); }}>Cũ nhất</button>
                  <button className={`fm-filter-dropdown-item ${sortOrder === 'Giá: Thấp đến cao' ? 'active' : ''}`} onClick={() => { setSortOrder('Giá: Thấp đến cao'); setShowSortDropdown(false); }}>Giá: Thấp đến cao</button>
                </div>
              )}
            </div>
          </div>
          <button className="fm-clear-filter" onClick={(e) => { e.preventDefault(); setSearchQuery(''); setSortOrder('Mới nhất'); setActiveFilter('Tất cả'); }}>Xóa bộ lọc</button>
        </div>

        {/* Houses */}
        {filteredHouses.length > 0 && (
        <div className="fm-section">
          <div className="fm-section-header">
            <h2 className="fm-section-title"><Home size={20} /> Nhà đã xem</h2>
            <a href="#" onClick={(e) => { e.preventDefault(); setActiveFilter('Nhà đã xem'); }} className="fm-section-link">Xem tất cả <ArrowRight size={16} /></a>
          </div>
          <div className="fm-grid houses-grid">
            {filteredHouses.map(house => (
              <div key={house.id} className="fm-card" onClick={() => navigate(house.url || `/chi-tiet-nha/${house.id}`)} style={{ cursor: 'pointer' }}>
                <div className="fm-card-image">
                  <img src={house.image} alt={house.title} />
                  <div className="fm-card-badge" style={{ background: 'rgba(0,0,0,0.6)', top: 12, left: 12 }}>{formatTimeAgo(house.viewedAt)}</div>
                  <button className="fm-card-heart" onClick={(e) => handleRemove(e, house.id)}><X size={16} /></button>
                </div>
                <div className="fm-card-content">
                  <h3 className="fm-card-title">{house.title}</h3>
                  <p className="fm-card-location"><MapPin size={14} /> {house.location}</p>
                  <p className="fm-card-size"><Grid size={14} /> {house.size}</p>
                  <div className="fm-card-footer">
                    <div className="fm-card-price-wrap">
                      <span className="fm-card-price">{house.price}</span>
                      {house.oldPrice && <span className="fm-card-old-price">{house.oldPrice}</span>}
                    </div>
                    <div className="fm-card-actions">
                      <button className="fm-icon-btn" onClick={(e) => handleCompare(e, house.id)}><Scale size={16} /></button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        )}

        {/* Lands */}
        {filteredLands.length > 0 && (
        <div className="fm-section mt-40">
          <div className="fm-section-header">
            <h2 className="fm-section-title text-green"><MapPin size={20} /> Đất đã xem</h2>
            <a href="#" onClick={(e) => { e.preventDefault(); setActiveFilter('Đất đã xem'); }} className="fm-section-link">Xem tất cả <ArrowRight size={16} /></a>
          </div>
          <div className="fm-grid lands-grid">
            {filteredLands.map(land => (
              <div key={land.id} className="fm-card" onClick={() => navigate(land.url || `/mua-dat/${land.id}`)} style={{ cursor: 'pointer' }}>
                <div className="fm-card-image">
                  <img src={land.image} alt={land.title} />
                  <div className="fm-card-badge" style={{ background: 'rgba(0,0,0,0.6)', top: 12, left: 12 }}>{formatTimeAgo(land.viewedAt)}</div>
                  <button className="fm-card-heart" onClick={(e) => handleRemove(e, land.id)}><X size={16} /></button>
                </div>
                <div className="fm-card-content">
                  <h3 className="fm-card-title">{land.title}</h3>
                  <p className="fm-card-location"><MapPin size={14} /> {land.location}</p>
                  <p className="fm-card-size"><Grid size={14} /> {land.size}</p>
                  <div className="fm-card-footer">
                    <span className="fm-card-price text-orange">{land.price}</span>
                    <div className="fm-card-actions">
                      <button className="fm-icon-btn" onClick={(e) => handleCompare(e, land.id)}><Scale size={16} /></button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        )}

        {/* Designs */}
        {filteredDesigns.length > 0 && (
        <div className="fm-section mt-40">
          <div className="fm-section-header">
            <h2 className="fm-section-title text-purple"><LayoutTemplate size={20} /> Thiết kế đã xem</h2>
            <a href="#" onClick={(e) => { e.preventDefault(); setActiveFilter('Thiết kế đã xem'); }} className="fm-section-link">Xem tất cả <ArrowRight size={16} /></a>
          </div>
          <div className="fm-grid designs-grid">
            {filteredDesigns.map(design => (
              <div key={design.id} className="fm-card" onClick={() => navigate(design.url || `/thiet-ke/${design.id}`)} style={{ cursor: 'pointer' }}>
                <div className="fm-card-image">
                  <img src={design.image} alt={design.title} />
                  <div className="fm-card-badge" style={{ background: 'rgba(0,0,0,0.6)', top: 12, left: 12 }}>{formatTimeAgo(design.viewedAt)}</div>
                  <button className="fm-card-heart" onClick={(e) => handleRemove(e, design.id)}><X size={16} /></button>
                </div>
                <div className="fm-card-content">
                  <h3 className="fm-card-title">{design.title}</h3>
                  <p className="fm-card-location"><MapPin size={14} /> {design.style}</p>
                  <p className="fm-card-size"><Ruler size={14} /> {design.size}</p>
                  <div className="fm-card-footer">
                    <div className="fm-card-price-wrap">
                      <span className="fm-card-price text-orange">{design.price}</span>
                    </div>
                    <div className="fm-card-actions">
                      <button className="fm-icon-btn" onClick={(e) => handleCompare(e, design.id)}><Scale size={16} /></button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        )}

        {/* Architects */}
        {filteredArchitects.length > 0 && (
        <div className="fm-section mt-40">
          <div className="fm-section-header">
            <h2 className="fm-section-title text-blue"><Briefcase size={20} /> KTS đã xem</h2>
            <a href="#" onClick={(e) => { e.preventDefault(); setActiveFilter('KTS đã xem'); }} className="fm-section-link">Xem tất cả <ArrowRight size={16} /></a>
          </div>
          <div className="fm-grid architects-grid">
            {filteredArchitects.map(arch => (
              <div key={arch.id} className="fm-arch-card" onClick={() => navigate(arch.url || `/kien-truc-su/${arch.id}`)} style={{ cursor: 'pointer' }}>
                <div className="fm-arch-header">
                  <div className="fm-arch-avatar">
                    <img src={arch.image} alt={arch.name} />
                  </div>
                  <div className="fm-arch-info">
                    <h3 className="fm-arch-name">
                      {arch.name} {arch.verified && <BadgeCheck size={16} className="text-blue" fill="#E0F2FE" />}
                    </h3>
                    <div className="fm-arch-rating">
                      <span className="star">★</span> {arch.rating} <span className="reviews">({arch.reviews} đánh giá)</span>
                    </div>
                    <p className="fm-arch-stat" style={{color: '#8B5CF6'}}><Clock size={14} /> {formatTimeAgo(arch.viewedAt)}</p>
                  </div>
                </div>
                <div className="fm-arch-actions">
                  <button className="fm-arch-btn" onClick={(e) => { e.preventDefault(); e.stopPropagation(); navigate(arch.url || `/kien-truc-su/${arch.id}`); }}>Xem hồ sơ</button>
                  <button className="fm-arch-chat-btn" onClick={(e) => { e.preventDefault(); e.stopPropagation(); navigate('/dashboard/tin-nhan'); }}><MessageCircle size={18} /></button>
                  <button className="fm-icon-btn danger" style={{ padding: '8px', borderRadius: '8px', border: '1px solid #E2E8F0', background: 'white', color: '#64748B', marginLeft: '8px' }} onClick={(e) => handleRemove(e, arch.id)}><X size={16} /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
        )}

        {recentlyViewed.length === 0 && (
          <div className="fm-empty-state" style={{ textAlign: 'center', padding: '60px 20px', color: '#64748B' }}>
            <Clock size={48} style={{ margin: '0 auto 16px', color: '#CBD5E1' }} />
            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1E293B', marginBottom: '8px' }}>Chưa có lịch sử xem</h3>
            <p style={{ fontSize: '14px', marginBottom: '24px' }}>Các bất động sản và chuyên gia bạn đã xem sẽ hiển thị ở đây để dễ dàng tìm lại.</p>
            <button onClick={() => navigate('/')} style={{ padding: '10px 20px', background: '#3B82F6', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '500' }}>Về trang chủ</button>
          </div>
        )}

      </div>
    </div>
  );
};

export default RecentlyViewedMain;
