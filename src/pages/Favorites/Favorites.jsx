import React, { useEffect } from 'react';
import DashboardHeader from '../../components/DashboardHeader/DashboardHeader';
import DashboardSidebar from '../Dashboard/components/DashboardSidebar';
import FavoritesMain from './components/FavoritesMain';
import FavoritesRight from './components/FavoritesRight';
import './Favorites.css';

const Favorites = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="db-page">
      <DashboardHeader />
      
      <div className="db-body fav-body">
        <DashboardSidebar />
        <FavoritesMain />
        <FavoritesRight />
      </div>
    </div>
  );
};

export default Favorites;
