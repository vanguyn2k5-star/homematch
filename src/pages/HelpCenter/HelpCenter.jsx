import React, { useEffect } from 'react';
import DashboardHeader from '../../components/DashboardHeader/DashboardHeader';
import DashboardSidebar from '../Dashboard/components/DashboardSidebar';
import HelpCenterMain from './components/HelpCenterMain';
import './HelpCenter.css';

const HelpCenter = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="db-page">
      <DashboardHeader />
      
      <div className="db-body hc-body">
        <DashboardSidebar />
        <HelpCenterMain />
      </div>
    </div>
  );
};

export default HelpCenter;
