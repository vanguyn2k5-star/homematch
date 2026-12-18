import React, { useEffect } from 'react';
import DashboardHeader from '../../components/DashboardHeader/DashboardHeader';
import DashboardSidebar from '../Dashboard/components/DashboardSidebar';
import NotificationsMain from './components/NotificationsMain';
import NotificationsRight from './components/NotificationsRight';
import './Notifications.css';

const Notifications = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="db-page">
      <DashboardHeader />
      
      <div className="db-body notif-body">
        <DashboardSidebar />
        <NotificationsMain />
        <NotificationsRight />
      </div>
    </div>
  );
};

export default Notifications;
