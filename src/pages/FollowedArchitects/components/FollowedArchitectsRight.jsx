import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, Bookmark, ArrowRight } from 'lucide-react';
import { useArchitects } from '../../../context/ArchitectsContext';
import './FollowedArchitectsRight.css';

const FollowedArchitectsRight = ({ filters, onFiltersChange }) => {
  const navigate = useNavigate();
  const { architects, favorites, toggleFavorite } = useArchitects();
  const [openFilter, setOpenFilter] = useState('');
  const suggestions = architects.filter(architect => architect.backendId && !favorites.includes(architect.id)).slice(0, 3);
  const options = {
    style: [{ value: 'modern', label: 'Hiện đại' }, { value: 'minimalist', label: 'Tối giản' }, { value: 'japandi', label: 'Japandi' }],
    location: [{ value: 'Hồ Chí Minh', label: 'Hồ Chí Minh' }, { value: 'Hà Nội', label: 'Hà Nội' }, { value: 'Đà Nẵng', label: 'Đà Nẵng' }],
    experience: [{ value: '5', label: 'Từ 5 năm' }, { value: '10', label: 'Từ 10 năm' }],
    priceRange: [{ value: 'low', label: 'Dưới 500.000đ' }, { value: 'high', label: 'Từ 500.000đ' }],
    minRating: [{ value: '4', label: 'Từ 4 sao' }, { value: '4.5', label: 'Từ 4.5 sao' }]
  };
  const labels = { style: 'Phong cách thiết kế', location: 'Khu vực hoạt động', experience: 'Kinh nghiệm làm việc', priceRange: 'Khoảng giá dịch vụ', minRating: 'Đánh giá tối thiểu' };
  const updateFilter = (key, value) => onFiltersChange({ ...filters, [key]: value });
  const clearFilters = () => onFiltersChange({ search: '', style: '', location: '', experience: '', minRating: '', priceRange: '', availableOnly: true });

  return (
    <aside className="far-container">
      <div className="far-scroll">
        <div className="far-section">
          <div className="far-section-header">
            <h2 className="far-section-title">Bộ lọc nâng cao</h2>
            <button className="far-clear-btn" onClick={clearFilters}>Xóa bộ lọc</button>
          </div>
          <div className="far-filters-list">
            {Object.keys(labels).map(key => (
              <div key={key} className="far-filter-control">
                <button className="far-filter-item" onClick={() => setOpenFilter(openFilter === key ? '' : key)}>
                  <span>{options[key].find(option => option.value === filters[key])?.label || labels[key]}</span>
                  <ChevronDown size={16} className="text-gray" />
                </button>
                {openFilter === key && <div className="far-filter-menu">
                  {options[key].map(option => <button key={option.value} onClick={() => { updateFilter(key, option.value); setOpenFilter(''); }}>{option.label}</button>)}
                  <button onClick={() => { updateFilter(key, ''); setOpenFilter(''); }}>Tất cả</button>
                </div>}
              </div>
            ))}
          </div>
          <div className="far-toggle-row">
            <span className="far-toggle-label">Chỉ hiển thị KTS đang nhận dự án</span>
            <label className="far-switch">
              <input type="checkbox" checked={filters.availableOnly} onChange={(event) => updateFilter('availableOnly', event.target.checked)} />
              <span className="far-slider round"></span>
            </label>
          </div>
        </div>

        <div className="far-section mt-32">
          <div className="far-section-header">
            <h2 className="far-section-title">Gợi ý kiến trúc sư cho bạn</h2>
            <button type="button" onClick={() => navigate('/kien-truc-su')} className="far-link">Xem tất cả <ArrowRight size={14} /></button>
          </div>
          <div className="far-suggested-list">
            {suggestions.length === 0 ? <p className="far-empty-state">Hiện chưa có gợi ý mới.</p> : suggestions.map(arch => (
              <div key={arch.id} className="far-suggested-item">
                <img src={arch.avatar} alt={arch.name} className="far-sug-avatar" />
                <div className="far-sug-info">
                  <button className="far-sug-name" onClick={() => navigate(`/kien-truc-su/${arch.id}`)}>{arch.name}</button>
                  <p className="far-sug-styles">{(arch.specialties || []).join(', ') || 'Chưa cập nhật chuyên môn'}</p>
                  <div className="far-sug-rating">{arch.rating ? <><span className="star">★</span> {arch.rating}{arch.reviews ? ` (${arch.reviews} đánh giá)` : ''}</> : 'Chưa có đánh giá'}</div>
                </div>
                <button className="far-sug-bookmark" onClick={() => toggleFavorite(arch.id)} aria-label={`Theo dõi ${arch.name}`}><Bookmark size={18} /></button>
              </div>
            ))}
          </div>
        </div>

        <div className="far-banner mt-32">
          <h3 className="far-banner-title">Bạn cần tìm kiếm kiến trúc sư?</h3>
          <p className="far-banner-desc">Gửi yêu cầu để chúng tôi kết nối bạn với kiến trúc sư phù hợp nhất.</p>
          <div className="far-banner-bottom">
            <button className="far-banner-btn" onClick={() => navigate('/yeu-cau-tu-van')}>Gửi yêu cầu tư vấn</button>
            <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=150" alt="Blueprint Desk" className="far-banner-img" />
          </div>
        </div>
      </div>
    </aside>
  );
};

export default FollowedArchitectsRight;
