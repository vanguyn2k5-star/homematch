import React from 'react';
import './Architects.css';
import ArchitectsHero from './components/ArchitectsHero';
import ArchitectsStats from './components/ArchitectsStats';
import ArchitectsSidebar from './components/ArchitectsSidebar';
import ArchitectList from './components/ArchitectList';
import ArchitectWidgets from './components/ArchitectWidgets';
import ArchitectsStyles from './components/ArchitectsStyles';
import ArchitectsFeatures from './components/ArchitectsFeatures';

const Architects = () => {
  return (
    <div className="architects-page">
      <ArchitectsHero />
      <ArchitectsStats />
      
      <div className="container">
        <div className="architects-layout">
          <div className="architects-sidebar-column" style={{ marginLeft: '-48px' }}>
            <ArchitectsSidebar />
          </div>
          
          <div className="architects-main-column">
            <ArchitectList />
          </div>
          
          <div className="architects-widgets-column" style={{ marginRight: '-48px' }}>
            <ArchitectWidgets />
          </div>
        </div>
      </div>
      
      <ArchitectsStyles />
      <ArchitectsFeatures />
    </div>
  );
};

export default Architects;
