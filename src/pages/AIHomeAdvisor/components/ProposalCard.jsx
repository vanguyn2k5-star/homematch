import React, { useState } from 'react';
import { 
  Home, MapPin, BedDouble, Bath, Maximize2, Palette, DollarSign, Users,
  ChevronDown, ChevronUp, Layers, AlertTriangle, CheckCircle2, 
  Lightbulb, ArrowRight, Edit3, RefreshCw, Save, Building2
} from 'lucide-react';
import { useAIAdvisor } from '../context/AIAdvisorContext';

const formatMoney = (v) => {
  if (!v) return '—';
  if (v >= 1e9) return `${(v/1e9).toFixed(1)} tỷ`;
  if (v >= 1e6) return `${(v/1e6).toFixed(0)} triệu`;
  return `${v.toLocaleString()} VNĐ`;
};

const SourceBadge = ({ source }) => {
  if (source === 'user') return <span className="param-badge user">Người dùng</span>;
  if (source === 'ai_suggested') return <span className="param-badge ai">AI đề xuất</span>;
  if (source === 'calculated') return <span className="param-badge calc">Tính toán</span>;
  return null;
};

const ProposalCard = ({ proposal, isActive, onSelect }) => {
  const { requestRefineProposal } = useAIAdvisor();
  const [expandedSections, setExpandedSections] = useState({
    rooms: false, budget: true, analysis: false
  });

  if (!proposal) return null;

  const toggle = (section) => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const cost = proposal.costEstimate;

  return (
    <div className={`proposal-card ${isActive ? 'active' : ''}`} onClick={onSelect}>
      {/* Header */}
      <div className="proposal-card-header">
        <div className="proposal-title-row">
          <Building2 size={18} className="proposal-icon" />
          <div>
            <h4 className="proposal-title">{proposal.title || 'Phương án mới'}</h4>
            <span className="proposal-goal">{
              { BUILD_HOUSE: 'Xây nhà', BUY_HOUSE: 'Mua nhà', RENOVATE: 'Cải tạo', FIND_LAND: 'Tìm đất', EXPLORE_DESIGN: 'Thiết kế' }[proposal.goal] || proposal.goal
            }</span>
          </div>
        </div>
        {proposal.proposalId && <span className="proposal-saved-badge">✓ Đã lưu</span>}
      </div>

      {/* Key Specs Grid */}
      <div className="proposal-specs-grid">
        {proposal.landArea > 0 && (
          <div className="spec-item">
            <Maximize2 size={14} />
            <span>Đất: <strong>{proposal.landArea}m²</strong></span>
          </div>
        )}
        {proposal.buildArea > 0 && (
          <div className="spec-item">
            <Home size={14} />
            <span>Xây: <strong>{proposal.buildArea}m²</strong></span>
          </div>
        )}
        {proposal.floors > 0 && (
          <div className="spec-item">
            <Layers size={14} />
            <span><strong>{proposal.floors}</strong> tầng</span>
          </div>
        )}
        {proposal.bedrooms > 0 && (
          <div className="spec-item">
            <BedDouble size={14} />
            <span><strong>{proposal.bedrooms}</strong> PN</span>
          </div>
        )}
        {proposal.bathrooms > 0 && (
          <div className="spec-item">
            <Bath size={14} />
            <span><strong>{proposal.bathrooms}</strong> WC</span>
          </div>
        )}
        {proposal.style && (
          <div className="spec-item">
            <Palette size={14} />
            <span>{proposal.style}</span>
          </div>
        )}
        {proposal.familySize > 0 && (
          <div className="spec-item">
            <Users size={14} />
            <span>{proposal.familySize} người</span>
          </div>
        )}
        {proposal.location && (
          <div className="spec-item">
            <MapPin size={14} />
            <span>{proposal.location}</span>
          </div>
        )}
      </div>

      {/* Budget Section */}
      <div className="proposal-section">
        <button className="section-toggle" onClick={(e) => { e.stopPropagation(); toggle('budget'); }}>
          <DollarSign size={14} />
          <span>Ngân sách & Chi phí</span>
          {expandedSections.budget ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>
        {expandedSections.budget && (
          <div className="section-content">
            {proposal.userBudget > 0 && (
              <div className="budget-row">
                <span>Ngân sách người dùng:</span>
                <strong className="budget-value user">{formatMoney(proposal.userBudget)}</strong>
              </div>
            )}
            {cost?.canCalculate && (
              <>
                <div className="budget-row">
                  <span>Chi phí ước tính:</span>
                  <strong className="budget-value">{formatMoney(cost.estimated.min)} – {formatMoney(cost.estimated.max)}</strong>
                </div>
                <div className="budget-row sub">
                  <span>Diện tích quy đổi:</span>
                  <span>{cost.totalConstructionArea}m²</span>
                </div>
                <div className="budget-row sub">
                  <span>Đơn giá:</span>
                  <span>{(cost.unitPrice.min/1e6).toFixed(1)}-{(cost.unitPrice.max/1e6).toFixed(1)} tr/m²</span>
                </div>
                {proposal.userBudget > 0 && cost.estimated.avg > 0 && (
                  <div className={`budget-status ${cost.estimated.avg <= proposal.userBudget ? 'ok' : 'over'}`}>
                    {cost.estimated.avg <= proposal.userBudget 
                      ? <><CheckCircle2 size={13} /> Trong ngân sách</>
                      : <><AlertTriangle size={13} /> Có thể vượt ngân sách ~{formatMoney(cost.estimated.avg - proposal.userBudget)}</>
                    }
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>

      {/* Rooms Section */}
      {proposal.rooms?.length > 0 && (
        <div className="proposal-section">
          <button className="section-toggle" onClick={(e) => { e.stopPropagation(); toggle('rooms'); }}>
            <Home size={14} />
            <span>Bố trí phòng ({proposal.rooms.length})</span>
            {expandedSections.rooms ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
          {expandedSections.rooms && (
            <div className="section-content">
              {Array.from(new Set(proposal.rooms.map(r => r.floor))).sort().map(floor => (
                <div key={floor} className="floor-group">
                  <div className="floor-label">Tầng {floor}</div>
                  {proposal.rooms.filter(r => r.floor === floor).map((room, i) => (
                    <div key={i} className="room-row">
                      <span>{room.name}</span>
                      <div className="room-meta">
                        {room.area > 0 && <span>{room.area}m²</span>}
                        <SourceBadge source={room.source} />
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Analysis Section */}
      <div className="proposal-section">
        <button className="section-toggle" onClick={(e) => { e.stopPropagation(); toggle('analysis'); }}>
          <Lightbulb size={14} />
          <span>Phân tích & Đánh giá</span>
          {expandedSections.analysis ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>
        {expandedSections.analysis && (
          <div className="section-content">
            {proposal.advantages?.length > 0 && (
              <div className="analysis-group">
                <h5>✅ Ưu điểm</h5>
                <ul>{proposal.advantages.map((a, i) => <li key={i}>{a}</li>)}</ul>
              </div>
            )}
            {proposal.limitations?.length > 0 && (
              <div className="analysis-group">
                <h5>⚠️ Hạn chế</h5>
                <ul>{proposal.limitations.map((l, i) => <li key={i}>{l}</li>)}</ul>
              </div>
            )}
            {proposal.assumptions?.length > 0 && (
              <div className="analysis-group">
                <h5>📋 Giả định</h5>
                <ul>{proposal.assumptions.map((a, i) => <li key={i}>{a}</li>)}</ul>
              </div>
            )}
            {proposal.warnings?.length > 0 && (
              <div className="analysis-group warning">
                <h5>🔶 Lưu ý</h5>
                <ul>{proposal.warnings.map((w, i) => <li key={i}>{w}</li>)}</ul>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Next Actions */}
      {proposal.nextActions?.length > 0 && (
        <div className="proposal-actions-list">
          <h5>Bước tiếp theo:</h5>
          {proposal.nextActions.slice(0, 3).map((action, i) => (
            <button 
              key={i} 
              className="next-action-btn"
              onClick={(e) => { e.stopPropagation(); requestRefineProposal(action); }}
            >
              <ArrowRight size={12} /> {action}
            </button>
          ))}
        </div>
      )}

      {/* Quick Actions */}
      {isActive && (
        <div className="proposal-quick-actions">
          <button onClick={(e) => { e.stopPropagation(); requestRefineProposal('tăng diện tích phòng khách'); }}>
            <Edit3 size={12} /> Chỉnh sửa
          </button>
          <button onClick={(e) => { e.stopPropagation(); requestRefineProposal('tạo một phương án thay thế với ngân sách tiết kiệm hơn'); }}>
            <RefreshCw size={12} /> Phương án khác
          </button>
        </div>
      )}
    </div>
  );
};

export default ProposalCard;
