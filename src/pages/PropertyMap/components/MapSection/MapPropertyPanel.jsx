import React from 'react';
import { Heart, MapPin, Maximize, Layers, BedDouble, Car, GraduationCap, ShoppingCart, Hospital, Train, ChevronLeft, X } from 'lucide-react';
import { useMapContext } from '../../context/MapContext';
import { useNavigate } from 'react-router-dom';
import './MapPropertyPanel.css';
import { useAppContext } from '../../../../context/AppContext';
import Panorama360Viewer from '../../../DesignDetails/components/MainContent/Panorama360Viewer';

const MapPropertyPanel = () => {
  const { selectedProperty, setSelectedPropertyId, filteredProperties, mapState, setMapState } = useMapContext();
  const { favorites, toggleFavorite } = useAppContext();
  const navigate = useNavigate();

  if (mapState.show360 && selectedProperty) {
    return (
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 99999, background: '#000' }}>
        <button 
          onClick={() => setMapState(prev => ({ ...prev, show360: false }))}
          style={{ position: 'absolute', top: 20, right: 20, zIndex: 100000, background: 'rgba(0,0,0,0.5)', color: 'white', border: 'none', borderRadius: '50%', width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
        >
          <X size={24} />
        </button>
        <Panorama360Viewer design={selectedProperty} onClose={() => setMapState(prev => ({ ...prev, show360: false }))} />
      </div>
    );
  }

  if (!selectedProperty) {
    return (
      <div className="pm-panel" style={{ padding: '16px', gap: '16px' }}>
        <h3 className="pm-panel-title">Danh sách ({filteredProperties.length})</h3>
        {filteredProperties.length === 0 ? (
          <p style={{ color: '#64748b', fontSize: '14px', textAlign: 'center', marginTop: '20px' }}>Không tìm thấy bất động sản phù hợp.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {filteredProperties.map(prop => (
              <div 
                key={prop.id} 
                className="pm-panel-list-item"
                style={{ border: '1px solid #E2E8F0', borderRadius: '8px', cursor: 'pointer', overflow: 'hidden', display: 'flex', flexDirection: 'column', transition: 'box-shadow 0.2s' }}
                onClick={() => {
                  setSelectedPropertyId(prop.id);
                  setMapState(prev => ({...prev, center: [prop.location.latitude, prop.location.longitude], zoom: 15}));
                }}
                onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)'}
                onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
              >
                <img src={prop.thumbnail} alt={prop.title} style={{ width: '100%', height: '120px', objectFit: 'cover' }} />
                <div style={{ padding: '12px' }}>
                  <h4 style={{ margin: '0 0 4px 0', fontSize: '14px', fontWeight: '600' }}>{prop.title}</h4>
                  <p style={{ margin: '0 0 8px 0', color: '#f97316', fontWeight: 'bold' }}>{prop.priceFormatted}</p>
                  <p style={{ margin: 0, fontSize: '12px', color: '#64748b', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <MapPin size={12} /> {prop.location.district || prop.location.address}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  const isFav = favorites?.some(f => String(f.id) === String(selectedProperty.originalId));

  const handleFavorite = (e) => {
    e.stopPropagation();
    if (toggleFavorite) toggleFavorite({
      id: selectedProperty.originalId,
      title: selectedProperty.title,
      price: selectedProperty.priceFormatted,
      location: selectedProperty.location.address,
      img: selectedProperty.thumbnail
    });
  };

  return (
    <div className="pm-panel">
      {/* Back button */}
      <button 
        style={{ position: 'absolute', top: '12px', left: '12px', zIndex: 10, background: 'rgba(255,255,255,0.9)', border: 'none', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}
        onClick={() => setSelectedPropertyId(null)}
      >
        <ChevronLeft size={20} />
      </button>

      {/* Property Image */}
      <div className="pm-panel-img-wrap">
        <img src={selectedProperty.thumbnail} alt={selectedProperty.title} />
        {selectedProperty.featured && <div className="pm-panel-badge" style={{ left: '50px' }}>Nổi bật</div>}
        <button 
          className="pm-panel-fav" 
          onClick={handleFavorite}
          style={{ color: isFav ? '#ef4444' : '#64748B' }}
        >
          <Heart size={16} fill={isFav ? '#ef4444' : 'none'} />
        </button>
      </div>

      {/* Property Info */}
      <div className="pm-panel-body">
        <h3 className="pm-panel-title">{selectedProperty.title}</h3>
        <div className="pm-panel-loc">
          <MapPin size={14} /> {selectedProperty.location.address}
        </div>

        {/* Specs Row */}
        <div className="pm-panel-specs">
          {selectedProperty.area && (
            <div className="pm-panel-spec">
              <Maximize size={14} />
              <span>{selectedProperty.area}m²</span>
            </div>
          )}
          {selectedProperty.type === 'house' && selectedProperty.bedrooms && (
            <div className="pm-panel-spec">
              <BedDouble size={14} />
              <span>{selectedProperty.bedrooms} PN</span>
            </div>
          )}
        </div>

        {/* Price */}
        <div className="pm-panel-price-row">
          <span className="pm-panel-price">{selectedProperty.priceFormatted}</span>
        </div>

        {/* CTA Button */}
        <button 
          className="pm-panel-btn-detail" 
          onClick={(e) => { 
            e.preventDefault(); 
            const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); 
            navigate(selectedProperty.propertyUrl);
          }}
        >
          Xem chi tiết
        </button>
        {selectedProperty.virtualTour?.enabled && (
           <button 
             className="pm-panel-btn-detail" 
             style={{ marginTop: '8px', background: '#f59e0b', color: 'white' }}
             onClick={() => setMapState(prev => ({ ...prev, show360: true }))}
           >
             Xem 360°
           </button>
        )}

        {/* Nearby Section */}
        <div className="pm-panel-nearby">
          <div className="pm-panel-nearby-title">Lân cận</div>
          <div className="pm-panel-nearby-grid">
            <div className="pm-panel-nb-item" onClick={() => alert('Đang tìm Trường học lân cận... (Chức năng mô phỏng)')} style={{cursor: 'pointer'}}>
              <div className="pm-panel-nb-icon"><GraduationCap size={18} /></div>
              <span className="pm-panel-nb-name">Trường học</span>
              <span className="pm-panel-nb-dist">300m</span>
            </div>
            <div className="pm-panel-nb-item" onClick={() => alert('Đang tìm Chợ lân cận... (Chức năng mô phỏng)')} style={{cursor: 'pointer'}}>
              <div className="pm-panel-nb-icon"><ShoppingCart size={18} /></div>
              <span className="pm-panel-nb-name">Chợ</span>
              <span className="pm-panel-nb-dist">450m</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapPropertyPanel;
