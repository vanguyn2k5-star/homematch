import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardHeader from '../../components/DashboardHeader/DashboardHeader';
import ExploreSidebar from '../ExploreArea/components/ExploreSidebar';
import JourneyHero from './components/JourneyHero';
import JourneyUserInfo from './components/JourneyUserInfo';
import JourneyStepsDetail from './components/JourneyTimeline';
import JourneyOverview from './components/JourneyOverview';
import NextActionBox from './components/NextActionBox';
import PersonalizeRoute from './components/PersonalizeRoute';
import JourneyAIAssistant from './components/JourneyAIAssistant';
import JourneyQuote from './components/JourneyQuote';
import JourneyBottomPromo from './components/JourneyBottomPromo';
import { getJourney } from '../../services/journeyService';
import './MyJourney.css';

const MyJourney = () => {
  const navigate = useNavigate();
  const [journey, setJourney] = useState({ events: [], summary: {}, nextAction: null, pagination: {} });
  const [journeyState, setJourneyState] = useState('loading');
  const [journeyError, setJourneyError] = useState('');
  const [journeyType, setJourneyType] = useState('');

  const loadJourney = async (type = journeyType) => {
    setJourneyState('loading');
    setJourneyError('');
    try {
      const data = await getJourney({ type });
      setJourney(data);
      setJourneyState('ready');
    } catch (error) {
      setJourneyState(error.code === 'AUTH_REQUIRED' ? 'auth' : 'error');
      setJourneyError(error.message);
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    loadJourney();
  }, []);

  return (
    <div className="mj-page">
      <DashboardHeader />
      <div className="mj-body">
        <ExploreSidebar />
        <main className="mj-main">
          <div className="mj-content-wrapper">
            <JourneyHero summary={journey.summary} loading={journeyState === 'loading'} />

            {journeyState === 'error' || journeyState === 'auth' ? (
              <div className="mj-data-state">
                <p>{journeyError}</p>
                <button type="button" onClick={() => journeyState === 'auth' ? navigate('/dang-nhap') : loadJourney()}>{journeyState === 'auth' ? 'Đăng nhập' : 'Thử lại'}</button>
              </div>
            ) : null}
            
            <div className="mj-grid-container">
              {/* Left Column - Main Content */}
              <div className="mj-col-main">
                <JourneyUserInfo summary={journey.summary} loading={journeyState === 'loading'} />
                <JourneyStepsDetail events={journey.events} loading={journeyState === 'loading'} />
              </div>

              {/* Right Column - Sidebar */}
              <div className="mj-col-side">
                <JourneyOverview summary={journey.summary} events={journey.events} loading={journeyState === 'loading'} />
                <NextActionBox nextAction={journey.nextAction} />
                <PersonalizeRoute />
                <JourneyAIAssistant />
                <JourneyQuote />
              </div>
            </div>

            <div className="mj-filter-row" role="tablist" aria-label="Lọc hành trình">
              {[[ '', 'Tất cả' ], [ 'property', 'Bất động sản' ], [ 'design', 'Thiết kế' ], [ 'architect', 'Kiến trúc sư' ], [ 'consultation', 'Tư vấn' ], [ 'order', 'Đơn hàng' ], [ 'project', 'Dự án' ]].map(([type, label]) => (
                <button key={type || 'all'} type="button" className={journeyType === type ? 'active' : ''} onClick={() => { setJourneyType(type); loadJourney(type); }}>{label}</button>
              ))}
            </div>

            <JourneyBottomPromo />
          </div>
        </main>
      </div>
    </div>
  );
};

export default MyJourney;
