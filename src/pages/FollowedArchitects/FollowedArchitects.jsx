import React, { useEffect, useState } from 'react';
import DashboardHeader from '../../components/DashboardHeader/DashboardHeader';
import DashboardSidebar from '../Dashboard/components/DashboardSidebar';
import FollowedArchitectsMain from './components/FollowedArchitectsMain';
import FollowedArchitectsRight from './components/FollowedArchitectsRight';
import './FollowedArchitects.css';

const FollowedArchitects = () => {
  const [filters, setFilters] = useState({
    search: '',
    style: '',
    location: '',
    experience: '',
    minRating: '',
    priceRange: '',
    availableOnly: true
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="db-page">
      <DashboardHeader />
      
      <div className="db-body fa-body">
        <DashboardSidebar />
        <FollowedArchitectsMain filters={filters} onFiltersChange={setFilters} />
        <FollowedArchitectsRight filters={filters} onFiltersChange={setFilters} />
      </div>
    </div>
  );
};

export default FollowedArchitects;
