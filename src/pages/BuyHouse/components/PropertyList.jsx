import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Heart, MapPin, BedDouble, Bath, Square, ChevronDown, Grid, List, Map, Search, Box } from 'lucide-react';
import { useAppContext } from '../../../context/AppContext';
import { properties as mockProperties } from '../../../data/mockProperties';
import { normalizePropertyAssets } from '../../../data/propertyAssets';

const removeAccents = (str) => {
  return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D');
};

const PropertyList = ({ filters, sortOption, setSortOption }) => {
  const navigate = useNavigate();
  const { toggleFavorite, isFavorite } = useAppContext();
  const [visibleCount, setVisibleCount] = useState(4);
  const [viewMode, setViewMode] = useState('list');
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/v1/properties?limit=20');
        if (res.ok) {
          const data = await res.json();
          if (data.data && data.data.length > 0) {
            const formatted = data.data.map((p, index) => {
              const rawImg = Array.isArray(p.Image) ? p.Image[0] : p.Image;
              const houseNumMatch = rawImg?.match(/nha-(\d+)/) || (p.images && p.images[0]?.match(/nha-(\d+)/));
              const houseNum = houseNumMatch ? parseInt(houseNumMatch[1], 10) : ((((parseInt(p.PropertyId) || 1) - 1) % 4) + 1);
              const cardImage = rawImg || (p.images && p.images.length > 0 ? p.images[0] : `/images/muanha/nha-${houseNum}.jpg`);
              const previews = (p.images && p.images.length > 0)
                ? p.images
                : Array.from({ length: 10 }, (_, i) => `/images/muanha/preview/nha-${houseNum}.${i + 1}.png`);
              return normalizePropertyAssets({
                id: p.PropertyId.toString(),
                type: 'house',
                title: p.Title,
                location: p.Address ? `${p.Address}, ${p.City || 'TP. Hồ Chí Minh'}` : (p.City || 'TP. Hồ Chí Minh'),
                category: p.PropertyType || (p.Title && p.Title.toLowerCase().includes('biệt thự') ? 'Biệt thự' : 'Nhà phố'),
                beds: p.Bedrooms !== undefined && p.Bedrooms !== null ? p.Bedrooms : (houseNum === 1 ? 4 : (houseNum === 2 ? 3 : 4)),
                baths: p.Bathrooms !== undefined && p.Bathrooms !== null ? p.Bathrooms : (houseNum === 1 ? 3 : (houseNum === 2 ? 2 : 3)),
                area: p.Area || (houseNum === 1 ? 250 : (houseNum === 2 ? 120 : 180)),
                size: `${Math.sqrt(p.Area || 100).toFixed(1)}x${Math.sqrt(p.Area || 100).toFixed(1)}m`,
                price: new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(p.Price),
                priceVal: parseFloat(p.Price),
                oldPrice: null,
                discount: null,
                image: cardImage,
                img: cardImage,
                has360: !!p.Has360 || !!p.VirtualTourUrl,
                virtualTourUrl: p.VirtualTourUrl || null,
                previews: previews,
                images: previews.includes(cardImage) ? previews : [cardImage, ...previews],
                desc: p.Description || '',
                author: {
                  name: p.AuthorName || 'Đại lý HomeMatch',
                  avatar: '/avatars/anime_1.jpg',
                  verified: true,
                }
              }, index);
            });
            setProperties(formatted);
          } else {
            setProperties(mockProperties.map((p, index) => normalizePropertyAssets(p, index)));
          }
        } else {
          setProperties(mockProperties.map((p, index) => normalizePropertyAssets(p, index)));
        }
      } catch (error) {
        console.warn('Backend chưa sẵn sàng, dùng dữ liệu mẫu:', error.message);
        setProperties(mockProperties.map((p, index) => normalizePropertyAssets(p, index)));
      } finally {
        setLoading(false);
      }
    };
    fetchProperties();
  }, []);
  
  let filteredProperties = properties;

  if (filters?.searchQuery) {
    const q = removeAccents(filters.searchQuery.toLowerCase());
    filteredProperties = filteredProperties.filter(p => 
      removeAccents(p.title.toLowerCase()).includes(q) || 
      removeAccents(p.location.toLowerCase()).includes(q) ||
      removeAccents(p.desc.toLowerCase()).includes(q)
    );
  }

  // Location filter
  if (filters?.location) {
    const locMap = {
      'HCM': 'Hồ Chí Minh',
      'HN': 'Hà Nội',
      'DN': 'Đà Nẵng',
      'CT': 'Cần Thơ',
      'HP': 'Hải Phòng'
    };
    const targetLoc = locMap[filters.location] || filters.location;
    filteredProperties = filteredProperties.filter(p => 
      removeAccents(p.location.toLowerCase()).includes(removeAccents(targetLoc.toLowerCase()))
    );
  }

  const matchHouseCategory = (category, filterVal) => {
    if (!category || !filterVal) return false;
    const c = removeAccents(category.toLowerCase().trim());
    const f = removeAccents(filterVal.toLowerCase().trim());
    if (c === f) return true;
    if ((f === 'nha-pho' || f === 'nha pho' || f === 'house') && (c.includes('nha pho') || c.includes('house'))) return true;
    if ((f === 'biet-thu' || f === 'biet thu' || f === 'villa') && (c.includes('biet thu') || c.includes('villa'))) return true;
    if ((f === 'chung-cu' || f === 'chung cu' || f === 'can ho' || f === 'apartment') && (c.includes('chung cu') || c.includes('can ho') || c.includes('apartment'))) return true;
    if ((f === 'shophouse' || f === 'nha pho thuong mai') && c.includes('shophouse')) return true;
    return c.includes(f) || f.includes(c);
  };

  if (filters && filters.categories?.length > 0) {
    filteredProperties = filteredProperties.filter(p => 
      filters.categories.some(cat => matchHouseCategory(p.category, cat))
    );
  }
  
  if (filters && filters.bedrooms > 0) {
    filteredProperties = filteredProperties.filter(p => p.beds >= filters.bedrooms);
  }

  if (filters && filters.priceRange) {
    if (filters.priceRange === 'Dưới 2 tỷ') filteredProperties = filteredProperties.filter(p => p.priceVal < 2000000000);
    else if (filters.priceRange === '2 - 3 tỷ') filteredProperties = filteredProperties.filter(p => p.priceVal >= 2000000000 && p.priceVal <= 3000000000);
    else if (filters.priceRange === '3 - 10 tỷ') filteredProperties = filteredProperties.filter(p => p.priceVal >= 3000000000 && p.priceVal <= 10000000000);
    else if (filters.priceRange === 'Trên 10 tỷ') filteredProperties = filteredProperties.filter(p => p.priceVal > 10000000000);
  }

  if (filters && filters.areaRange) {
    if (filters.areaRange === 'Dưới 50 m²') filteredProperties = filteredProperties.filter(p => p.area < 50);
    else if (filters.areaRange === '50 - 100 m²') filteredProperties = filteredProperties.filter(p => p.area >= 50 && p.area <= 100);
    else if (filters.areaRange === '100 - 200 m²') filteredProperties = filteredProperties.filter(p => p.area >= 100 && p.area <= 200);
    else if (filters.areaRange === 'Trên 200 m²') filteredProperties = filteredProperties.filter(p => p.area > 200);
  }

  if (sortOption === 'price-asc') {
    filteredProperties.sort((a, b) => a.priceVal - b.priceVal);
  } else if (sortOption === 'price-desc') {
    filteredProperties.sort((a, b) => b.priceVal - a.priceVal);
  }

  if (loading) {
    return <div style={{ padding: '40px', textAlign: 'center', color: '#6B7280' }}>Đang tải danh sách bất động sản...</div>;
  }

  return (
    <div className="property-list-section">
      <div className="property-list-header">
        <span className="results-count">Hiển thị {filteredProperties.length.toLocaleString()} kết quả</span>
        <div className="property-list-actions">
          <div className="sort-dropdown" style={{ position: 'relative' }}>
            <span>Sắp xếp:</span>
            <select 
              value={sortOption || 'relevance'} 
              onChange={(e) => setSortOption(e.target.value)}
              style={{ border: 'none', background: 'transparent', fontWeight: 'bold', appearance: 'none', paddingRight: '20px', cursor: 'pointer' }}
            >
              <option value="relevance">Phù hợp nhất</option>
              <option value="price-asc">Giá thấp đến cao</option>
              <option value="price-desc">Giá cao đến thấp</option>
            </select>
            <ChevronDown size={16} color="#6B7280" style={{ position: 'absolute', right: 0, pointerEvents: 'none' }} />
          </div>
          <div className="view-toggles">
            <button className={`view-toggle ${viewMode === 'grid' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); setViewMode('grid'); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}><Grid size={18} /></button>
            <button className={`view-toggle ${viewMode === 'list' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); setViewMode('list'); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}><List size={18} /></button>
            <Link to="/ban-do?type=house" className="view-toggle" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6B7280', textDecoration: 'none' }} title="Xem trên bản đồ">
              <Map size={18} />
            </Link>
          </div>
        </div>
      </div>

      {filteredProperties.length > 0 ? (
        <div className={`property-cards ${viewMode === 'grid' ? 'grid-view' : 'list-view'}`}>
          {filteredProperties.slice(0, visibleCount).map(item => (
          <Link to={`/chi-tiet-nha/${item.id}`} state={{ property: item }} className="property-list-card" key={item.id} style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="property-card-img" style={{ backgroundImage: `url(${item.image})` }}>
                {item.isHot && <span className="property-badge hot">NỔI BẬT</span>}
                <button 
                  className="btn-favorite" 
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    toggleFavorite(item);
                  }}
                  style={{ color: isFavorite(item.id) ? '#ef4444' : '#9CA3AF' }}
                >
                  <Heart size={16} fill={isFavorite(item.id) ? '#ef4444' : 'none'} />
                </button>
                {item.virtualTour?.enabled && (
                  <button
                    className="property-badge-360"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      navigate(`/chi-tiet-nha/${item.id}?view=360`, { state: { property: item } });
                    }}
                    title="Khám phá không gian thực tế ảo 360°"
                  >
                    <Box size={13} /> 360° Tour
                  </button>
                )}
                <div className="img-count">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" /></svg>
                  {item.previews?.length || 10}
                </div>
              </div>
              <div className="property-card-content">
                <h3 className="property-title">{item.title}</h3>
                <div className="property-location">
                  <MapPin size={14} /> {item.location}
                </div>
                <div className="property-price">{item.price}</div>

                <div className="property-meta">
                  <div className="meta-item"><BedDouble size={14} /> {item.beds} PN</div>
                  <div className="meta-item"><Bath size={14} /> {item.baths} WC</div>
                  <div className="meta-item"><Square size={14} /> {item.area} m²</div>
                </div>

                <div className="property-tags">
                  <span className="ptag">{item.category}</span>
                </div>

                <p className="property-desc">{item.desc}</p>

                <div className="property-footer">
                  <span className="post-time">Mới đăng</span>
                  <span className="post-author">{item.author?.name || 'Đại lý HomeMatch'}</span>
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
          <h3 style={{ fontSize: '20px', color: '#111827', margin: 0 }}>Không tìm thấy bất động sản phù hợp</h3>
          <p style={{ color: '#6B7280', fontSize: '15px', maxWidth: '400px', margin: 0 }}>Hiện tại chưa có bất động sản nào thuộc danh mục này. Vui lòng thử danh mục khác hoặc bỏ bớt bộ lọc.</p>
        </div>
      )}
      
      {filteredProperties.length > visibleCount && (
        <button className="btn-load-more" onClick={(e) => { 
          e.preventDefault(); 
          const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150);
          setVisibleCount(prev => prev + 4);
        }}>
          Xem thêm bất động sản <ChevronDown size={16} />
        </button>
      )}
    </div>
  );
};

export default PropertyList;
