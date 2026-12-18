import React, { useEffect } from 'react';
import DashboardHeader from '../../components/DashboardHeader/DashboardHeader';
import DashboardSidebar from '../Dashboard/components/DashboardSidebar';
import ProfileMain from './components/ProfileMain';
import './Profile.css';

const Profile = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="db-page">
      <DashboardHeader />
      
      <div className="db-body p-body">
        <DashboardSidebar />
        <ProfileMain />
      </div>
    </div>
  );
};

export default Profile;
