import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, Grid, List, MapPin, Star, Heart, CheckCircle2 } from 'lucide-react';
import './ArchitectList.css';
import { useArchitects } from '../../../context/ArchitectsContext';

const ArchitectList = () => {
  const navigate = useNavigate();
  const { filteredArchitects, sort, setSort, favorites, toggleFavorite } = useArchitects();
  
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Reset trang về 1 nếu filter thay đổi (làm số lượng kết quả thay đổi)
  useEffect(() => {
    setCurrentPage(1);
  }, [filteredArchitects.length]);

  const totalPages = Math.ceil(filteredArchitects.length / itemsPerPage) || 1;
  const currentData = filteredArchitects.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handlePageChange = (e, page) => {
    e.preventDefault();
    const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150);
    
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 400, behavior: 'smooth' }); // Cuộn lên đầu danh sách
    }
  };

  // Tạo dải phân trang
  const getPageNumbers = () => {
    const pages = [];
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i);
    }
    return pages; // Đơn giản hóa thay vì hiển thị ... (nếu ít trang)
  };

  return (
    <div className="architects-list-container">
      <div className="list-header">
        <h3 className="list-title">Kết quả tìm kiếm <span className="results-count">({filteredArchitects.length} kết quả)</span></h3>
        <div className="list-controls">
          <div className="sort-control">
            <span className="sort-label">Sắp xếp:</span>
            <div className="sort-select-wrapper">
              <select 
                className="sort-select"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="recommend">Đề xuất</option>
                <option value="rating">Đánh giá cao</option>
                <option value="projects">Nhiều dự án nhất</option>
                <option value="experience">Kinh nghiệm nhiều nhất</option>
                <option value="price_asc">Giá từ thấp đến cao</option>
                <option value="price_desc">Giá từ cao đến thấp</option>
              </select>
              <ChevronDown size={14} className="sort-icon" />
            </div>
          </div>
          <div className="view-toggles">
            <button className="view-toggle-btn active" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}><Grid size={16} /></button>
            <button className="view-toggle-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}><List size={16} /></button>
          </div>
        </div>
      </div>

      <div className="architects-cards">
        {currentData.length === 0 ? (
          <div className="empty-state" style={{ padding: '40px', textAlign: 'center', color: '#64748B' }}>
            <p>Không tìm thấy kiến trúc sư phù hợp với bộ lọc.</p>
          </div>
        ) : (
          currentData.map((architect) => (
            <div 
              key={architect.id} 
              className="architect-card"
            >
              <div className="card-cover-image">
                <img src={architect.coverImage} alt={`${architect.name} Cover`} />
              </div>
              
              <div className="card-content">
                <div className="card-header">
                  <div className="architect-logo">
                    <img src={architect.avatar} alt={`${architect.name} Logo`} />
                  </div>
                  <div className="architect-info">
                    <div className="architect-name-row">
                      <h4 className="architect-name">{architect.name}</h4>
                      {architect.verified && <CheckCircle2 size={16} color="#3B82F6" className="verified-icon" />}
                    </div>
                    <div className="architect-meta">
                      <span className="meta-item"><MapPin size={12} /> {architect.location.city}</span>
                      <span className="meta-dot">•</span>
                      <span className="meta-item rating">
                        <Star size={12} fill="#F59E0B" color="#F59E0B" /> {architect.rating} 
                        <span className="review-count">({architect.reviewCount})</span>
                      </span>
                    </div>
                  </div>
                  <button 
                    className={`card-favorite-btn ${favorites.includes(architect.id) ? 'active' : ''}`} 
                    onClick={(e) => { 
                      e.preventDefault();
                      toggleFavorite(architect.id);
                    }}
                    style={{ color: favorites.includes(architect.id) ? '#ef4444' : '' }}
                  >
                    <Heart size={18} fill={favorites.includes(architect.id) ? '#ef4444' : 'none'} />
                  </button>
                </div>

                <div className="architect-tags">
                  {architect.specialties.map(tag => (
                    <span key={tag} className="architect-tag">{tag}</span>
                  ))}
                </div>

                <p className="architect-desc">{architect.bio}</p>

                <div className="card-footer">
                  <div className="architect-stats-mini">
                    <div className="stat-mini">
                      <span className="stat-mini-icon">📅</span>
                      {architect.experienceYears} năm kinh nghiệm
                    </div>
                    <div className="stat-mini">
                      <span className="stat-mini-icon">🏢</span>
                      {architect.projectsCount} dự án
                    </div>
                  </div>
                  <button 
                    className="btn-view-profile"
                    onClick={() => navigate(`/kien-truc-su/${architect.id}`)}
                  >
                    Xem hồ sơ
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          <button 
            className="page-btn nav-btn" 
            onClick={(e) => handlePageChange(e, currentPage - 1)}
            disabled={currentPage === 1}
            style={{ opacity: currentPage === 1 ? 0.5 : 1 }}
          >
            &larr;
          </button>
          
          {getPageNumbers().map(pageNum => (
            <button 
              key={pageNum}
              className={`page-btn ${currentPage === pageNum ? 'active' : ''}`} 
              onClick={(e) => handlePageChange(e, pageNum)}
            >
              {pageNum}
            </button>
          ))}
          
          <button 
            className="page-btn nav-btn" 
            onClick={(e) => handlePageChange(e, currentPage + 1)}
            disabled={currentPage === totalPages}
            style={{ opacity: currentPage === totalPages ? 0.5 : 1 }}
          >
            &rarr;
          </button>
        </div>
      )}
    </div>
  );
};

export default ArchitectList;
