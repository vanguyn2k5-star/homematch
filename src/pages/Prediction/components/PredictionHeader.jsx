import React, { useState, useRef, useEffect } from 'react';
import { MapPin, Search, TrendingUp, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { usePrediction } from '../../../context/PredictionContext';
import { SEARCH_SUGGESTIONS } from '../../../data/predictionData';

const PredictionHeader = () => {
  const navigate = useNavigate();
  const { locationId, updateLocation, currentData } = usePrediction();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const suggestionRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (suggestionRef.current && !suggestionRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setShowSuggestions(true);
  };

  const handleSelectSuggestion = (suggestion) => {
    updateLocation(suggestion.id);
    setSearchTerm(suggestion.name);
    setShowSuggestions(false);
  };

  const filteredSuggestions = SEARCH_SUGGESTIONS.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    (s.parent && s.parent.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const stats = currentData?.stats || {
    growthRate: 0,
    interestScore: 0,
    transactionVolume: 0,
    rentalYield: 0
  };

  return (
    <div className="prediction-header">
      <div className="container">
        <div className="header-content">
          <h1>Dự đoán thị trường</h1>
          <p>Dữ liệu thông minh - Dự đoán chính xác - Quyết định tự tin</p>

          <div className="prediction-search-bar" ref={suggestionRef}>
            <div className="search-location">
              <MapPin size={20} color="#6B7280" />
              <select 
                value={locationId} 
                onChange={(e) => updateLocation(e.target.value)}
              >
                <option value="hcm">TP. Hồ Chí Minh</option>
                <option value="hn">Hà Nội</option>
                <option value="thu-duc">Thủ Đức</option>
              </select>
            </div>
            <div className="search-input" style={{ position: 'relative', flex: 1 }}>
              <Search size={20} color="#6B7280" />
              <input 
                type="text" 
                placeholder="Nhập khu vực, quận, phường..." 
                value={searchTerm}
                onChange={handleSearchChange}
                onFocus={() => setShowSuggestions(true)}
              />
              {searchTerm && (
                <X 
                  size={16} 
                  color="#9CA3AF" 
                  style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer' }}
                  onClick={() => setSearchTerm('')}
                />
              )}
              
              {showSuggestions && searchTerm && (
                <div className="search-suggestions" style={{
                  position: 'absolute', top: '100%', left: 0, right: 0, 
                  background: '#fff', borderRadius: '12px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                  zIndex: 100, marginTop: '8px', overflow: 'hidden'
                }}>
                  {filteredSuggestions.length > 0 ? (
                    filteredSuggestions.map(s => (
                      <div 
                        key={s.id} 
                        onClick={() => handleSelectSuggestion(s)}
                        style={{ padding: '12px 16px', cursor: 'pointer', display: 'flex', flexDirection: 'column', borderBottom: '1px solid #F3F4F6' }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#F9FAFB'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                      >
                        <span style={{ fontWeight: 500, color: '#111827' }}>{s.name}</span>
                        <span style={{ fontSize: '12px', color: '#6B7280' }}>{s.type === 'city' ? 'Thành phố' : s.parent}</span>
                      </div>
                    ))
                  ) : (
                    <div style={{ padding: '16px', color: '#6B7280', textAlign: 'center', fontSize: '14px' }}>
                      Không tìm thấy khu vực phù hợp
                    </div>
                  )}
                </div>
              )}
            </div>
            <button className="btn-analyze" onClick={() => navigate('/du-doan/thi-truong-bat-dong-san')}>
              <TrendingUp size={16} /> Phân tích ngay
            </button>
          </div>
        </div>

        <div className="prediction-top-stats">
          <div className="stat-card">
            <div className="stat-icon-wrapper green-bg">
              <svg width="34" height="34" viewBox="0 -1 24 24" fill="none">
                <rect x="4" y="15" width="3.5" height="5" fill="#10B981" rx="0.5" />
                <rect x="10.5" y="10" width="3.5" height="10" fill="#10B981" rx="0.5" />
                <rect x="17" y="5" width="3.5" height="15" fill="#10B981" rx="0.5" />
                <path d="M2 16 L10 10 L14.5 12.5 L21 5" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                <polyline points="15 5 21 5 21 11" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="stat-details">
              <p className="stat-label">Tăng trưởng giá</p>
              <h3 className="stat-value">{stats.growthRate}%</h3>
              <p className="stat-sub">Dự đoán 12 tháng tới</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon-wrapper purple-bg">
              <svg width="34" height="34" viewBox="0 -1 24 24" fill="none">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C12 2 5 9 5 14C5 17.866 8.134 21 12 21C15.866 21 19 17.866 19 14C19 9 12 2 12 2ZM12 17.5C10.343 17.5 9 16.157 9 14.5C9 12.843 12 9.5 12 9.5C12 9.5 15 12.843 15 14.5C15 16.157 13.657 17.5 12 17.5Z" fill="#8B5CF6" />
              </svg>
            </div>
            <div className="stat-details">
              <p className="stat-label">Mức độ quan tâm</p>
              <h3 className="stat-value">{stats.interestScore}<span>/100</span></h3>
              <p className="stat-sub">Cao hơn 23% so với TB HCM</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon-wrapper blue-bg">
              <svg width="34" height="34" viewBox="0 -1 24 24" fill="none">
                <circle cx="12" cy="12" r="9.5" fill="#3B82F6" />
                <path d="M12 12 L12 2 M12 12 L21.5 12 M12 12 L5.5 18.5" stroke="#EFF6FF" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </div>
            <div className="stat-details">
              <p className="stat-label">Lượng giao dịch</p>
              <h3 className="stat-value">{stats.transactionVolume.toLocaleString()}</h3>
              <p className="stat-sub">Dự kiến 6 tháng tới</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon-wrapper green-alt-bg">
              <svg width="34" height="34" viewBox="0 -1 24 24" fill="none">
                <circle cx="12" cy="12" r="10" fill="#059669" />
                <path d="M12 6V18M15 9.5C15 8.1 13.7 7 12 7C10.3 7 9 8.1 9 9.5C9 10.9 10.3 11.5 12 12C13.7 12.5 15 13.1 15 14.5C15 15.9 13.7 17 12 17C10.3 17 9 15.9 9 14.5" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="stat-details">
              <p className="stat-label">Tỷ suất cho thuê</p>
              <h3 className="stat-value">{stats.rentalYield}%<span>/năm</span></h3>
              <p className="stat-sub">Dự kiến 12 tháng tới</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PredictionHeader;
