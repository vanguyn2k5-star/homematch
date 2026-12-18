import React, { useEffect, useRef } from 'react';
import { Search, ChevronDown, Filter, List, Plus, Minus, Crosshair, Map as MapIcon } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents, Polygon } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useMapContext } from '../../context/MapContext';
import './MapView.css';
import { useNavigate } from 'react-router-dom';

// Custom Map bounds updater component
const MapController = () => {
  const { mapState, setMapState, selectedPropertyId } = useMapContext();
  const map = useMap();

  useEffect(() => {
    if (mapState.center) {
      map.setView(mapState.center, mapState.zoom);
    }
  }, [mapState.center, mapState.zoom]);

  useMapEvents({
    moveend: () => {
      const bounds = map.getBounds();
      setMapState(prev => ({
        ...prev,
        bounds: {
          north: bounds.getNorth(),
          south: bounds.getSouth(),
          east: bounds.getEast(),
          west: bounds.getWest()
        }
      }));
    }
  });

  return null;
};

const DrawController = () => {
  const { isDrawingMode, setDrawnPolygon, drawnPolygon } = useMapContext();
  
  useMapEvents({
    click(e) {
      if (isDrawingMode) {
        setDrawnPolygon(prev => [...prev, [e.latlng.lat, e.latlng.lng]]);
      }
    }
  });

  return null;
};

// Create custom icons based on property type and price
const createCustomIcon = (property, isSelected) => {
  const html = `
    <div class="pm-mk ${isSelected ? 'selected' : ''}" data-color="${property.type === 'house' ? 'orange' : 'green'}">
      ${property.priceFormatted ? property.priceFormatted.replace(',000,000đ', ' tỷ').replace(',000đ', ' tr') : 'Liên hệ'}
    </div>
  `;
  return L.divIcon({
    html,
    className: 'custom-leaflet-marker',
    iconSize: [60, 30],
    iconAnchor: [30, 30],
    popupAnchor: [0, -30]
  });
};


const MapView = () => {
  const { filteredProperties, selectedPropertyId, setSelectedPropertyId, filters, updateFilter, mapState, setMapState, drawnPolygon, isDrawingMode } = useMapContext();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    if (e.key === 'Enter') {
      updateFilter('query', e.target.value);
    }
  };

  const handleLocateMe = () => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(position => {
        setMapState(prev => ({
          ...prev,
          center: [position.coords.latitude, position.coords.longitude],
          zoom: 14
        }));
      });
    } else {
      alert('Trình duyệt không hỗ trợ định vị.');
    }
  };

  const mapTileUrl = mapState.mapType === 'satellite' 
    ? 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
    : 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}'; // cleaner map style

  const [showBoundary, setShowBoundary] = React.useState(true);
  const [activeDropdown, setActiveDropdown] = React.useState(null);

  // Close dropdown on outside click
  React.useEffect(() => {
    const handleClickOutside = () => setActiveDropdown(null);
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <div className="pm-map-view">
      {/* Map Background */}
      <div className="pm-map-bg" style={{ zIndex: 0 }}>
        <MapContainer 
          center={mapState.center} 
          zoom={mapState.zoom} 
          style={{ width: '100%', height: '100%', cursor: isDrawingMode ? 'crosshair' : 'grab' }}
          zoomControl={false}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors, &copy; <a href="https://www.esri.com/">Esri</a>'
            url={mapTileUrl}
          />
          <MapController />
          <DrawController />
          
          {drawnPolygon && drawnPolygon.length > 0 && (
            <Polygon positions={drawnPolygon} pathOptions={{ color: '#F97316', fillColor: '#F97316', fillOpacity: 0.2 }} />
          )}

          {showBoundary && (
            <Polygon positions={[[10.85, 106.7], [10.85, 106.8], [10.75, 106.8], [10.75, 106.7]]} pathOptions={{ color: '#3B82F6', fillColor: 'transparent', weight: 2, dashArray: '5, 10' }} />
          )}

          {filteredProperties.map(property => (
            <Marker 
              key={property.id}
              position={[property.location.latitude, property.location.longitude]}
              icon={createCustomIcon(property, selectedPropertyId === property.id)}
              eventHandlers={{
                click: () => {
                  setSelectedPropertyId(property.id);
                  setMapState(prev => ({
                    ...prev,
                    center: [property.location.latitude, property.location.longitude]
                  }));
                }
              }}
            >
              <Popup>
                <div style={{ padding: '5px', minWidth: '150px' }}>
                  <img src={property.thumbnail} alt={property.title} style={{ width: '100%', height: '100px', objectFit: 'cover', borderRadius: '4px' }} />
                  <h4 style={{ margin: '8px 0 4px', fontSize: '14px', fontWeight: 'bold' }}>{property.title}</h4>
                  <p style={{ margin: '0 0 8px', color: '#f97316', fontWeight: 'bold' }}>{property.priceFormatted}</p>
                  <button onClick={() => navigate(property.propertyUrl)} style={{ width: '100%', padding: '6px', background: '#3b82f6', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                    Xem chi tiết
                  </button>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
        {isDrawingMode && (
          <div style={{ position: 'absolute', top: 20, left: '50%', transform: 'translateX(-50%)', backgroundColor: '#1E293B', color: 'white', padding: '10px 20px', borderRadius: '30px', zIndex: 1000, boxShadow: '0 4px 6px rgba(0,0,0,0.1)', display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 500, fontSize: '14px' }}>
            <span>Click trên bản đồ để vẽ các điểm.</span>
            {drawnPolygon.length > 2 && (
              <span style={{ color: '#4ADE80', cursor: 'pointer', paddingLeft: '10px', borderLeft: '1px solid #475569' }} onClick={() => alert('Vẽ vùng thành công! (Mock filter sẽ được áp dụng)')}>Hoàn thành</span>
            )}
          </div>
        )}
      </div>

      {/* Floating Top Bar */}
      <div className="pm-map-topbar" style={{ zIndex: 1000 }}>
        <div className="pm-map-search">
          <span className="pm-map-search-icon"><Search size={16} color="#94A3B8" /></span>
          <input 
            type="text" 
            placeholder="Tìm khu vực, đường, dự án..." 
            defaultValue={filters.query}
            onKeyDown={handleSearch}
          />
        </div>
        
        <div className="pm-map-quickfilters">
          <div style={{ position: 'relative' }}>
            <button className="pm-qf-btn" onClick={(e) => { 
              e.preventDefault(); e.stopPropagation();
              const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); 
              setActiveDropdown(activeDropdown === 'type' ? null : 'type');
            }}>
              {filters.type === 'all' ? 'Loại bất động sản' : filters.type === 'house' ? 'Loại: Nhà' : 'Loại: Đất'} <ChevronDown size={14} />
            </button>
            {activeDropdown === 'type' && (
              <div className="pm-dropdown-menu">
                <div className={`pm-dropdown-item ${filters.type === 'all' ? 'active' : ''}`} onClick={() => { updateFilter('type', 'all'); setActiveDropdown(null); }}>Tất cả</div>
                <div className={`pm-dropdown-item ${filters.type === 'house' ? 'active' : ''}`} onClick={() => { updateFilter('type', 'house'); setActiveDropdown(null); }}>Nhà</div>
                <div className={`pm-dropdown-item ${filters.type === 'land' ? 'active' : ''}`} onClick={() => { updateFilter('type', 'land'); setActiveDropdown(null); }}>Đất</div>
              </div>
            )}
          </div>
          
          <div style={{ position: 'relative' }}>
            <button className="pm-qf-btn" onClick={(e) => { 
              e.preventDefault(); e.stopPropagation();
              const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); 
              setActiveDropdown(activeDropdown === 'price' ? null : 'price');
            }}>
              {(!filters.minPrice && !filters.maxPrice) ? 'Giá' : filters.maxPrice ? '< 5 Tỷ' : '> 5 Tỷ'} <ChevronDown size={14} />
            </button>
            {activeDropdown === 'price' && (
              <div className="pm-dropdown-menu">
                <div className={`pm-dropdown-item ${(!filters.minPrice && !filters.maxPrice) ? 'active' : ''}`} onClick={() => { updateFilter('minPrice', null); updateFilter('maxPrice', null); setActiveDropdown(null); }}>Tất cả mức giá</div>
                <div className={`pm-dropdown-item ${filters.maxPrice === 5000000000 ? 'active' : ''}`} onClick={() => { updateFilter('minPrice', null); updateFilter('maxPrice', 5000000000); setActiveDropdown(null); }}>Dưới 5 Tỷ</div>
                <div className={`pm-dropdown-item ${filters.minPrice === 5000000000 ? 'active' : ''}`} onClick={() => { updateFilter('maxPrice', null); updateFilter('minPrice', 5000000000); setActiveDropdown(null); }}>Trên 5 Tỷ</div>
              </div>
            )}
          </div>
          
          <div style={{ position: 'relative' }}>
            <button className="pm-qf-btn" onClick={(e) => { 
              e.preventDefault(); e.stopPropagation();
              const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); 
              setActiveDropdown(activeDropdown === 'area' ? null : 'area');
            }}>
              {(!filters.minArea && !filters.maxArea) ? 'Diện tích' : filters.maxArea ? '< 100m²' : '> 100m²'} <ChevronDown size={14} />
            </button>
            {activeDropdown === 'area' && (
              <div className="pm-dropdown-menu">
                <div className={`pm-dropdown-item ${(!filters.minArea && !filters.maxArea) ? 'active' : ''}`} onClick={() => { updateFilter('minArea', null); updateFilter('maxArea', null); setActiveDropdown(null); }}>Mọi diện tích</div>
                <div className={`pm-dropdown-item ${filters.maxArea === 100 ? 'active' : ''}`} onClick={() => { updateFilter('minArea', null); updateFilter('maxArea', 100); setActiveDropdown(null); }}>Dưới 100m²</div>
                <div className={`pm-dropdown-item ${filters.minArea === 100 ? 'active' : ''}`} onClick={() => { updateFilter('maxArea', null); updateFilter('minArea', 100); setActiveDropdown(null); }}>Trên 100m²</div>
              </div>
            )}
          </div>
          
          <button className="pm-qf-btn" onClick={(e) => { 
            e.preventDefault(); 
            const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); 
            // Reset all
            updateFilter('type', 'all');
            updateFilter('query', '');
            updateFilter('minPrice', null);
            updateFilter('maxPrice', null);
            updateFilter('minArea', null);
            updateFilter('maxArea', null);
          }}>
            <Filter size={14} /> Xóa bộ lọc
          </button>
        </div>

        <button className="pm-qf-btn pm-qf-list" onClick={(e) => { 
          e.preventDefault(); 
          const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); 
          setSelectedPropertyId(null);
        }}>
          <List size={14} /> Danh sách
        </button>
      </div>

      {/* Bottom Controls */}
      <div className="pm-map-bottom" style={{ zIndex: 1000 }}>
        <div className="pm-map-bottom-l">
          {/* Toggle */}
          <div className="pm-btm-toggle" onClick={() => setShowBoundary(!showBoundary)} style={{cursor: 'pointer'}}>
            <div className={`pm-toggle-track ${showBoundary ? 'active' : ''}`}>
              <div className="pm-toggle-knob"></div>
            </div>
            <span>Hiển thị ranh giới</span>
          </div>
          {/* Legend */}
          <div className="pm-btm-legend">
            <div className="pm-lg-item"><span className="pm-lg-dot" style={{background:'#F97316'}}></span> Nhà</div>
            <div className="pm-lg-item"><span className="pm-lg-dot" style={{background:'#10B981'}}></span> Đất</div>
          </div>
        </div>

        <div className="pm-map-bottom-r">
          <div className="pm-zoom-ctrl">
            <button onClick={() => setMapState(p => ({...p, zoom: p.zoom + 1}))}><Plus size={16} /></button>
            <div className="pm-zoom-div"></div>
            <button onClick={() => setMapState(p => ({...p, zoom: p.zoom - 1}))}><Minus size={16} /></button>
          </div>
          <button className="pm-ctrl-icon" onClick={handleLocateMe}><Crosshair size={16} /></button>
          <button className="pm-ctrl-sat" onClick={() => setMapState(p => ({...p, mapType: p.mapType === 'satellite' ? 'standard' : 'satellite'}))}>
            <MapIcon size={14} /> {mapState.mapType === 'satellite' ? 'Bản đồ' : 'Vệ tinh'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MapView;
