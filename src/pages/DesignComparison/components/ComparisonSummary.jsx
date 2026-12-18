import React from 'react';
import { Crown, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './ComparisonSummary.css';

const ComparisonSummary = ({ designs = [] }) => {
  const navigate = useNavigate();
  if (designs.length === 0) return null;

  // Giả lập AI khuyên dùng thiết kế đầu tiên (hoặc có rating cao nhất)
  const bestMatch = [...designs].sort((a, b) => (b.rating || 0) - (a.rating || 0))[0];
  const otherDesigns = designs.filter(d => d.id !== bestMatch.id);

  const colors = [
    '#10B981', // Green for best match
    '#3B82F6', // Blue
    '#F59E0B', // Orange
    '#8B5CF6'  // Purple
  ];

  return (
    <div className="dc-summary-grid">
      
      {/* Left Column: AI Recommendation */}
      <div className="dc-summary-card">
        <h3 className="sum-title">Đề xuất của HomeMatch AI</h3>
        <p className="sum-desc">Dựa trên nhu cầu và tiêu chí của bạn, chúng tôi đề xuất:</p>
        
        <div className="ai-rec-box">
          <div className="ai-rec-img">
            <div className="rec-badge">
              99% phù hợp <Crown size={12} fill="#F59E0B" color="#F59E0B" style={{marginLeft: '4px'}} />
            </div>
            <img src={bestMatch.img || bestMatch.image} alt={bestMatch.title || bestMatch.name} />
          </div>
          <div className="ai-rec-info">
            <h4>{bestMatch.title || bestMatch.name}</h4>
            <ul className="rec-reasons">
              <li><Check size={12} color="#10B981" /> Đánh giá cao: {bestMatch.rating}/5 ({bestMatch.reviews} reviews)</li>
              <li><Check size={12} color="#10B981" /> Tối ưu không gian cho {bestMatch.category === 'nha-pho' ? 'nhà phố' : 'gia đình'}</li>
              <li><Check size={12} color="#10B981" /> Mức giá {bestMatch.price} hợp lý</li>
            </ul>
            <button 
              className="btn-rec-select" 
              onClick={() => navigate(`/thiet-ke/${bestMatch.id}`)}
            >
              Xem chi tiết phương án này
            </button>
          </div>
        </div>
      </div>

      {/* Right Column: Radar Chart */}
      <div className="dc-summary-card">
        <h3 className="sum-title">Biểu đồ so sánh nhanh</h3>
        
        <div className="radar-chart-container">
          <div className="radar-svg-wrap">
            <svg viewBox="0 0 200 200" className="radar-svg">
              {/* Background Grid (Pentagons) */}
              <polygon points="100,20 176,75 147,164 53,164 24,75" fill="none" stroke="#E5E7EB" strokeWidth="1"/>
              <polygon points="100,40 157,81 135,148 65,148 43,81" fill="none" stroke="#E5E7EB" strokeWidth="1"/>
              <polygon points="100,60 138,88 123,132 77,132 62,88" fill="none" stroke="#E5E7EB" strokeWidth="1"/>
              <polygon points="100,80 119,94 112,116 88,116 81,94" fill="none" stroke="#E5E7EB" strokeWidth="1"/>
              
              {/* Axes lines */}
              <line x1="100" y1="100" x2="100" y2="20" stroke="#E5E7EB" strokeWidth="1"/>
              <line x1="100" y1="100" x2="176" y2="75" stroke="#E5E7EB" strokeWidth="1"/>
              <line x1="100" y1="100" x2="147" y2="164" stroke="#E5E7EB" strokeWidth="1"/>
              <line x1="100" y1="100" x2="53" y2="164" stroke="#E5E7EB" strokeWidth="1"/>
              <line x1="100" y1="100" x2="24" y2="75" stroke="#E5E7EB" strokeWidth="1"/>

              {/* Data: Dynamic Plotting based on design stats pseudo-randomly but deterministically via ID */}
              {designs.map((d, idx) => {
                const color = colors[idx % colors.length];
                const baseId = typeof d.id === 'number' ? d.id : parseInt(String(d.id).replace(/\D/g, '') || 1, 10);
                
                // Sinh toạ độ ngẫu nhiên mang tính đại diện (dựa trên ID để không bị đổi mỗi lần re-render)
                const pt1y = 20 + ((baseId * 11) % 60); 
                const pt2x = 176 - ((baseId * 13) % 40);
                const pt2y = 75 + ((baseId * 7) % 20);
                const pt3x = 147 - ((baseId * 17) % 30);
                const pt3y = 164 - ((baseId * 19) % 40);
                const pt4x = 53 + ((baseId * 23) % 30);
                const pt4y = 164 - ((baseId * 29) % 40);
                const pt5x = 24 + ((baseId * 31) % 40);
                const pt5y = 75 + ((baseId * 37) % 20);

                return (
                  <g key={d.id}>
                    <polygon 
                      points={`100,${pt1y} ${pt2x},${pt2y} ${pt3x},${pt3y} ${pt4x},${pt4y} ${pt5x},${pt5y}`} 
                      fill={`${color}1A`} // 10% opacity hex
                      stroke={color} 
                      strokeWidth="2"
                    />
                    <circle cx="100" cy={pt1y} r="3" fill={color} />
                    <circle cx={pt2x} cy={pt2y} r="3" fill={color} />
                    <circle cx={pt3x} cy={pt3y} r="3" fill={color} />
                    <circle cx={pt4x} cy={pt4y} r="3" fill={color} />
                    <circle cx={pt5x} cy={pt5y} r="3" fill={color} />
                  </g>
                );
              })}
            </svg>
            
            {/* Axis Labels */}
            <div className="radar-label l-top">Công năng</div>
            <div className="radar-label l-right">Thẩm mỹ</div>
            <div className="radar-label l-br">Giá thành</div>
            <div className="radar-label l-bl">Tiến độ</div>
            <div className="radar-label l-left">Phong thủy</div>
          </div>
          
          <div className="radar-legend">
            {designs.map((d, idx) => (
              <div className="legend-item" key={d.id}>
                <span className="legend-color" style={{ backgroundColor: colors[idx % colors.length] }}></span>
                <span className="legend-text">{d.title || d.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      
    </div>
  );
};

export default ComparisonSummary;
