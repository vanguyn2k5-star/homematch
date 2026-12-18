import React, { useEffect } from 'react';
import DashboardHeader from '../../components/DashboardHeader/DashboardHeader';
import CheckoutFailureMain from './components/CheckoutFailureMain';
import './CheckoutFailure.css';

const CheckoutFailure = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="checkout-failure-page">
      <DashboardHeader />
      <CheckoutFailureMain />
    </div>
  );
};

export default CheckoutFailure;
