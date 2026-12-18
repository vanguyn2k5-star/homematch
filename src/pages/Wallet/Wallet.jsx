import React, { useEffect } from 'react';
import DashboardHeader from '../../components/DashboardHeader/DashboardHeader';
import DashboardSidebar from '../Dashboard/components/DashboardSidebar';
import WalletContent from './components/WalletContent';
import './Wallet.css';

const Wallet = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="wallet-page">
      <DashboardHeader />
      <div className="wallet-body">
        <DashboardSidebar />
        <WalletContent />
      </div>
    </div>
  );
};

export default Wallet;
