import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Briefcase, LayoutTemplate, MapPin, Search, ChevronDown, Filter, Bookmark, Star, MessageCircle, Heart, ArrowRight } from 'lucide-react';
import { useArchitects } from '../../../context/ArchitectsContext';
import './FollowedArchitectsMain.css';

const MOCK_ARCHITECTS = [
  {
    id: 1,
    name: 'KTS. Nguyễn Hoàng Nam',
    verified: true,
    rating: 4.9,
    reviews: 156,
    projects: 189,
    cover: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=400',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=150',
    styles: ['Nhà phố', 'Biệt thự'],
    tags: ['Modern', 'Tối giản', 'Hiện đại'],
    price: '150.000đ/m²',
    status: 'Đang nhận dự án'
  },
  {
    id: 2,
    name: 'KTS. Trần Minh Đức',
    verified: true,
    rating: 4.8,
    reviews: 98,
    projects: 128,
    cover: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=400',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150',
    styles: ['Nhà phố', 'Café', 'Văn phòng'],
    tags: ['Industrial', 'Hiện đại', 'Tối giản'],
    price: '180.000đ/m²',
    status: 'Đang nhận dự án'
  },
  {
    id: 3,
    name: 'KTS. Phạm Gia Hưng',
    verified: true,
    rating: 4.7,
    reviews: 76,
    projects: 92,
    cover: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=400',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150',
    styles: ['Biệt thự', 'Resort', 'Nội thất'],
    tags: ['Luxury', 'Resort', 'Tân cổ điển'],
    price: '200.000đ/m²',
    status: 'Đang nhận dự án'
  },
  {
    id: 4,
    name: 'KTS. Lê Hoàng Anh',
    verified: true,
    rating: 4.9,
    reviews: 112,
    projects: 167,
    cover: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=400',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150',
    styles: ['Nhà phố', 'Nội thất', 'Biệt thự'],
    tags: ['Minimalist', 'Japandi', 'Hiện đại'],
    price: '160.000đ/m²',
    status: 'Đang nhận dự án'
  },
];

const MOCK_UPDATES = [
  {
    id: 1,
    archName: 'KTS. Nguyễn Hoàng Nam',
    archAvatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=150',
    action: 'đã đăng thiết kế mới',
    time: '2 giờ trước',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=400',
    title: 'Thiết kế nội thất biệt thự hiện đại',
    likes: 12,
    comments: 45
  },
  {
    id: 2,
    archName: 'KTS. Trần Minh Đức',
    archAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150',
    action: 'đã cập nhật dự án',
    time: '5 giờ trước',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=400',
    title: 'Cập nhật dự án Café The Light',
    likes: 8,
    comments: 32
  },
  {
    id: 3,
    archName: 'KTS. Phạm Gia Hưng',
    archAvatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150',
    action: 'đã đăng thiết kế mới',
    time: '1 ngày trước',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=400',
    title: 'Thiết kế resort nghỉ dưỡng biển',
    likes: 15,
    comments: 67
  }
];

const FollowedArchitectsMain = ({ filters, onFiltersChange }) => {
  const navigate = useNavigate();
  const { architects, favorites, toggleFavorite } = useArchitects();
  const [activeTab, setActiveTab] = useState('Danh sách đã theo dõi');
  const [openFilter, setOpenFilter] = useState('');
  const [pendingId, setPendingId] = useState(null);

  const followedArchitects = useMemo(() => architects.filter(architect => {
    if (!architect.backendId || !favorites.includes(architect.id)) return false;
    const query = filters.search.trim().toLowerCase();
    if (query && !`${architect.name} ${(architect.specialties || []).join(' ')}`.toLowerCase().includes(query)) return false;
    if (filters.style && !(architect.styles || []).includes(filters.style)) return false;
    if (filters.location && !architect.location?.city?.toLowerCase().includes(filters.location.toLowerCase())) return false;
    if (filters.minRating && Number(architect.rating || 0) < Number(filters.minRating)) return false;
    return true;
  }), [architects, favorites, filters]);

  const handleUnfollow = async (architect) => {
    setPendingId(architect.id);
    try {
      await toggleFavorite(architect.id);
    } catch (error) {
      console.error(error);
    } finally {
      setPendingId(null);
    }
  };

  const updateFilter = (key, value) => onFiltersChange({ ...filters, [key]: value });

  const clearFilters = () => onFiltersChange({ search: '', style: '', location: '', experience: '', minRating: '', priceRange: '', availableOnly: true });

  const filterOptions = {
    style: [{ value: 'modern', label: 'Hiện đại' }, { value: 'minimalist', label: 'Tối giản' }, { value: 'japandi', label: 'Japandi' }],
    location: [{ value: 'Hồ Chí Minh', label: 'Hồ Chí Minh' }, { value: 'Hà Nội', label: 'Hà Nội' }, { value: 'Đà Nẵng', label: 'Đà Nẵng' }],
    experience: [{ value: '5', label: 'Từ 5 năm' }, { value: '10', label: 'Từ 10 năm' }],
    minRating: [{ value: '4', label: 'Từ 4 sao' }, { value: '4.5', label: 'Từ 4.5 sao' }]
  };

  return (
    <div className="fam-container">
      <div className="fam-scroll">

        {/* Header */}
        <div className="fam-header">
          <div className="fam-header-left">
            <h1 className="fam-title">Kiến trúc sư đã theo dõi</h1>
            <p className="fam-subtitle">Theo dõi các kiến trúc sư bạn yêu thích để cập nhật những thiết kế và dự án mới nhất.</p>
          </div>
          <div className="fam-header-right">
            <button className="fam-btn-outline" onClick={() => { clearFilters(); setActiveTab('Danh sách đã theo dõi'); }}>Quản lý danh sách</button>
          </div>
        </div>

        {/* Stats Row */}
        <div className="fam-stats-row">
          <div className="fam-stat-card">
            <div className="fam-stat-icon bg-orange-light text-orange"><Users size={20} /></div>
            <div className="fam-stat-info">
              <span className="fam-stat-label">Đang theo dõi</span>
              <span className="fam-stat-value">{favorites.length}</span>
              <span className="fam-stat-sub">Kiến trúc sư</span>
            </div>
          </div>
          <div className="fam-stat-card">
            <div className="fam-stat-icon bg-yellow-light text-yellow"><Briefcase size={20} /></div>
            <div className="fam-stat-info">
              <span className="fam-stat-label">Dự án mới</span>
              <span className="fam-stat-value">18</span>
              <span className="fam-stat-sub">Dự án cập nhật</span>
            </div>
          </div>
          <div className="fam-stat-card">
            <div className="fam-stat-icon bg-pink-light text-pink"><LayoutTemplate size={20} /></div>
            <div className="fam-stat-info">
              <span className="fam-stat-label">Thiết kế mới</span>
              <span className="fam-stat-value">24</span>
              <span className="fam-stat-sub">Thiết kế được đăng</span>
            </div>
          </div>
          <div className="fam-stat-card">
            <div className="fam-stat-icon bg-green-light text-green"><MapPin size={20} /></div>
            <div className="fam-stat-info">
              <span className="fam-stat-label">Đang online</span>
              <span className="fam-stat-value">5</span>
              <span className="fam-stat-sub">Kiến trúc sư</span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="fam-tabs">
          {['Danh sách đã theo dõi', 'Cập nhật mới', 'Bài đăng', 'Ưu đãi & Sự kiện'].map(tab => (
            <button
              key={tab}
              className={`fam-tab-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Search & Filter */}
        <div className="fam-filter-bar">
          <div className="fam-search-wrap">
            <Search size={18} className="text-gray" />
            <input type="search" value={filters.search} onChange={(event) => updateFilter('search', event.target.value)} placeholder="Tìm kiếm kiến trúc sư..." />
          </div>
          <div className="fam-filter-dropdowns">
            {[['style', 'Phong cách'], ['location', 'Khu vực'], ['experience', 'Kinh nghiệm'], ['minRating', 'Đánh giá']].map(([key, label]) => (
              <div key={key} className="fam-filter-control">
                <button className="fam-dropdown-btn" onClick={() => setOpenFilter(openFilter === key ? '' : key)}>{filters[key] ? filterOptions[key].find(option => option.value === filters[key])?.label : label} <ChevronDown size={16} /></button>
                {openFilter === key && <div className="fam-filter-menu">{filterOptions[key].map(option => <button key={option.value} onClick={() => { updateFilter(key, option.value); setOpenFilter(''); }}>{option.label}</button>)}<button onClick={() => { updateFilter(key, ''); setOpenFilter(''); }}>Tất cả</button></div>}
              </div>
            ))}
          </div>
          <button className="fam-filter-action-btn" onClick={clearFilters}><Filter size={16} /> Bộ lọc</button>
        </div>

        {/* Architect Grid */}
        <div className="fam-grid">
          {followedArchitects.length === 0 ? <div className="fam-empty-state">{favorites.length === 0 ? 'Bạn chưa theo dõi kiến trúc sư nào.' : 'Không tìm thấy kiến trúc sư phù hợp.'}</div> : followedArchitects.map(arch => (
            <div key={arch.id} className="fam-arch-card">
              <div className="fam-arch-cover">
                <img src={arch.coverImage || arch.avatar} alt="" />
                <button className="fam-bookmark-btn active" disabled={pendingId === arch.id} onClick={() => handleUnfollow(arch)} aria-label="Bỏ theo dõi"><Bookmark size={16} /></button>
              </div>
              <div className="fam-arch-body">
                <div className="fam-arch-avatar">
                  <img src={arch.avatar} alt={arch.name} />
                </div>
                <h3 className="fam-arch-name">
                  {arch.name} {arch.verified && <span className="verified-badge"><svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-1.9 14.7L6 12.6l1.5-1.5 2.6 2.6 6.4-6.4 1.5 1.5-7.9 7.9z" /></svg></span>}
                </h3>
                <p className="fam-arch-styles">{(arch.styles || []).join(', ') || 'Chưa cập nhật chuyên môn'}</p>
                <div className="fam-arch-rating-projects">
                  <span className="rating">{arch.rating ? <><Star size={12} fill="#F59E0B" color="#F59E0B" /> {arch.rating}{arch.reviews ? ` (${arch.reviews} đánh giá)` : ''}</> : 'Chưa có đánh giá'}</span>
                </div>
                <div className="fam-arch-projects">
                  <Briefcase size={12} /> {arch.projects ? `${arch.projects}+ dự án hoàn thành` : 'Chưa cập nhật số dự án'}
                </div>
                <div className="fam-arch-tags">
                  {(arch.specialties || []).map(tag => (
                    <span key={tag} className="fam-tag">{tag}</span>
                  ))}
                </div>
                <div className="fam-arch-price">
                  Giá dịch vụ: <strong>{arch.startingPrice ? `${arch.startingPrice.toLocaleString('vi-VN')}đ` : 'Chưa cập nhật'}</strong>
                </div>
                <div className="fam-arch-status">
                  <span className="status-dot"></span> Hồ sơ đang được theo dõi
                </div>
                <div className="fam-arch-actions">
                  <button className="fam-btn-secondary" onClick={() => navigate(`/kien-truc-su/${arch.id}`)}>Xem hồ sơ</button>
                  <button className="fam-btn-primary" onClick={() => navigate(`/dashboard/tin-nhan?userId=${arch.backendId}`)}>Nhắn tin <MessageCircle size={16} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Updates */}
        <div className="fam-section mt-40">
          <div className="fam-section-header">
            <h2 className="fam-section-title">Cập nhật mới từ kiến trúc sư bạn theo dõi</h2>
            <button type="button" onClick={() => setActiveTab('Cập nhật mới')} className="fam-link">Xem tất cả <ArrowRight size={16} /></button>
          </div>

          <div className="fam-updates-grid">
            <div className="fam-empty-state">Chưa có cập nhật mới từ các kiến trúc sư bạn đang theo dõi.</div>

            {/* Promo Card */}
            <div className="fam-update-card promo-card">
              <div className="fam-promo-content">
                <p className="fam-promo-subtitle">ƯU ĐÃI & SỰ KIỆN</p>
                <h3 className="fam-promo-title">Chưa có ưu đãi mới</h3>
                <p className="fam-promo-valid">Ưu đãi sẽ hiển thị khi có dữ liệu xác thực.</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default FollowedArchitectsMain;
