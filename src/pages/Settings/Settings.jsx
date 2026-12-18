import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { SettingsProvider } from '../../context/SettingsContext';
import DashboardHeader from '../../components/DashboardHeader/DashboardHeader';
import DashboardSidebar from '../Dashboard/components/DashboardSidebar';
import SettingsNav from './components/SettingsNav';
import SettingsOverview from './pages/SettingsOverview';
import SettingsAccount from './pages/SettingsAccount';
import SettingsProfile from './pages/SettingsProfile';
import SettingsSecurity from './pages/SettingsSecurity';
import SettingsNotifications from './pages/SettingsNotifications';
import SettingsPrivacy from './pages/SettingsPrivacy';
import SettingsAppearance from './pages/SettingsAppearance';
import SettingsLanguage from './pages/SettingsLanguage';
import SettingsPayments from './pages/SettingsPayments';
import SettingsAddresses from './pages/SettingsAddresses';
import SettingsConnections from './pages/SettingsConnections';
import SettingsSessions from './pages/SettingsSessions';
import SettingsData from './pages/SettingsData';
import SettingsDeleteAccount from './pages/SettingsDeleteAccount';
import SettingsToast from './components/SettingsToast';
import './Settings.css';

const Settings = () => {
  return (
    <div className="db-page">
      <DashboardHeader />
      <div className="db-body set-body">
          <DashboardSidebar />
          <div className="set-layout">
            <SettingsNav />
            <div className="set-content">
              <Routes>
                <Route index element={<SettingsOverview />} />
                <Route path="tai-khoan" element={<SettingsAccount />} />
                <Route path="ho-so" element={<SettingsProfile />} />
                <Route path="bao-mat" element={<SettingsSecurity />} />
                <Route path="thong-bao" element={<SettingsNotifications />} />
                <Route path="quyen-rieng-tu" element={<SettingsPrivacy />} />
                <Route path="giao-dien" element={<SettingsAppearance />} />
                <Route path="ngon-ngu" element={<SettingsLanguage />} />
                <Route path="thanh-toan" element={<SettingsPayments />} />
                <Route path="dia-chi" element={<SettingsAddresses />} />
                <Route path="tai-khoan-lien-ket" element={<SettingsConnections />} />
                <Route path="thiet-bi" element={<SettingsSessions />} />
                <Route path="du-lieu" element={<SettingsData />} />
                <Route path="xoa-tai-khoan" element={<SettingsDeleteAccount />} />
                <Route path="*" element={<div className="set-page"><div className="set-card" style={{padding: '40px', textAlign: 'center'}}><h3 style={{color: '#1E293B'}}>Trang không tồn tại</h3><p style={{color: '#64748B', marginTop: '8px'}}>Trang cài đặt bạn tìm kiếm không tồn tại.</p></div></div>} />
              </Routes>
            </div>
          </div>
        </div>
      <SettingsToast />
    </div>
  );
};

export default Settings;
