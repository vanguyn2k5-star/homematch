import React from 'react';
import './FindMyHome.css';
import FindMyHomeHero from './components/FindMyHomeHero';
import ProcessStepper from './components/ProcessStepper';
import RequirementForm from './components/RequirementForm';
import AIResultsPanel from './components/AIResultsPanel';

const FindMyHome = () => {
  return (
    <div className="find-my-home-page">
      <FindMyHomeHero />
      <div className="fmh-container">
        <ProcessStepper />
        <div className="fmh-main-content">
          <div className="fmh-left-column">
            <RequirementForm />
          </div>
          <div className="fmh-right-column">
            <AIResultsPanel />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FindMyHome;
