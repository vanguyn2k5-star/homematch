import React, { useEffect } from 'react';
import DashboardHeader from '../../components/DashboardHeader/DashboardHeader';
import ExploreSidebar from '../ExploreArea/components/ExploreSidebar';
import ResultHero from './components/ResultHero';
import TopPicks from './components/TopPicks';
import OverallScore from './components/OverallScore';
import ActionPromo from './components/ActionPromo';
import MatchedAreas from './components/MatchedAreas';
import FinancialCompare from './components/FinancialCompare';
import ProposedRoadmap from './components/ProposedRoadmap';
import SidePromo from './components/SidePromo';
import BottomPromo from './components/BottomPromo';
import './PersonalizedResults.css';

const PersonalizedResults = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="personalized-results-page">
      <DashboardHeader />
      <div className="personalized-results-body">
        <ExploreSidebar />
        <main className="personalized-results-main">
          <div className="pr-content-wrapper">
            <ResultHero />
            
            <div className="pr-content-inner">
              <div className="pr-grid-container">
                <div className="pr-main-col">
                  <TopPicks />
                </div>
                <div className="pr-side-col">
                  <OverallScore />
                  <ActionPromo />
                </div>
              </div>

              <MatchedAreas />

              <div className="pr-grid-container pr-bottom-grid">
                <div className="pr-main-col">
                  <div className="pr-split-cols">
                    <FinancialCompare />
                    <ProposedRoadmap />
                  </div>
                </div>
                <div className="pr-side-col">
                  <SidePromo />
                </div>
              </div>
            </div>

            <BottomPromo />
          </div>
        </main>
      </div>
    </div>
  );
};

export default PersonalizedResults;
