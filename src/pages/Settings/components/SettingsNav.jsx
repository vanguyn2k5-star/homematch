import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutGrid, User, UserCircle, ShieldCheck, Bell, Eye,
  Monitor, Globe, CreditCard, MapPin, Link2, MonitorSmartphone,
  Database, Trash2
} from 'lucide-react';
import { useTranslation } from '../../../context/TranslationContext';
import './SettingsNav.css';

const SettingsNav = () => {
  const location = useLocation();
  const basePath = '/dashboard/cai-dat';
  const { t } = useTranslation();

  const navItems = [
    { icon: LayoutGrid, label: t('Tổng quan'), path: '' },
    { icon: User, label: t('Tài khoản'), path: 'tai-khoan' },
    { icon: UserCircle, label: t('Hồ sơ cá nhân'), path: 'ho-so' },
    { icon: ShieldCheck, label: t('Bảo mật'), path: 'bao-mat' },
    { icon: Bell, label: t('Thông báo'), path: 'thong-bao' },
    { icon: Eye, label: t('Quyền riêng tư'), path: 'quyen-rieng-tu' },
    { icon: Monitor, label: t('Giao diện'), path: 'giao-dien' },
    { icon: Globe, label: t('Ngôn ngữ & Khu vực'), path: 'ngon-ngu' },
    { icon: CreditCard, label: t('Thanh toán'), path: 'thanh-toan' },
    { icon: MapPin, label: t('Địa chỉ'), path: 'dia-chi' },
    { icon: Link2, label: t('Tài khoản liên kết'), path: 'tai-khoan-lien-ket' },
    { icon: MonitorSmartphone, label: t('Thiết bị & Phiên'), path: 'thiet-bi' },
    { icon: Database, label: t('Dữ liệu'), path: 'du-lieu' },
    { icon: Trash2, label: t('Xóa tài khoản'), path: 'xoa-tai-khoan', danger: true },
  ];

  return (
    <nav className="sn-nav">
      <div className="sn-header">
        <h2 className="sn-title">{t('Cài đặt')}</h2>
      </div>
      <div className="sn-list">
        {navItems.map((item) => {
          const Icon = item.icon;
          const fullPath = item.path ? `${basePath}/${item.path}` : basePath;
          const isActive = location.pathname === fullPath || 
            (item.path === '' && location.pathname === basePath);

          return (
            <NavLink
              key={item.path}
              to={fullPath}
              className={`sn-item ${isActive ? 'active' : ''} ${item.danger ? 'danger' : ''}`}
              end={item.path === ''}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};

export default SettingsNav;
