import React from 'react';
import { Edit3, Ruler, Map, Calculator, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useMapContext } from '../../context/MapContext';
import './MapUtilities.css';

const MapUtilities = () => {
  const navigate = useNavigate();
  const { isDrawingMode, setIsDrawingMode, setDrawnPolygon } = useMapContext();

  const tools = [
    { id: 'draw', icon: <Edit3 size={18} />, title: 'Vẽ vùng tìm kiếm', desc: 'Tùy chọn khu vực theo bản đồ' },
    { id: 'measure', icon: <Ruler size={18} />, title: 'Đo khoảng cách', desc: 'Đo khoảng cách giữa 2 điểm' },
    { id: 'planning', icon: <Map size={18} />, title: 'Xem quy hoạch', desc: 'Thông tin quy hoạch khu vực' },
    { id: 'loan', icon: <Calculator size={18} />, title: 'Tính khoản vay', desc: 'Ước tính khoản vay ngân hàng' }
  ];

  const handleToolClick = (toolId) => {
    if (toolId === 'loan') {
      navigate('/du-doan');
    } else if (toolId === 'draw') {
      setIsDrawingMode(true);
      setDrawnPolygon([]);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      // In a real app, this would toggle map modes via MapContext
      setTimeout(() => {
        alert(`Kích hoạt chế độ: ${tools.find(t => t.id === toolId).title} trên bản đồ.`);
      }, 500);
    }
  };

  return (
    <div className="pm-utils">
      <h3 className="pm-utils-title">Công cụ tiện ích</h3>
      <div className="pm-utils-list">
        {tools.map((t, i) => (
          <div key={i} className={`pm-utils-item ${isDrawingMode && t.id === 'draw' ? 'active' : ''}`} onClick={() => handleToolClick(t.id)} style={{ cursor: 'pointer', backgroundColor: isDrawingMode && t.id === 'draw' ? '#FFF7ED' : '' }}>
            <div className="pm-utils-icon" style={{ color: isDrawingMode && t.id === 'draw' ? '#F97316' : '' }}>{t.icon}</div>
            <div className="pm-utils-info">
              <span className="pm-utils-name" style={{ color: isDrawingMode && t.id === 'draw' ? '#F97316' : '' }}>{t.title}</span>
              <span className="pm-utils-desc">{isDrawingMode && t.id === 'draw' ? 'Đang kích hoạt...' : t.desc}</span>
            </div>
            <ChevronRight size={16} className="pm-utils-chevron" style={{ color: isDrawingMode && t.id === 'draw' ? '#F97316' : '' }} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default MapUtilities;
