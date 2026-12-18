import React, { useState, useEffect } from 'react';
import { Filter, Home, MapPin, PenTool, User, FileText, ChevronDown, Send, Heart, Star, Scale, ChevronRight, ChevronLeft } from 'lucide-react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { mockDesigns } from '../../../data/mockDesigns';
import './SearchContent.css';

const SearchContent = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const q = searchParams.get('q') || '';
  
  const [activeTab, setActiveTab] = useState('all');
  const [favorites, setFavorites] = useState({});
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [aiInput, setAiInput] = useState('');

  useEffect(() => {
    const fetchSearchResults = async () => {
      setLoading(true);
      try {
        const queryStr = q ? `?search=${encodeURIComponent(q)}` : '';
        const [propRes, designRes] = await Promise.allSettled([
          fetch(`http://localhost:5000/api/v1/properties${queryStr}`),
          fetch(`http://localhost:5000/api/v1/designs`)
        ]);

        let allData = [];
        
        const houseImages = [
          '/images/trang-chu/modern_townhouse_1.jpg',
          '/images/muanha/nha-2.jpg',
          '/images/muanha/nha-3.jpg',
          '/images/muanha/nha-4.jpg'
        ];

        if (propRes.status === 'fulfilled' && propRes.value.ok) {
          const pData = await propRes.value.json();
          const props = pData.data.map((p, idx) => ({
            id: `prop_${p.PropertyId}`,
            type: p.PropertyType === 'Villa' ? 'Biệt thự' : 'Nhà phố',
            tag: p.PropertyType === 'Villa' ? 'Biệt thự' : 'Nhà phố',
            image: p.PropertyType === 'Villa' ? '/images/trang-chu/luxury_villa_1.jpg' : houseImages[idx % houseImages.length],
            title: p.Title,
            location: p.City || 'TP. Hồ Chí Minh',
            specs: [`${p.Bedrooms || 3} PN`, `${p.Bathrooms || 2} WC`, `${p.Area || 100} m²`],
            price: new Intl.NumberFormat('vi-VN').format(p.Price) + ' VNĐ',
            priceVal: p.Price,
            rating: 4.8,
            reviews: Math.floor(Math.random() * 50) + 10,
            link: `/chi-tiet-nha/${p.PropertyId}`
          }));
          allData = [...allData, ...props];
        }

        let hasDbDesigns = false;
        if (designRes.status === 'fulfilled' && designRes.value.ok) {
          const dData = await designRes.value.json();
          if (dData.data && dData.data.length > 0) {
            hasDbDesigns = true;
            const designs = dData.data.map(d => ({
              id: `design_${d.DesignId || d.id}`,
              type: 'Thiết kế',
              tag: 'Thiết kế',
              image: '/images/thiet-ke/design-1.jpg',
              title: d.Title || d.title,
              location: 'Áp dụng toàn quốc',
              specs: ['Bản vẽ 3D', 'Kiến trúc', 'Nội thất'],
              price: new Intl.NumberFormat('vi-VN').format(d.EstimatedCost || d.estimatedCost) + ' VNĐ',
              priceVal: d.EstimatedCost || d.estimatedCost,
              rating: 4.9,
              reviews: Math.floor(Math.random() * 100) + 20,
              link: `/thiet-ke/${d.DesignId || d.id}`
            }));
            allData = [...allData, ...designs];
          }
        }

        // Fallback: dùng dữ liệu mẫu nếu backend trống
        if (!hasDbDesigns) {
          const fallbackDesigns = mockDesigns.map(d => ({
            id: `design_${d.id}`,
            type: 'Thiết kế',
            tag: 'Thiết kế',
            image: d.img || '/images/thiet-ke/design-1.jpg',
            title: d.title,
            location: 'Áp dụng toàn quốc',
            specs: [d.specs || 'Bản vẽ 3D'],
            price: d.price,
            priceVal: d.priceVal,
            rating: d.rating || 4.9,
            reviews: d.reviews || 120,
            link: `/chi-tiet-thiet-ke/${d.id}`
          }));
          allData = [...allData, ...fallbackDesigns];
        }

        // Apply basic client-side filtering for 'q' on designs and others since backend might not support it yet
        if (q) {
          const term = q.toLowerCase();
          allData = allData.filter(item => 
            item.title.toLowerCase().includes(term) || 
            item.type.toLowerCase().includes(term)
          );
        }

        setResults(allData);
      } catch (error) {
        console.error('Search fetch error:', error);
        // Fallback hoàn toàn sang mock data
        const fallbackDesigns = mockDesigns.map(d => ({
          id: `design_${d.id}`,
          type: 'Thiết kế',
          tag: 'Thiết kế',
          image: d.img || '/images/thiet-ke/design-1.jpg',
          title: d.title,
          location: 'Áp dụng toàn quốc',
          specs: [d.specs || 'Bản vẽ 3D'],
          price: d.price,
          priceVal: d.priceVal,
          rating: d.rating || 4.9,
          reviews: d.reviews || 120,
          link: `/chi-tiet-thiet-ke/${d.id}`
        }));
        setResults(fallbackDesigns);
      } finally {
        setLoading(false);
      }
    };

    fetchSearchResults();
  }, [q]);

  const toggleFav = (id) => setFavorites(prev => ({ ...prev, [id]: !prev[id] }));

  const handleAiSearch = () => {
    if (aiInput.trim()) {
      navigate(`/ai-home-advisor?q=${encodeURIComponent(aiInput)}`);
    } else {
      navigate('/ai-home-advisor');
    }
  };

  const filteredResults = results.filter(item => {
    if (activeTab === 'all') return true;
    if (activeTab === 'house') return item.type === 'Nhà phố' || item.type === 'Biệt thự';
    if (activeTab === 'design') return item.type === 'Thiết kế';
    if (activeTab === 'land') return item.type === 'Đất nền';
    return false;
  });

  const houseCount = results.filter(i => i.type === 'Nhà phố' || i.type === 'Biệt thự').length;
  const designCount = results.filter(i => i.type === 'Thiết kế').length;
  const landCount = results.filter(i => i.type === 'Đất nền').length;


  return (
    <div className="search-content">
      {/* Tabs */}
      <div className="search-tabs-container">
        <div className="search-tabs">
          <button className={`search-tab ${activeTab === 'all' ? 'active' : ''}`} onClick={() => setActiveTab('all')}>
            <Filter size={16} /> Tất cả ({results.length})
          </button>
          <button className={`search-tab ${activeTab === 'house' ? 'active' : ''}`} onClick={() => setActiveTab('house')}>
            <Home size={16} /> Nhà ({houseCount})
          </button>
          <button className={`search-tab ${activeTab === 'land' ? 'active' : ''}`} onClick={() => setActiveTab('land')}>
            <MapPin size={16} /> Đất ({landCount})
          </button>
          <button className={`search-tab ${activeTab === 'design' ? 'active' : ''}`} onClick={() => setActiveTab('design')}>
            <PenTool size={16} /> Thiết kế ({designCount})
          </button>
          <button className={`search-tab ${activeTab === 'arch' ? 'active' : ''}`} onClick={() => setActiveTab('arch')}>
            <User size={16} /> Kiến trúc sư (0)
          </button>
          <button className={`search-tab ${activeTab === 'news' ? 'active' : ''}`} onClick={() => setActiveTab('news')}>
            <FileText size={16} /> Bài viết (0)
          </button>
        </div>
        <div className="search-sort">
          <span>Sắp xếp: <strong>Mức độ phù hợp</strong></span>
          <ChevronDown size={14} />
        </div>
      </div>

      {/* AI Search */}
      <div className="search-ai-box">
        <div className="ai-box-left">
          <div className="ai-header">
            <img src="/images/support-robot.png" alt="AI" className="ai-robot" />
            <div className="ai-title-wrap">
              <h3 className="search-ai-title">HomeMatch AI Search</h3>
              <p className="search-ai-desc">Bạn có thể mô tả nhu cầu của mình, ví dụ: "Tôi có khoảng 3 tỷ, muốn nhà hiện đại gần trung tâm, 3 phòng ngủ và có gara."</p>
            </div>
          </div>
          <div className="ai-input-wrap">
            <div className="ai-sparkle">✨</div>
            <input 
              type="text" 
              placeholder="Nhập yêu cầu của bạn..." 
              className="ai-input" 
              value={aiInput}
              onChange={(e) => setAiInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAiSearch()}
            />
            <button className="ai-send-btn" onClick={handleAiSearch}><Send size={14} /></button>
          </div>
        </div>
        <div className="ai-box-right">
          <h4 className="ai-suggest-title">Gợi ý kết quả cho bạn</h4>
          <div className="ai-suggest-list">
            <div className="ai-suggest-item" onClick={() => setActiveTab('house')} style={{cursor: 'pointer'}}>
              <div className="suggest-icon bg-blue-light"><Home size={14} className="text-blue" /></div>
              <div className="suggest-info">
                <span className="suggest-name">Nhà phù hợp</span>
                <span className="suggest-count">{houseCount} căn nhà</span>
              </div>
            </div>
            <div className="ai-suggest-item" onClick={() => setActiveTab('design')} style={{cursor: 'pointer'}}>
              <div className="suggest-icon bg-purple-light"><PenTool size={14} className="text-purple" /></div>
              <div className="suggest-info">
                <span className="suggest-name">Thiết kế phù hợp</span>
                <span className="suggest-count">{designCount} mẫu thiết kế</span>
              </div>
            </div>
            <div className="ai-suggest-item" onClick={() => setActiveTab('land')} style={{cursor: 'pointer'}}>
              <div className="suggest-icon bg-green-light"><MapPin size={14} className="text-green" /></div>
              <div className="suggest-info">
                <span className="suggest-name">Khu vực đất phù hợp</span>
                <span className="suggest-count">{landCount} lô đất</span>
              </div>
            </div>
            <div className="ai-suggest-item" onClick={() => setActiveTab('arch')} style={{cursor: 'pointer'}}>
              <div className="suggest-icon bg-orange-light"><User size={14} className="text-orange" /></div>
              <div className="suggest-info">
                <span className="suggest-name">Kiến trúc sư phù hợp</span>
                <span className="suggest-count">0 kiến trúc sư</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Search Results */}
      <h2 className="results-title">Danh sách kết quả</h2>
      
      <div className="results-grid">
        {loading ? (
          <div style={{ gridColumn: '1 / -1', padding: '40px', textAlign: 'center', color: '#6B7280' }}>
            Đang tìm kiếm kết quả từ hệ thống...
          </div>
        ) : filteredResults.length > 0 ? (
          filteredResults.map(item => (
            <div key={item.id} className="result-card">
              <div className="card-image-wrap">
                <img src={item.image} alt="House" className="card-image" />
                <div className="card-tag">{item.tag}</div>
                <button 
                  className={`card-heart ${favorites[item.id] ? 'active' : ''}`} 
                  onClick={() => toggleFav(item.id)}
                  style={{ color: favorites[item.id] ? '#ef4444' : '' }}
                >
                  <Heart size={16} fill={favorites[item.id] ? '#ef4444' : 'none'} />
                </button>
              </div>
              <div className="card-content">
                <h3 className="card-title">{item.title}</h3>
                <p className="card-location"><MapPin size={14} /> {item.location}</p>
                <div className="card-specs">
                  {item.specs.map((s, idx) => (
                    <span key={idx}>{idx === 0 ? '🏠' : idx === 1 ? '🛁' : '📐'} {s}</span>
                  ))}
                </div>
                <div className="card-price-row">
                  <span className="price-main">{item.price}</span>
                </div>
                <div className="card-rating">
                  <Star size={14} fill="#F59E0B" color="#F59E0B" />
                  <span><strong>{item.rating}</strong> ({item.reviews} đánh giá)</span>
                </div>
              </div>
              <div className="card-actions">
                <button className="btn-details" onClick={() => navigate(item.link)}>Xem chi tiết</button>
                <button className="btn-compare" onClick={() => navigate('/so-sanh')}><Scale size={14} /> So sánh</button>
              </div>
            </div>
          ))
        ) : (
          <div style={{ gridColumn: '1 / -1', padding: '40px', textAlign: 'center', color: '#6B7280' }}>
            Không tìm thấy kết quả nào phù hợp với yêu cầu của bạn.
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchContent;
