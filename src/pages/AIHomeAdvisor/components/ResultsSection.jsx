import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Bookmark, Home, Map, Palette, ChevronRight, ChevronLeft, Heart, MessageCircle, MapPin, BedDouble, Bath, Maximize2 } from 'lucide-react';
import { useAIAdvisor } from '../context/AIAdvisorContext';
import CostEstimateWidget from './CostEstimateWidget';
import ArchitectSuggestionWidget from './ArchitectSuggestionWidget';

const ResultsSection = () => {
  const { recommendations, isAnalyzing } = useAIAdvisor();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('all');

  // Guard: don't render if no data
  if (!recommendations) return null;

  const { properties = [], lands = [], designs = [], architects = [] } = recommendations;
  const totalResults = properties.length + lands.length + designs.length + architects.length;

  if (isAnalyzing || totalResults === 0) return null;

  const tabs = [
    { id: 'all', label: 'Tất cả' },
    { id: 'house', label: 'Nhà phù hợp', count: properties.length },
    { id: 'land', label: 'Đất phù hợp', count: lands.length },
    { id: 'design', label: 'Thiết kế phù hợp', count: designs.length },
    { id: 'architect', label: 'Kiến trúc sư phù hợp', count: architects.length },
  ];

  const handleViewDetail = (item, type) => {
    if (type === 'house') navigate(`/chi-tiet-nha/${item.id}`);
    else if (type === 'land') navigate(`/chi-tiet-dat/${item.id}`);
    else if (type === 'design') navigate(`/thiet-ke/${item.id}`);
    else if (type === 'architect') navigate(`/kien-truc-su/${item.id}`);
  };

  const renderPropertyCard = (item) => {
    const badgeText = item.matchScore ? `Phù hợp ${item.matchScore}%` : '';
    return (
      <div key={item.id} className="property-card" onClick={() => handleViewDetail(item, 'house')} style={{cursor: 'pointer'}}>
        <div className="property-card-img">
          {badgeText && <div className="property-match-badge">{badgeText}</div>}
          <button className="property-fav-btn" onClick={(e) => e.stopPropagation()}><Heart size={14} color="#94A3B8" /></button>
          <img src={item.img} alt={item.title} />
        </div>
        <div className="property-card-body">
          <h4 className="property-card-name">{item.title}</h4>
          <div className="property-card-location"><MapPin size={12} /> {item.location}</div>
          <div className="property-card-specs">
            {item.area && <span className="property-spec"><Maximize2 size={11} /> {item.area}m²</span>}
            {item.beds && <span className="property-spec">• {item.beds} PN</span>}
            {item.baths && <span className="property-spec">• {item.baths} WC</span>}
          </div>
          <div className="property-card-price">{item.price}</div>
        </div>
      </div>
    );
  };

  const renderLandCard = (item) => {
    const badgeText = item.matchScore ? `Phù hợp ${item.matchScore}%` : '';
    return (
      <div key={item.id} className="property-card land" onClick={() => handleViewDetail(item, 'land')} style={{cursor: 'pointer'}}>
        <div className="property-card-img">
          {badgeText && <div className="property-match-badge">{badgeText}</div>}
          <button className="property-fav-btn" onClick={(e) => e.stopPropagation()}><Heart size={14} color="#94A3B8" /></button>
          <img src={item.img} alt={item.title} />
        </div>
        <div className="property-card-body">
          <h4 className="property-card-name">{item.title}</h4>
          <div className="property-card-location"><MapPin size={12} /> {item.location}</div>
          <div className="property-card-specs">
            {item.area && <span className="property-spec"><Maximize2 size={11} /> {item.area}m²</span>}
            {item.dimensions && <span className="property-spec">• {item.dimensions}</span>}
            {item.direction && <span className="property-spec">• {item.direction}</span>}
          </div>
          <div className="property-card-price">{item.price}</div>
        </div>
      </div>
    );
  };

  const renderDesignCard = (item) => {
    const badgeText = item.matchScore ? `Phù hợp ${item.matchScore}%` : '';
    return (
      <div key={item.id} className="property-card" onClick={() => handleViewDetail(item, 'design')} style={{cursor: 'pointer'}}>
        <div className="property-card-img">
          {badgeText && <div className="property-match-badge">{badgeText}</div>}
          <button className="property-fav-btn" onClick={(e) => e.stopPropagation()}><Heart size={14} color="#94A3B8" /></button>
          <img src={item.img} alt={item.title} />
        </div>
        <div className="property-card-body">
          <h4 className="property-card-name">{item.title}</h4>
          <div className="property-card-location">{item.specs}</div>
          <div className="property-card-specs">
            {item.tags && item.tags.map((t, i) => <span key={i} className="property-spec">{t}</span>)}
          </div>
          <div className="property-card-price">{item.price}</div>
        </div>
      </div>
    );
  };

  const showHouses = activeTab === 'all' || activeTab === 'house';
  const showLands = activeTab === 'all' || activeTab === 'land';
  const showDesigns = activeTab === 'all' || activeTab === 'design';

  return (
    <div className="results-section">
      <div className="results-header">
        <h3 className="results-title"><Sparkles size={24} /> Kết quả AI đề xuất dành cho bạn</h3>
        <button className="save-btn" onClick={() => navigate('/dashboard/yeu-thich')} style={{ width: 'auto', padding: '8px 16px', background: 'transparent', border: 'none', color: '#3B82F6', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
          <Bookmark size={16} /> Xem danh sách đã lưu
        </button>
      </div>

      <div className="results-tabs">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`results-tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="results-layout">
        <div className="results-main">
          {/* Houses */}
          {showHouses && properties.length > 0 && (
            <div className="result-category">
              <div className="result-category-header">
                <h4 className="result-category-title"><Home size={18} /> Nhà phù hợp</h4>
                <a href="/mua-nha" className="result-view-all" onClick={(e) => { e.preventDefault(); navigate('/mua-nha'); }}>Xem tất cả <ChevronRight size={14} /></a>
              </div>
              <div className="cards-carousel">
                <div className="carousel-arrow left"><ChevronLeft size={16} /></div>
                {properties.slice(0, 4).map(p => renderPropertyCard(p))}
                <div className="carousel-arrow right"><ChevronRight size={16} /></div>
              </div>
            </div>
          )}

          {/* Lands */}
          {showLands && lands.length > 0 && (
            <div className="result-category">
              <div className="result-category-header">
                <h4 className="result-category-title"><Map size={18} /> Đất phù hợp</h4>
                <a href="/mua-dat" className="result-view-all" onClick={(e) => { e.preventDefault(); navigate('/mua-dat'); }}>Xem tất cả <ChevronRight size={14} /></a>
              </div>
              <div className="cards-carousel">
                <div className="carousel-arrow left"><ChevronLeft size={16} /></div>
                {lands.slice(0, 4).map(l => renderLandCard(l))}
                <div className="carousel-arrow right"><ChevronRight size={16} /></div>
              </div>
            </div>
          )}

          {/* Designs */}
          {showDesigns && designs.length > 0 && (
            <div className="result-category">
              <div className="result-category-header">
                <h4 className="result-category-title"><Palette size={18} /> Thiết kế phù hợp</h4>
                <a href="/thiet-ke" className="result-view-all" onClick={(e) => { e.preventDefault(); navigate('/thiet-ke'); }}>Xem tất cả <ChevronRight size={14} /></a>
              </div>
              <div className="cards-carousel">
                <div className="carousel-arrow left"><ChevronLeft size={16} /></div>
                {designs.slice(0, 4).map(d => renderDesignCard(d))}
                <div className="carousel-arrow right"><ChevronRight size={16} /></div>
              </div>
            </div>
          )}
        </div>

        <div className="results-sidebar">
          <CostEstimateWidget />
          <ArchitectSuggestionWidget architects={architects} />

          <div className="save-widget">
            <h4 className="cost-widget-title" style={{ marginBottom: 8 }}>Lưu kết quả này</h4>
            <p style={{ fontSize: 12, color: '#64748B', margin: '0 0 16px 0' }}>Lưu để dễ dàng xem lại và so sánh</p>
            <button className="save-btn"><Bookmark size={16} /> Lưu kết quả này</button>
          </div>

          <div className="support-widget">
            <h4 className="cost-widget-title" style={{ marginBottom: 8 }}>Bạn cần hỗ trợ thêm?</h4>
            <p style={{ fontSize: 12, color: '#64748B', margin: '0 0 16px 0' }}>Đội ngũ tư vấn của chúng tôi luôn sẵn sàng hỗ trợ bạn 24/7</p>
            <button className="support-chat-btn" onClick={() => navigate('/yeu-cau-tu-van')}><MessageCircle size={16} /> Yêu cầu tư vấn</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsSection;
