import React, { useEffect } from 'react';
import './PropertyMap.css';
import { MapProvider } from './context/MapContext';

// Components
import MapHeader from './components/MapHeader/MapHeader';
import MapSidebar from './components/MapSection/MapSidebar';
import MapView from './components/MapSection/MapView';
import MapPropertyPanel from './components/MapSection/MapPropertyPanel';
import RecommendedProperties from './components/LowerSection/RecommendedProperties';
import FeaturedProjectsMap from './components/LowerSection/FeaturedProjectsMap';
import PopularAreas from './components/LowerSection/PopularAreas';
import MapUtilities from './components/LowerSection/MapUtilities';
import MapAIBanner from './components/LowerSection/MapAIBanner';

const PropertyMap = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <MapProvider>
      <div className="pm-page">
        <div className="pm-container">
          
          <MapHeader />

        {/* Map Section: 3-column (Sidebar | Map | PropertyPanel) */}
        <div className="pm-map-section">
          <MapSidebar />
          <MapView />
          <MapPropertyPanel />
        </div>

        {/* Lower Section */}
        <div className="pm-lower-section">
          <div className="pm-lower-main">
            <RecommendedProperties />
            <FeaturedProjectsMap />
          </div>
          <div className="pm-lower-sidebar">
            <PopularAreas />
            <MapUtilities />
          </div>
        </div>

        {/* AI Banner */}
        <MapAIBanner />
        </div>
      </div>
    </MapProvider>
  );
};

export default PropertyMap;
