import React from 'react';
import './RequirementForm.css';
import { Sparkles, Loader2 } from 'lucide-react';
import { useFindMyHome } from '../../../context/FindMyHomeContext';

const RequirementForm = () => {
  const { 
    profile, 
    updateProfile, 
    updateFeature, 
    togglePriority, 
    runMatching,
    isMatching,
    clearAll
  } = useFindMyHome();

  const styles = [
    { id: 'modern', label: 'Modern', image: '/images/thiet-ke/style_modern.png' },
    { id: 'minimalist', label: 'Minimalist', image: '/images/thiet-ke/style_minimalist.png' },
    { id: 'indochine', label: 'Indochine', image: '/images/thiet-ke/style_indochine.png' },
    { id: 'japandi', label: 'Japandi', image: '/images/thiet-ke/style_japandi.png' },
    { id: 'luxury', label: 'Luxury', image: '/images/thiet-ke/style_luxury.png' },
  ];

  const priorities = [
    { id: 'gara', label: 'Có gara ô tô' },
    { id: 'cayxanh', label: 'Nhiều cây xanh' },
    { id: 'sanvuon', label: 'Sân vườn' },
    { id: 'anhsang', label: 'Thiết kế tối ưu ánh sáng' },
    { id: 'chiphi', label: 'Tiết kiệm chi phí' },
    { id: 'khonggian', label: 'Không gian mở' },
    { id: 'vatlieu', label: 'Vật liệu bền vững' },
  ];

  return (
    <div className="fmh-section requirement-form-container">
      <div className="form-header">
        <h2 className="fmh-section-title">1. Nhu cầu & mong muốn của bạn</h2>
        <p className="fmh-section-desc">Điền thông tin để chúng tôi hiểu rõ hơn về nhu cầu của bạn.</p>
      </div>

      {/* Row 1: Location & Type */}
      <div className="form-row grid-4">
        <div className="form-group">
          <label>Bạn đang tìm</label>
          <select value={profile.purpose} onChange={(e) => updateProfile('purpose', e.target.value)}>
            <option value="NhaThietKe">Nhà & Thiết kế</option>
            <option value="Dat">Đất</option>
          </select>
        </div>
        <div className="form-group">
          <label>Khu vực</label>
          <select value={profile.location} onChange={(e) => updateProfile('location', e.target.value)}>
            <option value="HCM">TP. Hồ Chí Minh</option>
            <option value="HN">Hà Nội</option>
          </select>
        </div>
        <div className="form-group">
          <label>Quận / Huyện</label>
          <select value={profile.district} onChange={(e) => updateProfile('district', e.target.value)}>
            <option value="all">Tất cả</option>
            <option value="Q7">Quận 7</option>
            <option value="Q2">Quận 2</option>
          </select>
        </div>
        <div className="form-group">
          <label>Phường / Xã <span className="optional">(không bắt buộc)</span></label>
          <select value={profile.ward} onChange={(e) => updateProfile('ward', e.target.value)}>
            <option value="all">Tất cả</option>
            <option value="TanPhu">Tân Phú</option>
          </select>
        </div>
      </div>

      {/* Row 2: Area & Budget */}
      <div className="form-section-header">Thông tin diện tích & ngân sách</div>
      <div className="form-row grid-4">
        <div className="form-group">
          <label>Diện tích đất</label>
          <div className="input-group-dimensions-wrap">
            <div className="input-with-icon">
              <input 
                type="number" 
                value={profile.areaMin} 
                onChange={(e) => updateProfile('areaMin', parseInt(e.target.value) || 0)}
                className="dim-input-single" 
              />
              <span className="icon-minus">-</span>
            </div>
            <span className="dim-separator-x">x</span>
            <div className="input-with-unit">
              <input 
                type="number" 
                value={profile.areaMax} 
                onChange={(e) => updateProfile('areaMax', parseInt(e.target.value) || 0)}
                className="dim-input-single" 
              />
              <span className="unit">m</span>
            </div>
          </div>
        </div>
        <div className="form-group">
          <label>Ngân sách dự kiến</label>
          <select value={profile.budgetRange} onChange={(e) => updateProfile('budgetRange', e.target.value)}>
            <option value="2-3">2 - 3 tỷ</option>
            <option value="3-5">3 - 5 tỷ</option>
            <option value="5-10">5 - 10 tỷ</option>
            <option value="10+">Trên 10 tỷ</option>
          </select>
        </div>
        <div className="form-group">
          <label>Số tầng mong muốn</label>
          <select value={profile.floors} onChange={(e) => updateProfile('floors', e.target.value)}>
            <option value="2">2 tầng</option>
            <option value="3">3 tầng</option>
            <option value="4">4 tầng</option>
          </select>
        </div>
        <div className="form-group">
          <label>Tổng diện tích sàn <span className="optional">(không bắt buộc)</span></label>
          <div className="input-with-unit">
            <input 
              type="text" 
              value={profile.floorArea}
              onChange={(e) => updateProfile('floorArea', e.target.value)}
              placeholder="VD: 150 - 200" 
            />
            <span className="unit">m²</span>
          </div>
        </div>
      </div>

      {/* Row 3: Functional Needs */}
      {profile.purpose === 'NhaThietKe' && (
        <>
          <div className="form-section-header">Nhu cầu công năng</div>
          <div className="form-row grid-4">
            <div className="form-group">
              <label>Số phòng ngủ</label>
              <div className="counter-input">
                <button onClick={() => updateProfile('beds', Math.max(1, profile.beds - 1))}>-</button>
                <span>{profile.beds}</span>
                <button onClick={() => updateProfile('beds', profile.beds + 1)}>+</button>
              </div>
            </div>
            <div className="form-group">
              <label>Số phòng tắm</label>
              <div className="counter-input">
                <button onClick={() => updateProfile('baths', Math.max(1, profile.baths - 1))}>-</button>
                <span>{profile.baths}</span>
                <button onClick={() => updateProfile('baths', profile.baths + 1)}>+</button>
              </div>
            </div>
            
            {Object.entries({
              livingRoom: 'Phòng khách',
              kitchen: 'Phòng bếp',
              workspace: 'Phòng làm việc',
              worshipRoom: 'Phòng thờ',
              rooftop: 'Sân thượng / Sân phơi',
              garage: 'Garage để xe'
            }).map(([key, label], index) => (
              <div className={`form-group ${index >= 2 ? 'mt-16' : ''}`} key={key}>
                <label>{label}</label>
                <div 
                  className={`toggle-input ${!profile.features[key] ? 'disabled' : ''}`}
                  onClick={() => updateFeature(key, !profile.features[key])}
                  style={{ cursor: 'pointer', opacity: profile.features[key] ? 1 : 0.6 }}
                >
                  <span>{profile.features[key] ? 'Có' : 'Không'}</span>
                  {profile.features[key] ? (
                    <Sparkles size={16} />
                  ) : (
                    <div style={{ width: 16, height: 16, borderRadius: '50%', border: '2px solid currentColor' }} />
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Row 4: Favorite Styles */}
          <div className="form-section-header">Phong cách yêu thích</div>
          <div className="styles-selector-container">
            {styles.map(style => (
              <div 
                key={style.id} 
                className={`style-card ${profile.selectedStyle === style.id ? 'selected' : ''}`}
                onClick={() => updateProfile('selectedStyle', style.id)}
              >
                <div className="style-image-wrapper">
                  <img src={style.image} alt={style.label} />
                  {profile.selectedStyle === style.id && (
                    <div className="style-check">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    </div>
                  )}
                </div>
                <span className="style-label">{style.label}</span>
              </div>
            ))}
            <div className="style-card other-style">
              <div className="style-image-wrapper placeholder">
                <span className="dots">...</span>
              </div>
              <span className="style-label">Khác</span>
            </div>
          </div>
        </>
      )}

      {/* Row 5: Priorities */}
      <div className="form-section-header">Ưu tiên của bạn <span className="optional">(Chọn tối đa 3)</span></div>
      <div className="priorities-container">
        {priorities.map(p => (
          <button 
            key={p.id}
            className={`priority-tag ${profile.priorities.includes(p.id) ? 'selected' : ''}`}
            onClick={() => togglePriority(p.id)}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Row 6: Timeline & Description */}
      <div className="form-row grid-2 mt-24">
        <div className="form-group">
          <label>Thời gian dự kiến xây dựng</label>
          <select value={profile.timeline} onChange={(e) => updateProfile('timeline', e.target.value)} style={{ maxWidth: '250px' }}>
            <option value="6-12">6 - 12 tháng</option>
            <option value="12+">Hơn 12 tháng</option>
          </select>
        </div>
      </div>

      <div className="form-group full-width mt-16">
        <label>Mô tả thêm về nhu cầu của bạn <span className="optional">(không bắt buộc)</span></label>
        <div className="textarea-wrapper">
          <textarea 
            value={profile.description}
            onChange={(e) => updateProfile('description', e.target.value)}
            placeholder="Ví dụ: Tôi muốn không gian bếp rộng, có đảo bếp và nhiều ánh sáng tự nhiên..."
            rows="3"
            maxLength={500}
          ></textarea>
          <span className="char-count">{profile.description.length}/500</span>
        </div>
      </div>

      {/* Form Actions */}
      <div className="form-actions">
        <button 
          className="btn-search-primary" 
          disabled={isMatching}
          onClick={(e) => { 
            e.preventDefault(); 
            const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150);
            runMatching();
          }}
        >
          {isMatching ? (
            <Loader2 className="animate-spin" size={18} />
          ) : (
            <Sparkles size={18} />
          )}
          {isMatching ? 'Đang phân tích...' : 'Tìm kiếm ngay'}
        </button>
        <button 
          className="btn-clear-all" 
          onClick={(e) => { 
            e.preventDefault(); 
            const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150);
            clearAll();
          }}
        >
          Xóa tất cả
        </button>
      </div>

      {/* AI Banner Footer */}
      <div className="ai-banner-footer">
        <div className="ai-icon">
          <Sparkles size={18} color="#6366F1" />
        </div>
        <p>AI của HomeMatch sẽ phân tích hơn 50+ tiêu chí để đề xuất kết quả chính xác nhất cho bạn.</p>
      </div>

    </div>
  );
};

export default RequirementForm;
