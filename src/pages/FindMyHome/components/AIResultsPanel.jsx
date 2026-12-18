import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HelpCircle, CheckCircle2, Scan, Layers, Bed, Bath, Car, Home, Map, UserCheck, ClipboardList, Sparkles, Heart } from 'lucide-react';
import { useFindMyHome } from '../../../context/FindMyHomeContext';
import './AIResultsPanel.css';

const AIResultsPanel = () => {
  const navigate = useNavigate();
  const { results, profile, isMatching } = useFindMyHome();
  const [activeTab, setActiveTab] = useState('nha-thiet-ke');

  // Lấy danh sách kết quả, đảm bảo luôn là mảng
  const properties = results?.properties || [];
  const lands = results?.lands || [];
  const architects = results?.architects || [];

  // Lấy kết quả tốt nhất của tab hiện tại để hiển thị điểm "Kết quả phù hợp cao nhất"
  let bestScore = 0;
  let bestReasons = [];
  if (activeTab === 'nha-thiet-ke' && properties.length > 0) {
    bestScore = properties[0].matchScore;
    bestReasons = properties[0].matchReasons || [];
  } else if (activeTab === 'dat' && lands.length > 0) {
    bestScore = lands[0].matchScore;
    bestReasons = lands[0].matchReasons || [];
  }

  // Nếu chưa ấn tìm kiếm (kết quả rỗng) thì hiển thị trang thái mặc định
  if (!isMatching && properties.length === 0 && lands.length === 0) {
    return (
      <div className="fmh-section ai-results-panel" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '600px', textAlign: 'center' }}>
        <Sparkles size={48} color="#CBD5E1" style={{ marginBottom: '16px' }} />
        <h3 style={{ color: '#475569', fontSize: '18px', fontWeight: 500, marginBottom: '8px' }}>Sẵn sàng tìm ngôi nhà mơ ước</h3>
        <p style={{ color: '#94A3B8', maxWidth: '300px' }}>Hãy điền nhu cầu của bạn ở form bên trái và nhấn Tìm kiếm để AI gợi ý kết quả phù hợp nhất.</p>
      </div>
    );
  }

  return (
    <div className="fmh-section ai-results-panel">
      <div className="results-header">
        <h3 className="results-title">
          Kết quả phù hợp nhất cho bạn
          <HelpCircle size={16} color="#888" style={{marginLeft: '8px'}} />
        </h3>
      </div>

      <div className="match-score-card">
        <div className="score-left">
          <span className="score-label">Kết quả phù hợp cao nhất</span>
          <div className="score-value">{isMatching ? '--' : bestScore}%</div>
        </div>
        <div className="score-checklist">
          {isMatching ? (
            <div className="check-item" style={{ color: '#94A3B8' }}>Đang phân tích dữ liệu...</div>
          ) : bestReasons.length > 0 ? (
            bestReasons.map((reason, idx) => (
              <div key={idx} className="check-item">
                <CheckCircle2 size={16} color="#10B981" /> {reason}
              </div>
            ))
          ) : (
            <div className="check-item" style={{ color: '#EF4444' }}>Chưa tìm thấy yếu tố nào hoàn toàn khớp.</div>
          )}
        </div>
      </div>

      <div className="results-tabs">
        <button 
          className={`tab-btn ${activeTab === 'nha-thiet-ke' ? 'active' : ''}`}
          onClick={() => setActiveTab('nha-thiet-ke')}
        >
          <Home size={16} /> Nhà & Thiết kế ({properties.length})
        </button>
        <button 
          className={`tab-btn ${activeTab === 'dat' ? 'active' : ''}`}
          onClick={() => setActiveTab('dat')}
        >
          <Map size={16} /> Đất ({lands.length})
        </button>
        <button 
          className={`tab-btn ${activeTab === 'kts' ? 'active' : ''}`}
          onClick={() => setActiveTab('kts')}
        >
          <UserCheck size={16} /> Kiến trúc sư ({architects.length})
        </button>
        <button 
          className={`tab-btn ${activeTab === 'du-toan' ? 'active' : ''}`}
          onClick={() => setActiveTab('du-toan')}
        >
          <ClipboardList size={16} /> Dự toán
        </button>
      </div>

      <div className="results-content-wrapper" style={{ opacity: isMatching ? 0.5 : 1, transition: 'opacity 0.3s ease' }}>
        
        {/* Tab: NHÀ & THIẾT KẾ */}
        {activeTab === 'nha-thiet-ke' && (
          <div className="results-section">
            <div className="section-header">
              <h4 className="section-title">Nhà & thiết kế phù hợp</h4>
              <span className="view-all-link" onClick={() => navigate('/mua-nha')} style={{ cursor: 'pointer' }}>Xem tất cả <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg></span>
            </div>
            
            {properties.length === 0 && !isMatching ? (
              <p style={{ color: '#64748B', textAlign: 'center', padding: '24px 0' }}>Không tìm thấy bất động sản nào phù hợp. Vui lòng mở rộng tiêu chí tìm kiếm.</p>
            ) : (
              properties.slice(0, 3).map((item, index) => (
                <div key={item.id} className="main-result-card" style={{ marginBottom: '16px', cursor: 'pointer' }} onClick={() => navigate(`/chi-tiet-nha/${item.id}`)}>
                  <div className="card-image-wrapper">
                    <span className={`match-badge ${index === 0 ? 'top-match' : ''}`} style={{ backgroundColor: index === 0 ? '#10B981' : '#64748B' }}>
                      {item.matchScore}% phù hợp
                    </span>
                    <button className="like-btn" onClick={(e) => { e.stopPropagation(); e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>
                      <Heart size={18} />
                    </button>
                    <img src={item.img} alt={item.title} className="card-image"/>
                  </div>
                  <div className="card-content">
                    <h5 className="card-title" style={{ display: 'flex', justifyContent: 'space-between' }}>
                      {item.title}
                      <span style={{ color: '#DEB878', fontWeight: 'bold' }}>{(item.price / 1e9).toFixed(1)} Tỷ</span>
                    </h5>
                    <div className="card-specs">
                      <div className="spec-item"><span className="icon"><Scan size={16} /></span> {item.area}m²</div>
                      <div className="spec-item"><span className="icon"><Layers size={16} /></span> {item.floors || 1} tầng</div>
                      <div className="spec-item"><span className="icon"><Bed size={16} /></span> {item.bedrooms} PN</div>
                      <div className="spec-item"><span className="icon"><Bath size={16} /></span> {item.bathrooms} WC</div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab: ĐẤT */}
        {activeTab === 'dat' && (
          <div className="results-section">
            <div className="section-header">
              <h4 className="section-title">Đất phù hợp</h4>
              <span className="view-all-link" onClick={() => navigate('/mua-dat')} style={{ cursor: 'pointer' }}>Xem tất cả <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg></span>
            </div>
            
            {lands.length === 0 && !isMatching ? (
              <p style={{ color: '#64748B', textAlign: 'center', padding: '24px 0' }}>Không tìm thấy lô đất nào phù hợp.</p>
            ) : (
              <div className="mini-cards-scroll">
                {lands.slice(0, 5).map((item) => (
                  <div key={item.id} className="mini-card land-card" onClick={() => navigate(`/mua-dat/${item.id}`)} style={{ cursor: 'pointer' }}>
                    <div className="mini-card-image">
                      <img src={item.img} alt={item.title} className="land-image" style={{width: '100%', height: '100%', objectFit: 'cover'}} />
                      <div style={{ position: 'absolute', top: 4, left: 4, background: '#10B981', color: 'white', fontSize: '10px', padding: '2px 6px', borderRadius: '4px', fontWeight: 'bold' }}>
                        {item.matchScore}%
                      </div>
                    </div>
                    <div className="mini-card-info">
                      <div className="mini-spec">{item.area}m²</div>
                      <div className="mini-loc">{item.location}</div>
                      <div className="mini-price">{(item.price / 1e9).toFixed(1)} tỷ</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab: KIẾN TRÚC SƯ */}
        {activeTab === 'kts' && (
          <div className="results-section">
            <div className="section-header">
              <h4 className="section-title">Kiến trúc sư phù hợp</h4>
              <span className="view-all-link" onClick={() => navigate('/kien-truc-su')} style={{ cursor: 'pointer' }}>Xem tất cả <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg></span>
            </div>
            <div className="mini-cards-scroll">
              {architects.map((kts, i) => (
                <div key={i} className="mini-card kts-card" onClick={() => navigate(`/kien-truc-su/${kts.id}`)} style={{ cursor: 'pointer' }}>
                  <img src={kts.avatar} alt={kts.name} className="kts-image"/>
                  <div className="mini-card-info">
                    <div className="kts-name">{kts.name}</div>
                    <div className="kts-rating"><span className="star">⭐</span> {kts.rating} <span className="review-count">({kts.reviewCount})</span></div>
                    <div className="kts-exp">{kts.experienceYears} năm kinh nghiệm</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab: DỰ TOÁN */}
        {activeTab === 'du-toan' && (
          <div className="results-section estimate-section">
            <div className="section-header">
              <h4 className="section-title">Ước tính chi phí xây dựng</h4>
              <span className="view-all-link" onClick={() => navigate('/du-doan/xay-nha')} style={{ cursor: 'pointer' }}>Xem chi tiết <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg></span>
            </div>
            
            <div className="estimate-box">
              {/* Giả lập tính toán dự toán dựa vào diện tích user nhập */}
              {(() => {
                const totalArea = profile.areaMax * parseInt(profile.floors || 1);
                const estRate = 15; // 15 tr/m2
                const estMin = totalArea * estRate * 0.9 / 1000; // Tỷ
                const estMax = totalArea * estRate * 1.1 / 1000;
                
                return (
                  <>
                    <div className="est-col main-est">
                      <span className="est-label">Tổng chi phí dự kiến</span>
                      <span className="est-value primary">{estMin.toFixed(1)} - {estMax.toFixed(1)} <small>tỷ</small></span>
                    </div>
                    <div className="est-col">
                      <span className="est-label">Diện tích xây dựng (Dự kiến)</span>
                      <span className="est-value">{totalArea} m²</span>
                    </div>
                    <div className="est-col">
                      <span className="est-label">Đơn giá tham khảo</span>
                      <span className="est-value">{estRate} triệu/m²</span>
                    </div>
                  </>
                );
              })()}
            </div>
          </div>
        )}

      </div>

      <div className="panel-actions">
        <button className="btn-view-compare" onClick={() => navigate('/so-sanh-thiet-ke')}>
          <Sparkles size={18} />
          Xem tất cả kết quả & So sánh
        </button>
        <button className="btn-save-home" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
          Lưu kết quả vào My Home
        </button>
      </div>
    </div>
  );
};

export default AIResultsPanel;
