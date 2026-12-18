import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import DashboardHeader from '../../components/DashboardHeader/DashboardHeader';
import ExploreSidebar from './components/ExploreSidebar';
import ExploreHero from './components/ExploreHero';
import ExploreMapSection from './components/ExploreMapLive';
import ExploreAISection from './components/ExploreAISection';
import ExploreFeatured from './components/ExploreFeaturedLive';
import ExploreBottomSection from './components/ExploreBottomClean';
import { searchAreas } from '../../services/areaService';
import './ExploreArea.css';

const ExploreArea = () => {
  const [areas, setAreas] = useState([]);
  const [areaState, setAreaState] = useState('loading');
  const [areaError, setAreaError] = useState('');
  const [searchParams] = useSearchParams();

  useEffect(() => {
    window.scrollTo(0, 0);
    searchAreas(searchParams.get('q') || '')
      .then(data => { setAreas(data); setAreaState('ready'); })
      .catch(error => { setAreaError(error.message); setAreaState('error'); });
  }, []);

  return (
    <div className="explore-page">
      <DashboardHeader />
      
      <div className="explore-body">
        <ExploreSidebar />
        
        <main className="explore-main">
          <div className="explore-content-inner">
            <ExploreHero />
            {areaState === 'error' && <div className="explore-data-state"><span>{areaError}</span><button type="button" onClick={() => window.location.reload()}>Thử lại</button></div>}
            <ExploreMapSection areas={areas} loading={areaState === 'loading'} />
            <ExploreAISection />
            <ExploreFeatured areas={areas} loading={areaState === 'loading'} />
            <ExploreBottomSection areas={areas} />
          </div>
        </main>
      </div>
    </div>
  );
};

export default ExploreArea;
