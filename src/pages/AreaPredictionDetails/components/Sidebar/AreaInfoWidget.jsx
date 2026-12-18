import React from 'react';
import { MapPin, Maximize, Users, Target, LayoutGrid, Sparkles } from 'lucide-react';
import { useAreaPrediction } from '../../AreaPredictionDetails';
import './AreaInfoWidget.css';

const AreaInfoWidget = () => {
  const prediction = useAreaPrediction();
  
  if (!prediction) return null;
  const areaInfo = prediction.areaInfo || {};

  const infoItems = [
    { label: 'Vị trí', value: areaInfo.location || `${prediction.name}, ${prediction.city}`, icon: MapPin, color: 'blue' },
    { label: 'Diện tích', value: areaInfo.size || 'Đang cập nhật', icon: Maximize, color: 'purple' },
    { label: 'Dân số', value: areaInfo.population || 'Đang cập nhật', icon: Users, color: 'orange' },
    { label: 'Mật độ', value: areaInfo.density || 'Đang cập nhật', icon: Target, color: 'red' },
    { label: 'Loại hình', value: areaInfo.developmentType || 'Khu dân cư', icon: LayoutGrid, color: 'teal' },
  ];

  return (
    <div className="apd-block">
      <div className="apd-block-header">
        <h3 className="aiw-title-modern">Thông tin khu vực</h3>
      </div>
      
      <div className="aiw-grid-modern">
        {infoItems.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div className="aiw-card-modern" key={idx}>
              <div className={`aiw-icon-wrapper ${item.color}`}>
                <Icon size={16} />
              </div>
              <div className="aiw-content-modern">
                <span className="aiw-label-modern">{item.label}</span>
                <span className="aiw-val-modern">{item.value}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="aiw-highlight-modern">
        <div className="aiw-highlight-icon"><Sparkles size={16} color="#8B5CF6"/></div>
        <div className="aiw-highlight-text">
          <strong>Đặc điểm nổi bật:</strong> {areaInfo.highlights || 'Khu vực có sự phát triển đồng bộ về hạ tầng và dân cư.'}
        </div>
      </div>
    </div>
  );
};

export default AreaInfoWidget;
