import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, MapPin, Square, Maximize, Compass, ChevronDown, Grid, List, ArrowRight, Map, Search } from 'lucide-react';
import { useAppContext } from '../../../context/AppContext';

const removeAccents = (str) => {
  return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D');
};

const PropertyList = ({ filters, sortOption, setSortOption }) => {
  const { toggleFavorite, isFavorite } = useAppContext();
  const [visibleCount, setVisibleCount] = useState(4);
  const [viewMode, setViewMode] = useState('list');
  const [properties, setProperties] = useState([]);

const MOCK_LANDS = [
  {
    id: 'dat-001', title: 'Đất thổ cư mặt tiền đường 12m', location: 'Bình Chánh, TP. Hồ Chí Minh',
    priceVal: 1850000000, price: '1.850.000.000đ', area: 200, dimensions: '10x20m', direction: 'Đông Nam',
    img: '/images/muadat/land-1.jpg', tags: ['Thổ cư', 'Mặt tiền'], category: 'Đất thổ cư', isHot: true, time: '2 giờ trước'
  },
  {
    id: 'dat-002', title: 'Đất nền khu dân cư Phúc An City', location: 'Nhơn Trạch, Đồng Nai',
    priceVal: 4800000000, price: '4.800.000.000đ', area: 1000, dimensions: '25x40m', direction: 'Tây Bắc',
    img: '/images/muadat/land-2.jpg', tags: ['Khu dân cư', 'Sổ đỏ'], category: 'Đất nền', isHot: true, time: '5 giờ trước'
  },
  {
    id: 'dat-003', title: 'Đất vườn view sông Sài Gòn', location: 'Củ Chi, TP. Hồ Chí Minh',
    priceVal: 3200000000, price: '3.200.000.000đ', area: 500, dimensions: '20x25m', direction: 'Nam',
    img: '/images/muadat/land-3.jpg', tags: ['View sông', 'Đất vườn'], category: 'Đất vườn', isHot: false, time: '1 ngày trước'
  },
  {
    id: 'dat-004', title: 'Đất nền góc 2 mặt tiền khu đô thị', location: 'Long Thành, Đồng Nai',
    priceVal: 6500000000, price: '6.500.000.000đ', area: 300, dimensions: '15x20m', direction: 'Đông',
    img: '/images/muadat/land-4.jpg', tags: ['2 mặt tiền', 'Khu đô thị'], category: 'Đất nền', isHot: true, time: '2 ngày trước'
  },
  {
    id: 'dat-005', title: 'Đất thổ cư gần sân bay Long Thành', location: 'Long Thành, Đồng Nai',
    priceVal: 2100000000, price: '2.100.000.000đ', area: 150, dimensions: '7.5x20m', direction: 'Tây Nam',
    img: '/images/muadat/land-5.jpg', tags: ['Gần sân bay', 'Thổ cư'], category: 'Đất thổ cư', isHot: false, time: '3 ngày trước'
  },
  {
    id: 'dat-006', title: 'Đất nền biệt thự ven hồ sinh thái', location: 'Thủ Đức, TP. Hồ Chí Minh',
    priceVal: 8900000000, price: '8.900.000.000đ', area: 400, dimensions: '20x20m', direction: 'Đông Nam',
    img: '/images/muadat/land_plot_1.png', tags: ['Ven hồ', 'Biệt thự'], category: 'Đất nền', isHot: true, time: '4 ngày trước'
  },
  {
    id: 'dat-007', title: 'Đất nông nghiệp chuyển đổi được', location: 'Bến Lức, Long An',
    priceVal: 950000000, price: '950.000.000đ', area: 800, dimensions: '20x40m', direction: 'Bắc',
    img: '/images/muadat/land_plot_2.png', tags: ['Giá tốt', 'Nông nghiệp'], category: 'Đất nông nghiệp', isHot: false, time: '5 ngày trước'
  },
  {
    id: 'dat-008', title: 'Đất thổ cư hẻm xe hơi trung tâm', location: 'Quận 9, TP. Hồ Chí Minh',
    priceVal: 3500000000, price: '3.500.000.000đ', area: 120, dimensions: '6x20m', direction: 'Tây',
    img: '/images/muadat/land_plot_3.png', tags: ['Hẻm xe hơi', 'Trung tâm'], category: 'Đất thổ cư', isHot: true, time: '1 tuần trước'
  }
];

  React.useEffect(() => {
    const fetchLands = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/v1/lands');
        if (res.ok) {
          const data = await res.json();
          if (data.data && data.data.length > 0) {
            const landImages = ['/images/muadat/land-1.jpg', '/images/muadat/land-2.jpg', '/images/muadat/land-3.jpg', '/images/muadat/land-4.jpg', '/images/muadat/land-5.jpg'];
            const backendLands = data.data.map((l, idx) => ({
              id: l.LandId,
              title: l.Title,
              location: l.Address ? `${l.Address}, ${l.City || ''}` : (l.City || 'TP. Hồ Chí Minh'),
              priceVal: parseFloat(l.Price),
              price: new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(l.Price),
              area: l.Area,
              img: (Array.isArray(l.Image) ? l.Image[0] : l.Image) || landImages[idx % landImages.length],
              tags: [l.ZoningType || 'Đất thổ cư', l.ApprovalStatus === 'Active' ? 'Đang bán' : (l.ApprovalStatus || 'Đang bán')],
              category: l.ZoningType || 'Đất thổ cư',
              isHot: idx < 3,
              dimensions: (l.Frontage && l.Depth ? `${l.Frontage}x${l.Depth}m` : (l.Frontage ? `MT ${l.Frontage}m` : '20x10m')),
              direction: l.Direction || 'Đông Nam',
              time: 'Vừa xong'
            }));
            setProperties(backendLands);
          } else {
            setProperties(MOCK_LANDS);
          }
        } else {
          setProperties(MOCK_LANDS);
        }
      } catch (e) {
        console.warn('Backend chưa sẵn sàng, dùng dữ liệu mẫu đất');
        setProperties(MOCK_LANDS);
      }
    };
    fetchLands();
  }, []);

  let filteredProperties = properties;
  
  const q = filters?.searchQuery;
  if (q) {
    const query = removeAccents(q.toLowerCase());
    filteredProperties = filteredProperties.filter(p => 
      removeAccents(p.title.toLowerCase()).includes(query) || 
      removeAccents(p.location.toLowerCase()).includes(query) || 
      p.tags.some(t => removeAccents(t.toLowerCase()).includes(query))
    );
  }

  const matchLandCategory = (itemCategory, filterVal) => {
    if (!itemCategory || !filterVal) return false;
    const c = removeAccents(itemCategory.toLowerCase().trim());
    const f = removeAccents(filterVal.toLowerCase().trim());
    if (c === f) return true;
    if ((f === 'dat-tho-cu' || f === 'dat tho cu' || f === 'tho cu') && (c.includes('tho cu') || c.includes('o tai do thi') || c.includes('ont') || c.includes('odt'))) return true;
    if ((f === 'dat-du-an' || f === 'dat du an') && c.includes('du an')) return true;
    if ((f === 'dat-nong-nghiep' || f === 'dat nong nghiep') && (c.includes('nong nghiep') || c.includes('trong cay'))) return true;
    if ((f === 'dat-biet-thu' || f === 'dat biet thu') && c.includes('biet thu')) return true;
    return c.includes(f) || f.includes(c);
  };

  if (filters && filters.categories?.length > 0) {
    filteredProperties = filteredProperties.filter(p => 
      filters.categories.some(cat => matchLandCategory(p.category, cat) || (p.tags && p.tags.some(t => matchLandCategory(t, cat))))
    );
  }
  
  if (filters && filters.priceRange) {
    if (filters.priceRange === 'Dưới 1 tỷ') filteredProperties = filteredProperties.filter(p => p.priceVal < 1000000000);
    else if (filters.priceRange === '1 - 2 tỷ') filteredProperties = filteredProperties.filter(p => p.priceVal >= 1000000000 && p.priceVal <= 2000000000);
    else if (filters.priceRange === '2 - 5 tỷ') filteredProperties = filteredProperties.filter(p => p.priceVal >= 2000000000 && p.priceVal <= 5000000000);
    else if (filters.priceRange === '5 - 10 tỷ') filteredProperties = filteredProperties.filter(p => p.priceVal >= 5000000000 && p.priceVal <= 10000000000);
    else if (filters.priceRange === '10 - 20 tỷ') filteredProperties = filteredProperties.filter(p => p.priceVal >= 10000000000 && p.priceVal <= 20000000000);
    else if (filters.priceRange === 'Trên 20 tỷ') filteredProperties = filteredProperties.filter(p => p.priceVal > 20000000000);
  }

  if (filters && filters.areaRange) {
    if (filters.areaRange === 'Dưới 50 m²') filteredProperties = filteredProperties.filter(p => p.area < 50);
    else if (filters.areaRange === '50 - 100 m²') filteredProperties = filteredProperties.filter(p => p.area >= 50 && p.area <= 100);
    else if (filters.areaRange === '100 - 200 m²') filteredProperties = filteredProperties.filter(p => p.area >= 100 && p.area <= 200);
    else if (filters.areaRange === '200 - 500 m²') filteredProperties = filteredProperties.filter(p => p.area >= 200 && p.area <= 500);
    else if (filters.areaRange === '500 - 1000 m²') filteredProperties = filteredProperties.filter(p => p.area >= 500 && p.area <= 1000);
    else if (filters.areaRange === 'Trên 1000 m²') filteredProperties = filteredProperties.filter(p => p.area > 1000);
  }

  if (filters && filters.amenities?.length > 0) {
    filteredProperties = filteredProperties.filter(p => 
      filters.amenities.every(amenity => p.amenities?.includes(amenity))
    );
  }

  if (sortOption === 'price-asc') {
    filteredProperties.sort((a, b) => a.priceVal - b.priceVal);
  } else if (sortOption === 'price-desc') {
    filteredProperties.sort((a, b) => b.priceVal - a.priceVal);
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
              style={{ border: 'none', background: 'transparent', fontWeight: 'bold', appearance: 'none', paddingRight: '20px', cursor: 'pointer', outline: 'none' }}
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
            <Link to="/ban-do?type=land" className="view-toggle" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6B7280', textDecoration: 'none' }} title="Xem trên bản đồ">
              <Map size={18} />
            </Link>
          </div>
        </div>
      </div>

      {filteredProperties.length > 0 ? (
        <div className={`property-cards ${viewMode === 'grid' ? 'grid-view' : 'list-view'}`}>
          {filteredProperties.slice(0, visibleCount).map(item => (
          <Link to={`/chi-tiet-dat/${item.id}`} className="property-list-card" key={item.id} style={{ textDecoration: 'none', color: 'inherit' }}>
            <div className="property-card-img" style={{backgroundImage: `url(${item.img})`}}>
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
            </div>
            <div className="property-card-content">
              <h3 className="property-title">{item.title}</h3>
              <div className="property-location">
                <MapPin size={14} /> {item.location}
              </div>
              <div className="property-price">{item.price}</div>
              
              <div className="property-meta">
                <div className="meta-item"><Square size={14} /> {item.area} m²</div>
                <div className="meta-item"><Maximize size={14} /> {item.dimensions}</div>
                <div className="meta-item"><Compass size={14} /> {item.direction}</div>
              </div>
              
              <div className="property-tags">
                {item.tags.map(tag => (
                  <span className="ptag" key={tag}>{tag}</span>
                ))}
              </div>
              
              <div className="property-footer">
                <span className="post-time">{item.time}</span>
                <span className="btn-view-details" style={{
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '6px', 
                  background: '#fff',
                  border: '1px solid #064E3B',
                  padding: '6px 16px',
                  borderRadius: '20px',
                  fontSize: '13px',
                  fontWeight: '600',
                  color: '#064E3B',
                  cursor: 'pointer'
                }}>Xem chi tiết <ArrowRight size={14} /></span>
              </div>
            </div>
          </Link>
        ))}
      </div>
      ) : (
        <div className="empty-state-modern" style={{ textAlign: 'center', padding: '60px 20px', background: '#fff', borderRadius: '16px', border: '1px solid #E5E7EB', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', marginTop: '20px' }}>
          <div style={{ width: '80px', height: '80px', background: '#FFF7ED', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Search size={32} color="#064E3B" />
          </div>
          <h3 style={{ fontSize: '20px', color: '#111827', margin: 0 }}>Không tìm thấy mảnh đất phù hợp</h3>
          <p style={{ color: '#6B7280', fontSize: '15px', maxWidth: '400px', margin: 0 }}>Hiện tại chưa có mảnh đất nào thuộc danh mục này. Vui lòng thử danh mục khác hoặc bỏ bớt bộ lọc.</p>
        </div>
      )}

      {filteredProperties.length > visibleCount && (
        <button className="btn-load-more" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); setVisibleCount(prev => prev + 4); }}>
          Xem thêm bất động sản <ChevronDown size={16} />
        </button>
      )}
    </div>
  );
};

export default PropertyList;
