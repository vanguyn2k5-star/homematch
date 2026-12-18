import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardSidebar from './components/DashboardSidebar';
import DashboardMain from './components/DashboardMain';
import DashboardRight from './components/DashboardRight';
import DashboardHeader from '../../components/DashboardHeader/DashboardHeader';
import { useAppContext } from '../../context/AppContext';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAppContext();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/dang-nhap?redirect=/dashboard');
    }
  }, [user, navigate]);

  if (!user) return null;

  return (
    <div className="db-page">
      <DashboardHeader />

      {/* Body Layout */}
      <div className="db-body">
        <DashboardSidebar />
        <DashboardMain />
        <DashboardRight />
      </div>
    </div>
  );
};

export default Dashboard;
