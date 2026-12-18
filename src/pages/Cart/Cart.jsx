import React from 'react';
import CartSidebar from './components/CartSidebar';
import CartMain from './components/CartMain';
import CartRight from './components/CartRight';
import DashboardHeader from '../../components/DashboardHeader/DashboardHeader';
import './Cart.css';

const Cart = () => {
  return (
    <div className="c-page">
      <DashboardHeader />

      {/* Body Layout */}
      <div className="c-body">
        <CartSidebar />
        <CartMain />
        <CartRight />
      </div>
    </div>
  );
};

export default Cart;
