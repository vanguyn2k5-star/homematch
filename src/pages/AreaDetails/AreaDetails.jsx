import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import DashboardHeader from '../../components/DashboardHeader/DashboardHeader';
import ExploreSidebar from '../ExploreArea/components/ExploreSidebar';
import AreaHero from './components/AreaHero';
import AreaTabs from './components/AreaTabs';
import AreaLiveSections from './components/AreaLiveSections';
import AreaProperties from './components/AreaPropertiesLive';
import AreaBottomPromo from './components/AreaBottomPromo';
import { getAreaDetails } from '../../services/areaService';
import './AreaDetails.css';

const AreaDetails = () => {
  const { id } = useParams();
  const [areaData, setAreaData] = useState(null);
  const [state, setState] = useState('loading');
  const [error, setError] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
    setState('loading');
    getAreaDetails(id)
      .then(data => { setAreaData(data); setState('ready'); })
      .catch(err => { setError(err.message); setState('error'); });
  }, [id]);

  if (state === 'error') return <div className="area-details-page"><DashboardHeader /><div className="area-details-content-wrapper"><div className="area-data-state"><p>{error}</p><button type="button" onClick={() => window.location.reload()}>Thử lại</button></div></div></div>;

  return (
    <div className="area-details-page">
      <DashboardHeader />
      <div className="area-details-body">
        <ExploreSidebar />
        <main className="area-details-main">
          <div className="area-details-content-wrapper">
            <AreaHero areaId={id} area={areaData?.area} loading={state === 'loading'} />
            <AreaTabs />
            <div className="area-details-content-inner">
              <AreaLiveSections areaData={areaData} loading={state === 'loading'} />
              <AreaProperties areaData={areaData} loading={state === 'loading'} />
              <AreaBottomPromo />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AreaDetails;
