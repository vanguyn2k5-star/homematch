import React from 'react';
import { MapPin, Search, TrendingUp    } from 'lucide-react';

const PredictionHeader = () => {
  return (
    <div className="prediction-header">
      <div className="container">
        <div className="header-content">
          <h1>Dự đoán thị trường</h1>
          <p>Dữ liệu thông minh - Dự đoán chính xác - Quyết định tự tin</p>

          <div className="prediction-search-bar">
            <div className="search-location">
              <MapPin size={20} color="#6B7280" />
              <select defaultValue="hcm">
                <option value="hcm">TP. Hồ Chí Minh</option>
                <option value="hn">Hà Nội</option>
              </select>
            </div>
            <div className="search-input">
              <Search size={20} color="#6B7280" />
              <input type="text" placeholder="Nhập khu vực, quận, phường..." />
            </div>
            <button className="btn-analyze" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>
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
              <h3 className="stat-value">12.8%</h3>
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
              <h3 className="stat-value">85<span>/100</span></h3>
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
              <h3 className="stat-value">1,248</h3>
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
              <h3 className="stat-value">5.6%<span>/năm</span></h3>
              <p className="stat-sub">Dự kiến 12 tháng tới</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PredictionHeader;
