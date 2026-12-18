import React, { useState } from 'react';
import { ChevronDown, Minus, Plus, Check, ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCustomization } from '../context/CustomizationContext';
import './CustomizationLeftPanel.css';

const IconGarage = ({ size = 20, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 10V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3" />
    <path d="M3 10h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-8z" />
    <path d="M6 14h.01M18 14h.01" />
    <path d="M8 10l1.5-3h5L16 10" />
    <path d="M8 16h8" />
  </svg>
);

const IconElevator = ({ size = 20, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="14" height="18" rx="2" />
    <circle cx="10" cy="8" r="1.5" />
    <path d="M10 10v4" />
    <path d="M8 11h4" />
    <path d="M8 17l2-3 2 3" />
    <path d="M18 7l2-2 2 2" />
    <path d="M20 5v14" />
    <path d="M18 17l2 2 2-2" />
  </svg>
);

const IconGarden = ({ size = 20, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 14c0 2.8 2.2 5 5 5s5-2.2 5-5" />
    <path d="M5 14h14" />
    <path d="M12 14V5" />
    <path d="M12 9C9 7 9 4 9 4s3 0 5 3" />
    <path d="M12 5c3-2 3-5 3-5s-3 0-5 3" />
  </svg>
);

const IconAltar = ({ size = 20, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2v2" />
    <path d="M4 10l8-6 8 6" />
    <path d="M2 10h20" />
    <rect x="5" y="10" width="14" height="12" />
    <rect x="9" y="14" width="6" height="8" />
    <path d="M12 14v8" />
    <path d="M5 14h14" />
  </svg>
);

const IconBalcony = ({ size = 20, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="14" width="18" height="8" rx="1" />
    <path d="M7 14v8" />
    <path d="M12 14v8" />
    <path d="M17 14v8" />
    <path d="M5 14V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v8" />
    <path d="M9 4v10" />
    <path d="M15 4v10" />
    <path d="M3 18h18" />
  </svg>
);

const IconCompassStar = ({ size = 20, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3" />
    <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
  </svg>
);

const CustomizationLeftPanel = () => {
  const { design, config, updateConfig, toggleNeed, saveConfiguration } = useCustomization();
  const [savedAnim, setSavedAnim] = useState(false);

  const handleSaveClick = (e) => {
    e.preventDefault();
    saveConfiguration();
    setSavedAnim(true);
    setTimeout(() => setSavedAnim(false), 2000);
  };

  const handleFloorClick = (e, val) => {
    e.preventDefault();
    const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150);
    updateConfig('floors', val);
  };

  const handleStyleClick = (styleId) => {
    updateConfig('style', styleId);
  };

  return (
    <div className="lp-card">
      <h3 className="lp-main-title">Thông số & tùy chọn</h3>

      {/* ===== Thông tin khu đất ===== */}
      <div className="lp-block">
        <h4 className="lp-block-label">Thông tin khu đất</h4>

        {/* Row 1: Diện tích + Hướng */}
        <div className="lp-row-area">
          <div className="lp-field">
            <label className="lp-label">Diện tích đất</label>
            <div className="lp-input-group area-group">
              <input type="number" value={config.frontage} onChange={e => updateConfig('frontage', parseFloat(e.target.value) || 0)} className="lp-inp" />
              <span className="area-x">—</span>
              <span className="area-x">x</span>
              <input type="number" value={config.depth} onChange={e => updateConfig('depth', parseFloat(e.target.value) || 0)} className="lp-inp" />
              <span className="lp-unit">m²</span>
            </div>
          </div>
          <div className="lp-field">
            <label className="lp-label">Hướng đất</label>
            <div className="lp-select-wrap">
              <select value={config.direction} onChange={e => updateConfig('direction', e.target.value)}>
                <option value="tay-bac">Tây Bắc</option>
                <option value="dong-nam">Đông Nam</option>
                <option value="dong-bac">Đông Bắc</option>
                <option value="tay-nam">Tây Nam</option>
              </select>
              <ChevronDown size={14} className="lp-select-chevron" />
            </div>
          </div>
        </div>

        {/* Mặt tiền + Chiều sâu – side by side */}
        <div className="lp-row-2">
          <div className="lp-field">
            <label className="lp-label">Mặt tiền</label>
            <div className="lp-input-group">
              <input type="number" value={config.frontage} onChange={e => updateConfig('frontage', parseFloat(e.target.value) || 0)} className="lp-inp" />
              <span className="lp-unit">m</span>
            </div>
          </div>
          <div className="lp-field">
            <label className="lp-label">Chiều sâu</label>
            <div className="lp-input-group">
              <input type="number" value={config.depth} onChange={e => updateConfig('depth', parseFloat(e.target.value) || 0)} className="lp-inp" />
              <span className="lp-unit">m</span>
            </div>
          </div>
        </div>
      </div>

      {/* ===== Quy mô công trình ===== */}
      <div className="lp-block">
        <h4 className="lp-block-label">Quy mô công trình</h4>

        <div className="lp-row-floors">
          <div className="lp-field">
            <label className="lp-label">Số tầng</label>
            <div className="lp-floor-btns">
              {[1, 2, 3, 4].map(f => (
                <button key={f} className={`lp-fl ${config.floors === f ? 'active' : ''}`} onClick={(e) => handleFloorClick(e, f)}>{f}</button>
              ))}
            </div>
          </div>
          <div className="lp-field">
            <label className="lp-label">Tổng diện tích sàn</label>
            <div className="lp-input-group">
              <input type="text" readOnly value={config.totalArea} className="lp-inp" />
              <span className="lp-unit">m²</span>
            </div>
          </div>
        </div>

        <div className="lp-row-2 lp-mt-12">
          <div className="lp-field">
            <label className="lp-label">Số phòng ngủ</label>
            <div className="lp-stepper">
              <button className="lp-step-btn" onClick={(e) => { e.preventDefault(); updateConfig('bedrooms', Math.max(1, config.bedrooms - 1)); }}><Minus size={14} /></button>
              <span className="lp-step-val">{config.bedrooms}</span>
              <button className="lp-step-btn" onClick={(e) => { e.preventDefault(); updateConfig('bedrooms', config.bedrooms + 1); }}><Plus size={14} /></button>
            </div>
          </div>
          <div className="lp-field">
            <label className="lp-label">Số phòng vệ sinh</label>
            <div className="lp-stepper">
              <button className="lp-step-btn" onClick={(e) => { e.preventDefault(); updateConfig('bathrooms', Math.max(1, config.bathrooms - 1)); }}><Minus size={14} /></button>
              <span className="lp-step-val">{config.bathrooms}</span>
              <button className="lp-step-btn" onClick={(e) => { e.preventDefault(); updateConfig('bathrooms', config.bathrooms + 1); }}><Plus size={14} /></button>
            </div>
          </div>
        </div>
      </div>

      {/* ===== Phong cách thiết kế ===== */}
      <div className="lp-block">
        <h4 className="lp-block-label">Phong cách thiết kế</h4>
        <div className="lp-styles-scroll">
          <div className={`lp-style ${config.style === 'hien-dai' ? 'active' : ''}`} onClick={() => handleStyleClick('hien-dai')}>
            {config.style === 'hien-dai' && <div className="lp-style-check"><Check size={9} strokeWidth={3} /></div>}
            <img src="/images/thiet-ke/design-1.jpg" alt="Hiện đại" />
            <span>Hiện đại</span>
          </div>
          <div className={`lp-style ${config.style === 'tan-co-dien' ? 'active' : ''}`} onClick={() => handleStyleClick('tan-co-dien')}>
            {config.style === 'tan-co-dien' && <div className="lp-style-check"><Check size={9} strokeWidth={3} /></div>}
            <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=100&q=80" alt="Tân cổ điển" />
            <span>Tân cổ điển</span>
          </div>
          <div className={`lp-style ${config.style === 'minimalist' ? 'active' : ''}`} onClick={() => handleStyleClick('minimalist')}>
            {config.style === 'minimalist' && <div className="lp-style-check"><Check size={9} strokeWidth={3} /></div>}
            <img src="/images/thiet-ke/design-2.jpg" alt="Minimalist" />
            <span>Minimalist</span>
          </div>
          <div className={`lp-style ${config.style === 'indochine' ? 'active' : ''}`} onClick={() => handleStyleClick('indochine')}>
            {config.style === 'indochine' && <div className="lp-style-check"><Check size={9} strokeWidth={3} /></div>}
            <img src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=100&q=80" alt="Indochine" />
            <span>Indochine</span>
          </div>
          <div className={`lp-style ${config.style === 'japandi' ? 'active' : ''}`} onClick={() => handleStyleClick('japandi')}>
            {config.style === 'japandi' && <div className="lp-style-check"><Check size={9} strokeWidth={3} /></div>}
            <img src="/images/thiet-ke/design-3.jpg" alt="Japandi" />
            <span>Japandi</span>
          </div>
        </div>
      </div>

      {/* ===== Ngân sách dự kiến ===== */}
      <div className="lp-block">
        <h4 className="lp-block-label">Ngân sách dự kiến</h4>
        <div className="lp-budget-pills">
          {['< 2', '2-3', '3-5', '5-7', '> 7'].map(b => (
             <button key={b} className={`lp-bpill ${config.budget === b ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); updateConfig('budget', b); }}>{b.replace('-', ' - ')} tỷ</button>
          ))}
        </div>
      </div>

      {/* ===== Nhu cầu đặc biệt ===== */}
      <div className="lp-block">
        <h4 className="lp-block-label">Nhu cầu đặc biệt (tùy chọn)</h4>
        <div className="lp-needs-grid">
          <button className={`lp-need ${config.needs.includes('garage') ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); toggleNeed('garage'); }}>
            <IconGarage size={22} />
            <span>Có gara ô tô</span>
          </button>
          <button className={`lp-need ${config.needs.includes('elevator') ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); toggleNeed('elevator'); }}>
            <IconElevator size={22} />
            <span>Thang máy</span>
          </button>
          <button className={`lp-need ${config.needs.includes('garden') ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); toggleNeed('garden'); }}>
            <IconGarden size={22} />
            <span>Sân vườn</span>
          </button>
          <button className={`lp-need ${config.needs.includes('altar') ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); toggleNeed('altar'); }}>
            <IconAltar size={22} />
            <span>Phòng thờ</span>
          </button>
          <button className={`lp-need ${config.needs.includes('balcony') ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); toggleNeed('balcony'); }}>
            <IconBalcony size={22} />
            <span>Ban công rộng</span>
          </button>
        </div>
      </div>

      {/* Nút hành động */}
      <button 
        className="lp-cta-btn" 
        onClick={handleSaveClick}
        style={{
          backgroundColor: savedAnim ? '#059669' : undefined,
          transition: 'all 0.25s ease'
        }}
      >
        <span className="lp-cta-content">
          {savedAnim ? (
            <>
              <Check size={16} /> Đã lưu cấu hình!
            </>
          ) : (
            <>
              <IconCompassStar size={16} /> Lưu cấu hình
            </>
          )}
        </span>
        <ArrowRight size={16} className="lp-cta-arrow" style={{ transform: savedAnim ? 'translateX(4px)' : undefined }} />
      </button>

      <Link to="/ai-home-advisor" state={{ intent: 'CUSTOMIZE_DESIGN', designId: design?.id, configuration: config }} style={{ textDecoration: 'none' }}>
        <button className="lp-cta-btn" style={{ backgroundColor: '#F8FAFC', color: '#1E293B', border: '1px solid #E2E8F0', marginTop: '12px' }}>
          <span className="lp-cta-content">
            <Sparkles size={16} color="#EA580C" /> Hỏi AI về thiết kế này
          </span>
          <ArrowRight size={16} className="lp-cta-arrow" />
        </button>
      </Link>
    </div>
  );
};

export default CustomizationLeftPanel;
