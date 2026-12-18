import React from 'react';
import { ChevronRight, BookOpen, Bookmark, Edit3, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useMapContext } from '../../context/MapContext';
import './MapHeader.css';

const MapHeader = () => {
  const navigate = useNavigate();
  const { isDrawingMode, setIsDrawingMode, setDrawnPolygon } = useMapContext();

  const handleGuideClick = (e) => {
    e.preventDefault();
    const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150);
    navigate('/dashboard/tro-giup');
  };

  const handleSaveSearchClick = (e) => {
    e.preventDefault();
    const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150);
    setTimeout(() => {
      alert("Thành công: Đã lưu bộ lọc tìm kiếm hiện tại vào danh sách theo dõi!");
    }, 200);
  };

  const handleDrawMapClick = (e) => {
    e.preventDefault();
    const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150);
    setTimeout(() => {
      if (isDrawingMode) {
        setIsDrawingMode(false);
        setDrawnPolygon([]);
      } else {
        setIsDrawingMode(true);
        setDrawnPolygon([]);
        window.scrollBy({ top: 300, behavior: 'smooth' });
      }
    }, 200);
  };

  return (
    <div className="pm-hd">
      {/* Breadcrumb */}
      <div className="pm-hd-bread">
        <Link to="/">Trang chủ</Link>
        <ChevronRight size={14} />
        <span>Bản đồ bất động sản</span>
      </div>

      <div className="pm-hd-row">
        <div className="pm-hd-left">
          <h1 className="pm-hd-title">Bản đồ bất động sản</h1>
          <p className="pm-hd-sub">Khám phá nhà và đất đang bán trên bản đồ. Tìm vị trí phù hợp nhất với bạn.</p>
        </div>
        
        <div className="pm-hd-actions">
          <button className="pm-hd-btn outline" onClick={handleGuideClick}>
            <BookOpen size={15} /> Hướng dẫn sử dụng
          </button>
          <button className="pm-hd-btn outline" onClick={handleSaveSearchClick}>
            <Bookmark size={15} /> Lưu tìm kiếm
          </button>
          <button className={`pm-hd-btn ${isDrawingMode ? 'active' : 'primary'}`} onClick={handleDrawMapClick} style={{ backgroundColor: isDrawingMode ? '#EF4444' : '' }}>
            {isDrawingMode ? <X size={15} /> : <Edit3 size={15} />}
            {isDrawingMode ? 'Hủy vẽ vùng' : 'Vẽ vùng tìm kiếm'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MapHeader;
