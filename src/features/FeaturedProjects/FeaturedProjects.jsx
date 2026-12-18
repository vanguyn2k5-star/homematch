import React, { useState, useEffect, useRef } from 'react';
import './FeaturedProjects.css';
import { ArrowRight, MapPin, Heart, ChevronLeft, ChevronRight, Home, Map, BedDouble, Bath, Square, Maximize } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';

const formatVND = (price) => {
  if (!price || isNaN(price)) return 'Liên hệ báo giá';
  const num = parseFloat(price);
  if (num >= 1000000000) {
    return `${(num / 1000000000).toLocaleString('vi-VN', { maximumFractionDigits: 2 })} tỷ`;
  }
  if (num >= 1000000) {
    return `${(num / 1000000).toLocaleString('vi-VN', { maximumFractionDigits: 0 })} triệu`;
  }
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(num);
};

const FeaturedProjects = () => {
  const { toggleFavorite, isFavorite } = useAppContext();
  const scrollRef = useRef(null);
  const [activeTab, setActiveTab] = useState('house'); // 'house' | 'land'
  const [properties, setProperties] = useState([]);
  const [lands, setLands] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const fetchData = async () => {
      try {
        const [propRes, landRes] = await Promise.all([
          fetch('http://localhost:5000/api/v1/properties?limit=8'),
          fetch('http://localhost:5000/api/v1/lands?limit=8')
        ]);
        if (propRes.ok) {
          const propData = await propRes.json();
          if (isMounted && propData.data) {
            setProperties(propData.data);
          }
        }
        if (landRes.ok) {
          const landData = await landRes.json();
          if (isMounted && landData.data) {
            setLands(landData.data);
          }
        }
      } catch (err) {
        console.warn('Lỗi lấy dữ liệu trang chủ:', err.message);
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    fetchData();
    return () => { isMounted = false; };
  }, []);

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir * 320, behavior: 'smooth' });
    }
  };

  const currentItems = activeTab === 'house' ? properties : lands;

  return (
    <section className="projects-section">
      <div className="container">
        <div className="section-header featured-section-header">
          <div>
            <span className="featured-section-tag">
              Bất động sản tuyển chọn
            </span>
            <h2 className="section-title">Khám phá Bất động sản nổi bật</h2>
            <p className="section-subtitle">Dữ liệu thực tế, pháp lý minh bạch và vị trí đắc địa nhất</p>
          </div>

          <div className="featured-header-actions">
            <div className="featured-tab-switch">
              <button 
                onClick={() => setActiveTab('house')}
                className={`featured-tab-btn ${activeTab === 'house' ? 'active' : ''}`}
              >
                <Home size={16} color={activeTab === 'house' ? '#D97706' : '#64748B'} /> Khám phá nhà ở
              </button>
              <button 
                onClick={() => setActiveTab('land')}
                className={`featured-tab-btn ${activeTab === 'land' ? 'active' : ''}`}
              >
                <Map size={16} color={activeTab === 'land' ? '#059669' : '#64748B'} /> Khám phá đất nền
              </button>
            </div>

            <Link 
              to={activeTab === 'house' ? '/mua-nha' : '/mua-dat'} 
              className="featured-view-all-btn"
            >
              Xem tất cả {activeTab === 'house' ? 'nhà' : 'đất'} <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        {loading ? (
          <div style={{ padding: '60px', textAlign: 'center', color: '#64748B' }}>Đang tải bất động sản mới nhất...</div>
        ) : currentItems.length === 0 ? (
          <div style={{ padding: '40px', textAlign: 'center', background: '#F8FAFC', borderRadius: '16px', color: '#64748B' }}>
            Hiện chưa có bản ghi bất động sản công khai nào.
          </div>
        ) : (
          <div className="projects-wrapper">
            <button className="nav-btn prev-btn" onClick={() => scroll(-1)}><ChevronLeft size={20} /></button>
            <div className="projects-grid" ref={scrollRef}>
              {currentItems.map((item, idx) => {
                const isHouse = activeTab === 'house';
                const id = isHouse ? item.PropertyId : item.LandId;
                const detailUrl = isHouse ? `/chi-tiet-nha/${id}` : `/chi-tiet-dat/${id}`;
                const fallbackImg = isHouse 
                  ? `/images/muanha/nha-${(idx % 4) + 1}.jpg` 
                  : `/images/muadat/land-${(idx % 5) + 1}.jpg`;
                const imageSrc = (Array.isArray(item.Image) ? item.Image[0] : item.Image) || fallbackImg;
                const locationText = item.Address 
                  ? `${item.Address}, ${item.City || ''}` 
                  : (item.City || 'TP. Hồ Chí Minh');
                const priceFormatted = formatVND(item.Price);

                return (
                  <div key={id} className="project-card">
                    <Link to={detailUrl} className="project-img-wrapper" style={{ display: 'block', textDecoration: 'none' }}>
                      <img src={imageSrc} alt={item.Title} onError={(e) => { e.target.src = fallbackImg; }} />
                      <button 
                        className="heart-btn transparent" 
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          toggleFavorite({ 
                            id: String(id), 
                            title: item.Title, 
                            price: priceFormatted, 
                            image: imageSrc, 
                            location: locationText, 
                            type: isHouse ? 'house' : 'land' 
                          });
                        }}
                      >
                        <Heart size={18} color={isFavorite(String(id)) ? '#ef4444' : '#fff'} fill={isFavorite(String(id)) ? '#ef4444' : 'none'} />
                      </button>
                      <span style={{
                        position: 'absolute',
                        top: '12px',
                        left: '12px',
                        background: isHouse ? 'rgba(217, 119, 6, 0.9)' : 'rgba(5, 150, 105, 0.9)',
                        color: '#fff',
                        fontSize: '11px',
                        fontWeight: '700',
                        padding: '3px 8px',
                        borderRadius: '6px',
                        letterSpacing: '0.5px'
                      }}>
                        {isHouse ? (item.PropertyType || 'Nhà ở') : (item.ZoningType || 'Đất nền')}
                      </span>
                    </Link>
                    <Link to={detailUrl} className="project-content" style={{ textDecoration: 'none', color: 'inherit' }}>
                      <h3 className="project-title" style={{ display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{item.Title}</h3>
                      <p className="project-location" style={{ display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                        <MapPin size={12}/> {locationText}
                      </p>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '12px', color: '#64748B', marginBottom: '8px' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Square size={12} /> {item.Area || 0} m²</span>
                        {isHouse && item.Bedrooms !== null && item.Bedrooms !== undefined && (
                          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><BedDouble size={12} /> {item.Bedrooms} PN</span>
                        )}
                        {!isHouse && item.Frontage && (
                          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Maximize size={12} /> MT {item.Frontage}m</span>
                        )}
                      </div>
                      <div className="project-price" style={{ color: isHouse ? '#D97706' : '#059669' }}>{priceFormatted}</div>
                    </Link>
                  </div>
                );
              })}
            </div>
            <button className="nav-btn next-btn" onClick={() => scroll(1)}><ChevronRight size={20} /></button>
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedProjects;
