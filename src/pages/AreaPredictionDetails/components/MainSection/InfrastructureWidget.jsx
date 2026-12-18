import React from 'react';
import { Route, Train, MapPin, Plane, TrendingUp, Map } from 'lucide-react';
import { useAreaPrediction } from '../../AreaPredictionDetails';
import './InfrastructureWidget.css';

const InfrastructureWidget = () => {
  const prediction = useAreaPrediction();
  if (!prediction) return null;

  const infra = prediction.infrastructureProjects || [];

  const handleViewOnMap = (e) => {
    e.preventDefault();
    const mapElement = document.querySelector('.amw-map-container-modern');
    if (mapElement) {
      mapElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      // Add a subtle highlight effect
      mapElement.style.boxShadow = '0 0 0 4px rgba(99, 102, 241, 0.4), 0 12px 24px rgba(0,0,0,0.1)';
      setTimeout(() => {
        mapElement.style.boxShadow = '';
      }, 1500);
    }
  };

  return (
    <div className="apd-block">
      <div className="apd-block-header">
        <h3>Hạ tầng & kết nối</h3>
        <button className="iw-btn-map" onClick={handleViewOnMap}>
          <Map size={14} /> Xem trên bản đồ
        </button>
      </div>
      
      <div className="iw-grid-modern">
        {infra.map((item, idx) => {
          let Icon = Route;
          let color = 'purple';
          
          if (item.name.toLowerCase().includes('metro')) { Icon = Train; color = 'blue'; }
          else if (item.name.toLowerCase().includes('cầu') || item.name.toLowerCase().includes('nút giao')) { Icon = MapPin; color = 'orange'; }
          else if (item.name.toLowerCase().includes('sân bay')) { Icon = Plane; color = 'teal'; }

          let statusClass = 'info';
          if (item.status.toLowerCase().includes('hoàn thành')) statusClass = 'success';
          else if (item.status.toLowerCase().includes('thi công')) statusClass = 'warning';

          let impactClass = 'medium';
          if (item.impact.toLowerCase().includes('rất cao')) impactClass = 'high';
          else if (item.impact.toLowerCase().includes('thấp')) impactClass = 'low';

          return (
            <div className="iw-card-modern" key={item.id || idx}>
              <div className={`iw-icon-wrapper-modern ${color}`}>
                <Icon size={20} />
              </div>
              <div className="iw-info-modern">
                <h4>{item.name}</h4>
                <div className={`iw-badge-status ${statusClass}`}>{item.status}</div>
                <div className="iw-impact">
                  <TrendingUp size={14} /> Tác động: <span className={`iw-impact-val ${impactClass}`}>{item.impact}</span>
                </div>
              </div>
            </div>
          );
        })}
        {infra.length === 0 && (
          <div style={{ color: '#64748B', fontStyle: 'italic', padding: '10px 0' }}>Không có dữ liệu hạ tầng.</div>
        )}
      </div>
    </div>
  );
};

export default InfrastructureWidget;
