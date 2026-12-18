import React, { useState, useEffect } from 'react';
import { MapPin, Users, BedDouble, Bath, Sofa, CookingPot, Check, Sparkles, ChevronUp, ChevronDown, Building2, Layers, Car, TreePine, Laptop, Heart } from 'lucide-react';
import { useAIAdvisor } from '../context/AIAdvisorContext';

const styleOptions = [
  { id: 'Modern', label: 'Hiện đại', icon: '🏢' },
  { id: 'Minimalist', label: 'Minimalist', icon: '◻️' },
  { id: 'Classic', label: 'Tân cổ điển', icon: '🏛️' },
  { id: 'Japandi', label: 'Japandi', icon: '🎋' },
  { id: 'Indochine', label: 'Indochine', icon: '🏮' },
];

const goalOptions = [
  { id: 'BUILD_HOUSE', label: 'Xây nhà', icon: <Building2 size={14} /> },
  { id: 'BUY_HOUSE', label: 'Mua nhà', icon: <Building2 size={14} /> },
  { id: 'BUY_LAND', label: 'Mua đất', icon: <MapPin size={14} /> },
  { id: 'DESIGN_HOME', label: 'Thiết kế', icon: <Sparkles size={14} /> },
];

const InputForm = () => {
  const { profile, setProfile, sendMessage, isAnalyzing, activeProposal } = useAIAdvisor();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [notes, setNotes] = useState('');

  const budgetValue = profile.budget || 3000000000;
  const budgetPercent = Math.min(100, Math.max(0, ((budgetValue - 500000000) / (15000000000 - 500000000)) * 100));

  const updateRoomCount = (key, delta) => {
    setProfile(prev => ({ ...prev, [key]: Math.max(0, Math.min(10, (prev[key] || 0) + delta)) }));
  };

  const handleAnalyze = () => {
    const labels = { BUILD_HOUSE: 'xây nhà', BUY_HOUSE: 'mua nhà', BUY_LAND: 'mua đất', DESIGN_HOME: 'tìm thiết kế' };
    let msg = `Tôi muốn ${labels[profile.intent] || 'xây nhà'}`;
    if (profile.location) msg += ` ở ${profile.location}`;
    msg += '. ';
    if (profile.budget > 0) msg += `Ngân sách khoảng ${(profile.budget/1e9).toFixed(1)} tỷ. `;
    if (profile.familySize) msg += `Gia đình ${profile.familySize} người. `;
    
    const rooms = [];
    if (profile.bedrooms > 0) rooms.push(`${profile.bedrooms} phòng ngủ`);
    if (profile.bathrooms > 0) rooms.push(`${profile.bathrooms} phòng tắm`);
    if (rooms.length) msg += `Cần ${rooms.join(', ')}. `;
    
    if (profile.floors > 0) msg += `${profile.floors} tầng. `;
    if (profile.style) msg += `Phong cách ${profile.style}. `;
    if (profile.area > 0) msg += `Diện tích đất ${profile.area}m². `;
    
    const extras = [];
    if (profile.parking) extras.push('có chỗ để xe');
    if (profile.garden) extras.push('có sân vườn');
    if (profile.homeOffice) extras.push('có phòng làm việc');
    if (profile.elderlyFriendly) extras.push('phù hợp người cao tuổi');
    if (extras.length) msg += `Cần ${extras.join(', ')}. `;
    
    if (notes.trim()) msg += `Ghi chú: ${notes}. `;
    msg += 'Hãy tạo phương án nhà ở phù hợp.';
    
    sendMessage(msg);
  };

  return (
    <div className="advisor-step-card advisor-input-form">
      <div className="input-form-header" onClick={() => setIsCollapsed(!isCollapsed)}>
        <div className="step-header-left">
          <div className="step-number">1</div>
          <h3 className="step-title">Thông tin nhu cầu</h3>
        </div>
        <button className="collapse-btn">
          {isCollapsed ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
        </button>
      </div>

      {!isCollapsed && (
        <div className="input-form-body">
          {/* Goal */}
          <div className="form-group">
            <label className="form-label">Mục tiêu</label>
            <div className="goal-chips">
              {goalOptions.map(g => (
                <button key={g.id}
                  className={`goal-chip ${profile.intent === g.id ? 'active' : ''}`}
                  onClick={() => setProfile(prev => ({ ...prev, intent: g.id }))}
                >
                  {g.icon} {g.label}
                </button>
              ))}
            </div>
          </div>

          {/* Location */}
          <div className="form-group">
            <label className="form-label"><MapPin size={13} /> Khu vực</label>
            <select className="form-select" value={profile.location || ''} onChange={(e) => setProfile(prev => ({ ...prev, location: e.target.value }))}>
              <option value="">Chọn khu vực</option>
              <option>TP. Hồ Chí Minh</option><option>Hà Nội</option><option>Thủ Đức</option>
              <option>Đà Nẵng</option><option>Bình Dương</option><option>Đồng Nai</option><option>Long An</option>
            </select>
          </div>

          {/* Budget */}
          <div className="form-group">
            <div className="range-header">
              <label className="form-label">💰 Ngân sách</label>
              <span className="range-value">{(budgetValue/1e9).toFixed(1)} tỷ</span>
            </div>
            <input type="range" className="range-input" min="500000000" max="15000000000" step="100000000"
              value={budgetValue} onChange={(e) => setProfile(prev => ({ ...prev, budget: Number(e.target.value) }))} />
            <div className="range-labels"><span>500tr</span><span>15 tỷ+</span></div>
          </div>

          {/* Family & Rooms */}
          <div className="form-row compact">
            <div className="form-group">
              <label className="form-label"><Users size={13} /> Gia đình</label>
              <select className="form-select" value={profile.familySize || ''} onChange={(e) => setProfile(prev => ({ ...prev, familySize: e.target.value }))}>
                <option value="">Chọn</option>
                <option>2 người</option><option>3 người</option><option>4 người</option>
                <option>5 người</option><option>6+ người</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label"><Layers size={13} /> Số tầng</label>
              <div className="stepper-inline">
                <button onClick={() => updateRoomCount('floors', -1)}>−</button>
                <span>{profile.floors || 0}</span>
                <button onClick={() => updateRoomCount('floors', 1)}>+</button>
              </div>
            </div>
          </div>

          <div className="form-row compact">
            <div className="form-group">
              <label className="form-label"><BedDouble size={13} /> Phòng ngủ</label>
              <div className="stepper-inline">
                <button onClick={() => updateRoomCount('bedrooms', -1)}>−</button>
                <span>{profile.bedrooms || 0}</span>
                <button onClick={() => updateRoomCount('bedrooms', 1)}>+</button>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label"><Bath size={13} /> Phòng vệ sinh</label>
              <div className="stepper-inline">
                <button onClick={() => updateRoomCount('bathrooms', -1)}>−</button>
                <span>{profile.bathrooms || 0}</span>
                <button onClick={() => updateRoomCount('bathrooms', 1)}>+</button>
              </div>
            </div>
          </div>

          {/* Area */}
          <div className="form-group">
            <label className="form-label">📐 Diện tích đất (m²)</label>
            <input type="number" className="form-input" placeholder="Ví dụ: 100" min="0"
              value={profile.area || ''} onChange={(e) => setProfile(prev => ({ ...prev, area: Number(e.target.value) }))} />
          </div>

          {/* Style */}
          <div className="form-group">
            <label className="form-label">🎨 Phong cách</label>
            <div className="style-chips">
              {styleOptions.map(s => (
                <button key={s.id}
                  className={`style-chip ${profile.style === s.id ? 'active' : ''}`}
                  onClick={() => setProfile(prev => ({ ...prev, style: s.id }))}
                >
                  {s.icon} {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Special Requirements */}
          <div className="form-group">
            <label className="form-label">Yêu cầu đặc biệt</label>
            <div className="checkbox-grid">
              {[
                { key: 'parking', icon: <Car size={13} />, label: 'Chỗ để xe' },
                { key: 'garden', icon: <TreePine size={13} />, label: 'Sân vườn' },
                { key: 'homeOffice', icon: <Laptop size={13} />, label: 'Phòng làm việc' },
                { key: 'elderlyFriendly', icon: <Heart size={13} />, label: 'Người cao tuổi' },
              ].map(item => (
                <label key={item.key} className={`checkbox-item ${profile[item.key] ? 'checked' : ''}`}>
                  <input type="checkbox" checked={profile[item.key] || false}
                    onChange={(e) => setProfile(prev => ({ ...prev, [item.key]: e.target.checked }))} />
                  {item.icon} {item.label}
                </label>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div className="form-group">
            <label className="form-label">Ghi chú thêm</label>
            <textarea className="form-textarea" placeholder="Ví dụ: nhiều ánh sáng, không gian mở..."
              value={notes} onChange={(e) => setNotes(e.target.value)} maxLength={300} rows={2} />
          </div>

          {/* CTA */}
          <button className="advisor-cta-btn" onClick={handleAnalyze} disabled={isAnalyzing}>
            <Sparkles size={16} /> {isAnalyzing ? 'Đang phân tích...' : 'Tạo phương án nhà ở'}
          </button>
        </div>
      )}
    </div>
  );
};

export default InputForm;
