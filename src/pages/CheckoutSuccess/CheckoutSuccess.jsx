import React, { useEffect } from 'react';
import DashboardHeader from '../../components/DashboardHeader/DashboardHeader';
import DashboardSidebar from '../Dashboard/components/DashboardSidebar';
import CheckoutSuccessMain from './components/CheckoutSuccessMain';
import './CheckoutSuccess.css';

const CheckoutSuccess = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="cs-page">
      <DashboardHeader />
      <div className="cs-body">
        <DashboardSidebar />
        <CheckoutSuccessMain />
      </div>
    </div>
  );
};

export default CheckoutSuccess;
