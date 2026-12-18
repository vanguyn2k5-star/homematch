import React, { useEffect } from 'react';
import DashboardHeader from '../../components/DashboardHeader/DashboardHeader';
import DashboardSidebar from '../Dashboard/components/DashboardSidebar';
import RecentlyViewedMain from './components/RecentlyViewedMain';
import RecentlyViewedRight from './components/RecentlyViewedRight';
import '../Favorites/Favorites.css';

const RecentlyViewed = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="db-page">
      <DashboardHeader />
      
      <div className="db-body fav-body">
        <DashboardSidebar />
        <RecentlyViewedMain />
        <RecentlyViewedRight />
      </div>
    </div>
  );
};

export default RecentlyViewed;
