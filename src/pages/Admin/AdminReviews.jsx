import React, { useState, useEffect } from 'react';
import { 
  Search, Star, Trash2, Eye, RefreshCw, MessageSquare, 
  ThumbsUp, AlertTriangle, Building, Home, HardHat, Calendar, X 
} from 'lucide-react';
import { reviewService } from '../../services/reviewService';

const AdminReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [targetTypeFilter, setTargetTypeFilter] = useState('All');
  const [ratingFilter, setRatingFilter] = useState('All');
  
  // Modal preview
  const [selectedReview, setSelectedReview] = useState(null);

  const fetchReviews = async () => {
    setLoading(true);
    try {
      const data = await reviewService.getAllReviewsAdmin(searchTerm);
      setReviews(data || []);
    } catch (error) {
      console.error('Error fetching reviews:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchReviews();
    }, 400);
    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm]);

  const handleDelete = async (id) => {
    if (!window.confirm('Bạn có chắc chắn muốn xóa đánh giá này vĩnh viễn khỏi hệ thống?')) return;
    try {
      await reviewService.deleteReviewAdmin(id);
      if (selectedReview?.ReviewId === id) setSelectedReview(null);
      fetchReviews();
    } catch (error) {
      alert(error.message || 'Lỗi xóa đánh giá');
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Vừa xong';
    const date = new Date(dateString);
    return `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth()+1).toString().padStart(2, '0')}/${date.getFullYear()}`;
  };

  // Filtered reviews
  const filteredReviews = reviews.filter(rev => {
    if (targetTypeFilter !== 'All' && rev.TargetType !== targetTypeFilter) return false;
    if (ratingFilter !== 'All') {
      const ratingNum = parseInt(ratingFilter, 10);
      if (ratingNum === 2) {
        if (rev.Rating > 2) return false;
      } else if (rev.Rating !== ratingNum) {
        return false;
      }
    }
    return true;
  });

  // KPI Calculations
  const totalReviews = reviews.length;
  const avgRating = totalReviews > 0 
    ? (reviews.reduce((acc, r) => acc + (Number(r.Rating) || 0), 0) / totalReviews).toFixed(1)
    : '5.0';
  const fiveStarReviews = reviews.filter(r => Number(r.Rating) === 5).length;
  const criticalReviews = reviews.filter(r => Number(r.Rating) <= 2).length;

  const renderTargetBadge = (targetType, targetId) => {
    switch (targetType) {
      case 'Architect':
        return (
          <span className="admin-badge badge-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            <HardHat size={12} /> Kiến trúc sư #{targetId}
          </span>
        );
      case 'Property':
        return (
          <span className="admin-badge badge-success" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            <Home size={12} /> Bất động sản #{targetId}
          </span>
        );
      case 'Design':
        return (
          <span className="admin-badge badge-purple" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            <Building size={12} /> Bản vẽ thiết kế #{targetId}
          </span>
        );
      default:
        return (
          <span className="admin-badge badge-secondary">
            {targetType || 'Mục'} #{targetId}
          </span>
        );
    }
  };

  return (
    <div className="admin-page">
      {/* Header */}
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Quản lý Đánh giá & Phản hồi</h1>
          <p className="admin-page-desc">Kiểm duyệt các đánh giá, số sao và bình luận của người dùng đối với Kiến trúc sư và BĐS.</p>
        </div>
        <button 
          className="admin-btn secondary" 
          onClick={fetchReviews}
          disabled={loading}
          title="Tải lại đánh giá"
        >
          <RefreshCw size={15} className={loading ? 'admin-spin' : ''} /> Tải lại
        </button>
      </div>

      {/* KPI Stats */}
      <div className="admin-stat-row">
        <div className="admin-stat-mini">
          <div className="stat-icon bg-blue-light">
            <MessageSquare size={22} className="text-blue" />
          </div>
          <div className="stat-content">
            <div className="stat-number">{totalReviews}</div>
            <div className="stat-text">Tổng số đánh giá</div>
          </div>
        </div>

        <div className="admin-stat-mini">
          <div className="stat-icon bg-orange-light">
            <Star size={22} className="text-orange" fill="#f59e0b" />
          </div>
          <div className="stat-content">
            <div className="stat-number">{avgRating} / 5.0</div>
            <div className="stat-text">Điểm hài lòng trung bình</div>
          </div>
        </div>

        <div className="admin-stat-mini">
          <div className="stat-icon bg-green-light">
            <ThumbsUp size={22} className="text-green" />
          </div>
          <div className="stat-content">
            <div className="stat-number">{fiveStarReviews}</div>
            <div className="stat-text">Đánh giá 5 sao xuất sắc</div>
          </div>
        </div>

        <div className="admin-stat-mini">
          <div className="stat-icon bg-red">
            <AlertTriangle size={22} className="text-red" />
          </div>
          <div className="stat-content">
            <div className="stat-number">{criticalReviews}</div>
            <div className="stat-text">Đánh giá thấp (≤ 2 sao)</div>
          </div>
        </div>
      </div>

      {/* Table Card */}
      <div className="admin-card">
        <div className="admin-card-toolbar">
          <div className="admin-search-box">
            <Search size={16} className="search-icon" />
            <input 
              type="text" 
              placeholder="Tìm kiếm nội dung nhận xét, tên khách hàng..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="admin-toolbar-actions">
            <select 
              className="admin-filter-select"
              value={targetTypeFilter} 
              onChange={(e) => setTargetTypeFilter(e.target.value)}
            >
              <option value="All">Tất cả đối tượng</option>
              <option value="Architect">Kiến trúc sư</option>
              <option value="Property">Bất động sản</option>
              <option value="Design">Bản vẽ thiết kế</option>
            </select>

            <select 
              className="admin-filter-select"
              value={ratingFilter} 
              onChange={(e) => setRatingFilter(e.target.value)}
            >
              <option value="All">Tất cả số sao</option>
              <option value="5">5 Sao (Tuyệt vời)</option>
              <option value="4">4 Sao (Tốt)</option>
              <option value="3">3 Sao (Bình thường)</option>
              <option value="2">1-2 Sao (Cần kiểm duyệt)</option>
            </select>
          </div>
        </div>

        <div className="admin-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Mã ĐG</th>
                <th>Khách hàng</th>
                <th>Đối tượng</th>
                <th>Đánh giá</th>
                <th>Nội dung bình luận</th>
                <th>Ngày đăng</th>
                <th className="text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="7" className="admin-loading">Đang tải danh sách đánh giá...</td>
                </tr>
              ) : filteredReviews.length === 0 ? (
                <tr>
                  <td colSpan="7" className="admin-empty-state">
                    <Star size={44} />
                    <h4>Không tìm thấy đánh giá nào</h4>
                    <p>Chưa có đánh giá nào phù hợp với điều kiện tìm kiếm hoặc bộ lọc.</p>
                  </td>
                </tr>
              ) : (
                filteredReviews.map(item => (
                  <tr key={item.ReviewId}>
                    <td>
                      <span style={{ fontWeight: 700, color: 'var(--admin-text-muted)', fontFamily: 'monospace' }}>
                        #RV-{item.ReviewId.toString().padStart(4, '0')}
                      </span>
                    </td>
                    <td>
                      <div className="table-user">
                        <div className="avatar-placeholder">
                          {(item.CustomerName || 'U').charAt(0).toUpperCase()}
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                          <span style={{ fontWeight: 600, color: 'var(--admin-text-primary)' }}>
                            {item.CustomerName || 'Người dùng HomeMatch'}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td>{renderTargetBadge(item.TargetType, item.TargetId)}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            size={14} 
                            fill={i < item.Rating ? '#f59e0b' : '#e2e8f0'} 
                            color={i < item.Rating ? '#f59e0b' : '#cbd5e1'} 
                          />
                        ))}
                        <span style={{ fontSize: '12px', fontWeight: 700, marginLeft: '6px', color: item.Rating >= 4 ? '#059669' : (item.Rating <= 2 ? '#dc2626' : '#d97706') }}>
                          {item.Rating}.0
                        </span>
                      </div>
                    </td>
                    <td>
                      <div 
                        style={{ 
                          maxWidth: '320px', 
                          whiteSpace: 'nowrap', 
                          overflow: 'hidden', 
                          textOverflow: 'ellipsis',
                          fontSize: '13px',
                          color: 'var(--admin-text-secondary)',
                          cursor: 'pointer'
                        }}
                        title={item.Comment}
                        onClick={() => setSelectedReview(item)}
                      >
                        {item.Comment || <i style={{ color: 'var(--admin-text-muted)' }}>Không có nhận xét bằng văn bản</i>}
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: 'var(--admin-text-muted)' }}>
                        <Calendar size={13} /> {formatDate(item.CreatedAt)}
                      </div>
                    </td>
                    <td className="text-right">
                      <div className="admin-actions">
                        <button 
                          className="admin-action-btn view" 
                          title="Xem chi tiết đánh giá" 
                          onClick={() => setSelectedReview(item)}
                        >
                          <Eye size={15} />
                        </button>
                        <button 
                          className="admin-action-btn delete" 
                          title="Xóa đánh giá này" 
                          onClick={() => handleDelete(item.ReviewId)}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Review Detail Modal */}
      {selectedReview && (
        <div className="admin-modal-overlay" onClick={() => setSelectedReview(null)}>
          <div className="admin-modal-content" style={{ width: '520px' }} onClick={e => e.stopPropagation()}>
            <div className="admin-modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'var(--admin-warning-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--admin-warning)' }}>
                  <Star size={18} fill="#f59e0b" />
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 700 }}>Chi tiết Đánh giá #RV-{selectedReview.ReviewId}</h3>
                  <div style={{ fontSize: '12px', color: 'var(--admin-text-muted)' }}>{formatDate(selectedReview.CreatedAt)}</div>
                </div>
              </div>
              <button type="button" className="admin-modal-close" onClick={() => setSelectedReview(null)}>
                <X size={18} />
              </button>
            </div>
            
            <div className="admin-modal-body">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', paddingBottom: '16px', borderBottom: '1px solid var(--admin-border)' }}>
                <div>
                  <div style={{ fontSize: '12px', color: 'var(--admin-text-muted)', marginBottom: '4px' }}>Người đánh giá</div>
                  <div style={{ fontWeight: 700, fontSize: '15px', color: 'var(--admin-text-primary)' }}>{selectedReview.CustomerName || 'Người dùng'}</div>
                </div>
                <div>
                  <div style={{ fontSize: '12px', color: 'var(--admin-text-muted)', marginBottom: '4px' }}>Mục tiêu</div>
                  {renderTargetBadge(selectedReview.TargetType, selectedReview.TargetId)}
                </div>
              </div>

              <div style={{ marginBottom: '20px' }}>
                <div style={{ fontSize: '12px', color: 'var(--admin-text-muted)', marginBottom: '6px' }}>Mức điểm đánh giá</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={20} 
                      fill={i < selectedReview.Rating ? '#f59e0b' : '#e2e8f0'} 
                      color={i < selectedReview.Rating ? '#f59e0b' : '#cbd5e1'} 
                    />
                  ))}
                  <span style={{ fontSize: '16px', fontWeight: 800, marginLeft: '8px', color: 'var(--admin-text-primary)' }}>
                    {selectedReview.Rating} / 5.0 sao
                  </span>
                </div>
              </div>

              <div>
                <div style={{ fontSize: '12px', color: 'var(--admin-text-muted)', marginBottom: '8px' }}>Nội dung nhận xét đầy đủ:</div>
                <div style={{ 
                  padding: '16px', 
                  borderRadius: '10px', 
                  background: '#f8fafc', 
                  border: '1px solid var(--admin-border)',
                  fontSize: '14px',
                  color: 'var(--admin-text-primary)',
                  lineHeight: 1.6,
                  whiteSpace: 'pre-wrap'
                }}>
                  {selectedReview.Comment || 'Người dùng không để lại bình luận chi tiết.'}
                </div>
              </div>
            </div>

            <div className="admin-modal-footer">
              <button 
                type="button" 
                className="admin-btn secondary" 
                onClick={() => setSelectedReview(null)}
              >
                Đóng
              </button>
              <button 
                type="button" 
                className="admin-btn danger" 
                onClick={() => handleDelete(selectedReview.ReviewId)}
              >
                <Trash2 size={15} /> Xóa đánh giá này
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminReviews;
