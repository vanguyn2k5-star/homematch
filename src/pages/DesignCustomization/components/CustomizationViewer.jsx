import React, { useState } from 'react';
import { Sun, Scan, Expand, Undo2, Redo2, RotateCcw } from 'lucide-react';
import { useCustomization } from '../context/CustomizationContext';
import Panorama360Viewer from '../../DesignDetails/components/MainContent/Panorama360Viewer';
import './CustomizationViewer.css';

const CustomizationViewer = () => {
  const { design, config, undo, redo, reset, canUndo, canRedo, addToast } = useCustomization();
  const [activeThumb, setActiveThumb] = useState(0);
  const [viewMode, setViewMode] = useState('3D');
  const [show360, setShow360] = useState(false);

  const has360 = design?.virtualTour?.enabled === true;
  const images = design?.previews || [design?.img || '/images/thiet-ke/design-1.jpg'];
  const mainImg = images[activeThumb] || images[0];

  // Helper to slightly alter image based on config to show "interactivity" safely
  const getFilterStyle = () => {
    let filter = 'none';
    if (config.primaryColor === '#777D84') filter = 'grayscale(20%) brightness(95%)';
    if (config.primaryColor === '#DECDBA') filter = 'sepia(30%) brightness(105%)';
    if (config.facadeMaterial === 'wood') filter = 'sepia(10%) contrast(110%)';
    return filter;
  };

  const handleReset = (e) => {
    e.preventDefault();
    reset();
    addToast({
      title: 'Khôi phục cấu hình',
      message: 'Đã đưa tất cả thông số về trạng thái ban đầu của bản thiết kế.',
      type: 'info'
    });
  };

  if (show360 && has360) {
    return (
      <div className="cv-card" style={{ padding: 0, overflow: 'hidden' }}>
        <Panorama360Viewer design={design} onClose={() => setShow360(false)} />
      </div>
    );
  }

  return (
    <div className="cv-card">
      <div className="cv-header">
        <h3 className="cv-title">Xem trước thiết kế</h3>
        <div className="cv-toggle">
          <button className={`cv-toggle-btn ${viewMode === '2D' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); setViewMode('2D'); }}>2D</button>
          <button className={`cv-toggle-btn ${viewMode === '3D' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); setViewMode('3D'); }}>3D</button>
        </div>
      </div>

      {/* Main Viewer */}
      <div className="cv-viewer">
        <img 
          src={viewMode === '2D' ? (design?.floorPlans?.[0]?.img || '/images/thiet-ke/floorplan/modern-024-1.jpg') : mainImg} 
          alt="Preview" 
          className="cv-viewer-img" 
          style={{ filter: viewMode === '3D' ? getFilterStyle() : 'none', transition: 'filter 0.3s ease' }} 
        />

        {/* Floating Toolbar – Left (Undo / Redo / Reset) */}
        <div className="cv-float-left">
          <button 
            className={`cv-float-btn ${canUndo ? '' : 'disabled'}`} 
            onClick={(e) => { e.preventDefault(); if (canUndo) undo(); }}
            style={{ opacity: canUndo ? 1 : 0.5, cursor: canUndo ? 'pointer' : 'not-allowed' }}
          >
            <Undo2 size={16} />
            <span>Hoàn tác</span>
          </button>
          <button 
            className={`cv-float-btn ${canRedo ? '' : 'disabled'}`} 
            onClick={(e) => { e.preventDefault(); if (canRedo) redo(); }}
            style={{ opacity: canRedo ? 1 : 0.5, cursor: canRedo ? 'pointer' : 'not-allowed' }}
          >
            <Redo2 size={16} />
            <span>Làm lại</span>
          </button>
          <button className="cv-float-btn" onClick={handleReset}>
            <RotateCcw size={16} />
            <span>Khôi phục</span>
          </button>
        </div>

        {/* Floating Toolbar – Bottom Right */}
        <div className="cv-float-br">
          <button 
            className="cv-icon-btn" 
            title="Mô phỏng ánh sáng"
            onClick={() => addToast({
              title: 'Mô phỏng ánh sáng',
              message: 'Tính năng mô phỏng ánh sáng mặt trời tự nhiên đang được xử lý trong bản phối.',
              type: 'info'
            })}
          >
            <Sun size={15} />
          </button>
          {has360 && (
            <button 
              className="cv-icon-btn" 
              title="Xem toàn cảnh 360°"
              onClick={() => setShow360(true)}
            >
              <Scan size={15} />
            </button>
          )}
          <button className="cv-icon-btn" title="Toàn màn hình" onClick={() => { const el = document.querySelector('.cv-viewer'); if (el) { if (document.fullscreenElement) { document.exitFullscreen(); } else { el.requestFullscreen(); } } }}><Expand size={15} /></button>
        </div>
      </div>

      {/* Thumbnails */}
      <div className="cv-thumbs">
        {images.map((img, idx) => (
          <div 
            key={idx} 
            className={`cv-thumb ${activeThumb === idx ? 'active' : ''}`}
            onClick={() => setActiveThumb(idx)}
          >
            <img src={img} alt={`Góc nhìn ${idx + 1}`} />
            <span>Góc {idx + 1}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CustomizationViewer;
