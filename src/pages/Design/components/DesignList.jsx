import React, { useState } from 'react';
import { ChevronDown, Heart, Star, Scan, Box, Layers, Home as HomeIcon, Search } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useAppContext } from '../../../context/AppContext';
import { useNavigate } from 'react-router-dom';

const removeAccents = (str) => {
  return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D');
};

import { mockDesigns as mockDesignsData } from '../../../data/mockDesigns';
import { normalizeDesignAssets } from '../../../data/designAssets';

// Keep export for backward compatibility
export const designs = mockDesignsData.map(normalizeDesignAssets);

const DesignList = ({ filters, sortOption, setSortOption }) => {
  const { toggleFavorite, isFavorite, addToCompare, compareList } = useAppContext();
  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);
  const q = searchParams.get('q');
  const [viewMode, setViewMode] = useState('grid');
  const [visibleCount, setVisibleCount] = useState(8);

  const [designsData, setDesignsData] = useState([]);
  const [loading, setLoading] = useState(true);

  React.useEffect(() => {
    const fetchDesigns = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/v1/designs?limit=20');
        if (res.ok) {
          const data = await res.json();
          if (data.data && data.data.length > 0) {
            // Sort by DesignId ascending so Design 1, 2, 3, 4, 5, 6, 7, 8 are in exact order matching Image 1
            const sortedData = [...data.data].sort((a, b) => Number(a.DesignId) - Number(b.DesignId));

            const mapped = sortedData.slice(0, 8).map((d) => {
              const designIdNum = Number(d.DesignId);
              const mockMatch = mockDesignsData.find(m => m.id === designIdNum) || {};
              const imgUrl = d.Image || mockMatch.img || `/images/thiet-ke/design-${designIdNum}.jpg`;
              return normalizeDesignAssets({
                ...mockMatch,
                id: designIdNum.toString(),
                type: 'design',
                title: d.Title || mockMatch.title,
                category: mockMatch.category || (d.Style === 'Tân cổ điển' || d.Style === 'Cổ điển Pháp' || d.Style === 'Indochine' ? 'biet-thu' : 'nha-pho'),
                style: d.Style || mockMatch.style,
                styleId: mockMatch.styleId || (d.Style === 'Hiện đại' ? 'hien-dai' : (d.Style === 'Tân cổ điển' ? 'tan-co-dien' : 'modern')),
                specs: mockMatch.specs || '3 tầng • 4 phòng ngủ • 100m2',
                price: d.EstimatedCost 
                  ? new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(d.EstimatedCost)
                  : (mockMatch.price || '12.000.000đ'),
                priceVal: d.EstimatedCost ? parseFloat(d.EstimatedCost) : (mockMatch.priceVal || 12000000),
                originalPrice: mockMatch.originalPrice,
                badge: mockMatch.badge,
                image: imgUrl,
                img: imgUrl,
                previews: mockMatch.previews && mockMatch.previews.length > 0 ? mockMatch.previews : [imgUrl],
                rating: mockMatch.rating || 4.8,
                reviews: mockMatch.reviews || 120,
                tags: mockMatch.tags || ['Bán chạy', d.Style || 'Hiện đại'],
                architectId: mockMatch.architectId || (d.ArchitectId ? `arc_00${d.ArchitectId}` : 'arc_001'),
                createdAt: d.CreatedAt || mockMatch.createdAt,
                url: `/thiet-ke/${designIdNum}`,
                virtualTour: mockMatch.virtualTour || { enabled: false, scenes: [] }
              }, designIdNum - 1);
            });

            // If fewer than 8, complement from mockDesignsData
            let finalEight = [...mapped];
            if (finalEight.length < 8) {
              const existingIds = new Set(finalEight.map(c => Number(c.id)));
              for (let i = 0; i < mockDesignsData.length && finalEight.length < 8; i++) {
                if (!existingIds.has(mockDesignsData[i].id)) {
                  const m = mockDesignsData[i];
                  const imgUrl = m.img || `/images/thiet-ke/design-${m.id}.jpg`;
                  finalEight.push(normalizeDesignAssets({
                    ...m,
                    image: imgUrl,
                    img: imgUrl,
                    url: `/thiet-ke/${m.id}`
                  }, m.id - 1));
                  existingIds.add(m.id);
                }
              }
            }

            // Always ensure sorted 1..8 ascending, each card strictly matching its own design image
            finalEight.sort((a, b) => Number(a.id) - Number(b.id));
            finalEight = finalEight.slice(0, 8).map(item => ({
              ...item,
              image: item.img || `/images/thiet-ke/design-${item.id}.jpg`,
              img: item.img || `/images/thiet-ke/design-${item.id}.jpg`
            }));

            setDesignsData(finalEight);
          } else {
            // Fallback: 8 mock designs with corresponding unique images 1..8
            const sampleDesigns = mockDesignsData.slice(0, 8).map(d => normalizeDesignAssets({
              ...d,
              image: d.img || `/images/thiet-ke/design-${d.id}.jpg`,
              img: d.img || `/images/thiet-ke/design-${d.id}.jpg`
            }, d.id - 1));
            setDesignsData(sampleDesigns);
          }
        } else {
          const sampleDesigns = mockDesignsData.slice(0, 8).map(d => normalizeDesignAssets({
            ...d,
            image: d.img || `/images/thiet-ke/design-${d.id}.jpg`,
            img: d.img || `/images/thiet-ke/design-${d.id}.jpg`
          }, d.id - 1));
          setDesignsData(sampleDesigns);
        }
      } catch (err) {
        console.warn('Backend chưa sẵn sàng, dùng dữ liệu mẫu:', err.message);
        const sampleDesigns = mockDesignsData.slice(0, 8).map(d => normalizeDesignAssets({
          ...d,
          image: d.img || `/images/thiet-ke/design-${d.id}.jpg`,
          img: d.img || `/images/thiet-ke/design-${d.id}.jpg`
        }, d.id - 1));
        setDesignsData(sampleDesigns);
      } finally {
        setLoading(false);
      }
    };
    fetchDesigns();
  }, []);

  let filteredDesigns = [...designsData];
  
  // Search from URL query
  if (q) {
    const searchTerm = removeAccents(q.toLowerCase());
    filteredDesigns = filteredDesigns.filter(d => {
      const searchable = removeAccents(
        `${d.title} ${d.specs} ${d.tags.join(' ')} ${d.category} ${d.styleId}`.toLowerCase()
      );
      return searchable.includes(searchTerm);
    });
  }

  // Search from filter searchQuery
  if (filters?.searchQuery) {
    const searchTerm = removeAccents(filters.searchQuery.toLowerCase());
    filteredDesigns = filteredDesigns.filter(d => {
      const searchable = removeAccents(
        `${d.title} ${d.specs} ${d.tags.join(' ')} ${d.category} ${d.styleId} ${d.price}`.toLowerCase()
      );
      return searchable.includes(searchTerm);
    });
  }

  // Filter by categories
  if (filters && filters.categories.length > 0) {
    filteredDesigns = filteredDesigns.filter(d => filters.categories.includes(d.category));
  }
  
  // Filter by styles
  if (filters && filters.styles.length > 0) {
    filteredDesigns = filteredDesigns.filter(d => filters.styles.includes(d.styleId));
  }

  // Filter by architectId
  if (filters?.architectId) {
    filteredDesigns = filteredDesigns.filter(d => d.architectId === filters.architectId);
  }

  // Filter by floors
  if (filters && filters.floors > 0) {
    if (filters.floors === 5) {
      filteredDesigns = filteredDesigns.filter(d => d.floors >= 5);
    } else {
      filteredDesigns = filteredDesigns.filter(d => d.floors === filters.floors);
    }
  }

  // Filter by priceRange
  if (filters?.priceRange) {
    const pr = filters.priceRange;
    filteredDesigns = filteredDesigns.filter(d => {
      if (pr === 'Dưới 500.000đ') return d.priceVal < 500000;
      if (pr === '500.000đ - 1.000.000đ') return d.priceVal >= 500000 && d.priceVal <= 1000000;
      if (pr === '1.000.000đ - 2.000.000đ') return d.priceVal >= 1000000 && d.priceVal <= 2000000;
      if (pr === 'Trên 2.000.000đ') return d.priceVal > 2000000;
      return true;
    });
  }

  // Sort
  if (sortOption === 'price-asc') {
    filteredDesigns.sort((a, b) => a.priceVal - b.priceVal);
  } else if (sortOption === 'price-desc') {
    filteredDesigns.sort((a, b) => b.priceVal - a.priceVal);
  } else if (sortOption === 'popular') {
    filteredDesigns.sort((a, b) => b.reviews - a.reviews);
  } else if (sortOption === 'rating') {
    filteredDesigns.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
  }

  if (loading) {
    return <div style={{ padding: '40px', textAlign: 'center', color: '#6B7280' }}>Đang tải thư viện thiết kế...</div>;
  }

  const displayDesigns = filteredDesigns.slice(0, visibleCount);
  const hasMore = visibleCount < filteredDesigns.length;

  const handleLoadMore = (e) => {
    e.preventDefault();
    const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150);
    setVisibleCount(prev => prev + 4);
  };

  const handleClearFilters = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    // Reset will be triggered by parent via URL or state
  };

  return (
    <div className="design-list-section">
      <div className="design-list-header">
        <span className="results-count">Hiển thị {filteredDesigns.length.toLocaleString()} kết quả</span>
        <div className="design-sort-options">
          <span>Sắp xếp:</span>
          <div className="sort-dropdown" style={{ position: 'relative' }}>
            <select 
              value={sortOption || 'relevance'} 
              onChange={(e) => setSortOption(e.target.value)}
              style={{ border: 'none', background: 'transparent', fontWeight: 'bold', appearance: 'none', paddingRight: '20px', cursor: 'pointer', outline: 'none' }}
            >
              <option value="relevance">Mới nhất</option>
              <option value="popular">Phổ biến nhất</option>
              <option value="rating">Đánh giá cao</option>
              <option value="price-asc">Giá thấp đến cao</option>
              <option value="price-desc">Giá cao đến thấp</option>
            </select>
            <ChevronDown size={16} color="#111827" style={{ position: 'absolute', right: 0, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
          </div>
          <div className="view-toggles">
            <button className={`view-toggle ${viewMode === 'grid' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); setViewMode('grid'); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
            </button>
            <button className={`view-toggle ${viewMode === 'list' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); setViewMode('list'); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
            </button>
          </div>
        </div>
      </div>

      {displayDesigns.length > 0 ? (
        <div className={`design-cards ${viewMode === 'list' ? 'design-cards-list' : ''}`}>
          {displayDesigns.map((item) => (
          <Link to={`/thiet-ke/${item.id}`} state={{ design: item }} key={item.id} className={`design-card ${viewMode === 'list' ? 'design-card-list-mode' : ''}`} style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="design-card-img" style={{backgroundImage: `url(${item.image || item.img})`}}>
                {item.badge && (
                  <span className={`d-badge d-badge-${item.badge.type}`}>{item.badge.text}</span>
                )}
                <button 
                  className={`btn-favorite ${isFavorite(item.id) ? 'active' : ''}`} 
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    toggleFavorite(item);
                  }}
                  title="Yêu thích"
                >
                  <Heart size={16} fill={isFavorite(item.id) ? '#F59E0B' : 'none'} color={isFavorite(item.id) ? '#F59E0B' : '#4B5563'} />
                </button>
                <button
                  className={`btn-compare ${compareList.includes(item.id) ? 'active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    if (!compareList.includes(item.id)) {
                      addToCompare(item.id);
                    }
                    navigate('/so-sanh-thiet-ke');
                  }}
                  title="So sánh"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>
                  {compareList.includes(item.id) ? 'Đã thêm' : 'So sánh'}
                </button>
              </div>
              <div className="design-card-content">
                <h3>{item.title}</h3>
                <p className="design-specs">{item.specs}</p>
              <div className="design-tags">
                {item.tags.map((tag, idx) => (
                  <span key={idx} className="d-tag">{tag}</span>
                ))}
              </div>
              
              <div className="design-price-row">
                <div className="design-price-col">
                  <div className="design-price">{item.price}</div>
                  {item.originalPrice && <div className="design-price-original">{item.originalPrice}</div>}
                </div>
                <div className="design-rating">
                  <Star size={14} fill="#F59E0B" color="#F59E0B" /> {item.rating} <span>({item.reviews})</span>
                </div>
              </div>
              
              <div className="design-card-icons">
                <div className="d-icon" title="Bản vẽ mặt bằng"><Scan size={18} strokeWidth={2.5} /></div>
                <div className="d-icon" title="Phối cảnh 3D"><Box size={18} strokeWidth={2.5} /></div>
                <div className="d-icon" title="Hồ sơ kiến trúc"><Layers size={18} strokeWidth={2.5} /></div>
                <div className="d-icon" title="Không gian nội thất"><HomeIcon size={18} strokeWidth={2.5} /></div>
              </div>
            </div>
          </Link>
          ))}
        </div>
      ) : (
        <div className="empty-state-modern" style={{ textAlign: 'center', padding: '60px 20px', background: '#fff', borderRadius: '16px', border: '1px solid #E5E7EB', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', marginTop: '20px' }}>
          <div style={{ width: '80px', height: '80px', background: '#FFF7ED', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Search size={32} color="#D97706" />
          </div>
          <h3 style={{ fontSize: '20px', color: '#111827', margin: 0 }}>Không tìm thấy mẫu thiết kế phù hợp</h3>
          <p style={{ color: '#6B7280', fontSize: '15px', maxWidth: '400px', margin: 0 }}>Hiện tại chưa có mẫu thiết kế nào thuộc danh mục này. Vui lòng thử danh mục khác hoặc bỏ bớt bộ lọc.</p>
          <button 
            onClick={handleClearFilters}
            style={{ marginTop: '8px', padding: '10px 24px', background: '#111827', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: '600', fontSize: '14px', cursor: 'pointer' }}
          >
            Xóa bộ lọc
          </button>
        </div>
      )}
      
      {hasMore && (
        <button className="btn-load-more-designs" onClick={handleLoadMore}>Xem thêm thiết kế</button>
      )}
    </div>
  );
};

export default DesignList;
