import React, { useEffect } from 'react';
import DashboardHeader from '../../components/DashboardHeader/DashboardHeader';
import DashboardSidebar from '../Dashboard/components/DashboardSidebar';
import OrdersMain from './components/OrdersMain';
import OrdersRight from './components/OrdersRight';
import './Orders.css';

const Orders = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="orders-page">
      <DashboardHeader />
      <div className="orders-body">
        <DashboardSidebar />
        <OrdersMain />
        <OrdersRight />
      </div>
    </div>
  );
};

export default Orders;
