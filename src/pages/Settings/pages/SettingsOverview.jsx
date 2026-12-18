import React from 'react';
import { Link } from 'react-router-dom';
import { User, UserCircle, ShieldCheck, Bell, Eye, Monitor, Globe, CreditCard, MapPin, Link2, MonitorSmartphone, Database, ChevronRight } from 'lucide-react';
import { useAppContext } from '../../../context/AppContext';
import { useSettings } from '../../../context/SettingsContext';
import { useTranslation } from '../../../context/TranslationContext';

const SettingsOverview = () => {
  const { user } = useAppContext();
  const { securityState, addresses, sessions } = useSettings();
  const { t } = useTranslation();

  const overviewItems = [
    { icon: User, label: t('Tài khoản'), desc: 'Email, số điện thoại, phương thức đăng nhập', path: 'tai-khoan', color: 'blue' },
    { icon: UserCircle, label: t('Hồ sơ cá nhân'), desc: 'Ảnh đại diện, tên hiển thị, giới thiệu', path: 'ho-so', color: 'purple' },
    { icon: ShieldCheck, label: t('Bảo mật'), desc: 'Mật khẩu, xác thực 2 bước, cảnh báo', path: 'bao-mat', color: 'green' },
    { icon: Bell, label: t('Thông báo'), desc: 'Quản lý cách nhận thông báo', path: 'thong-bao', color: 'orange' },
    { icon: Eye, label: t('Quyền riêng tư'), desc: 'Hiển thị hồ sơ, trạng thái online', path: 'quyen-rieng-tu', color: 'purple' },
    { icon: Monitor, label: t('Giao diện'), desc: 'Chế độ sáng, tối, theo hệ thống', path: 'giao-dien', color: 'blue' },
    { icon: Globe, label: t('Ngôn ngữ & Khu vực'), desc: 'Ngôn ngữ, múi giờ, đơn vị', path: 'ngon-ngu', color: 'green' },
    { icon: CreditCard, label: t('Thanh toán'), desc: 'Phương thức thanh toán, hóa đơn', path: 'thanh-toan', color: 'blue' },
    { icon: MapPin, label: t('Địa chỉ'), desc: 'Quản lý danh sách địa chỉ', path: 'dia-chi', color: 'orange' },
    { icon: Link2, label: t('Tài khoản liên kết'), desc: 'Google, Facebook, Apple', path: 'tai-khoan-lien-ket', color: 'purple' },
    { icon: MonitorSmartphone, label: t('Thiết bị & Phiên'), desc: 'Thiết bị đang đăng nhập', path: 'thiet-bi', color: 'blue' },
    { icon: Database, label: t('Dữ liệu'), desc: 'Xuất, quản lý dữ liệu cá nhân', path: 'du-lieu', color: 'green' },
  ];

  const getStatus = (path) => {
    switch (path) {
      case 'tai-khoan': return user?.email ? { text: 'Đã xác minh', type: 'green' } : { text: 'Chưa thiết lập', type: 'orange' };
      case 'bao-mat': return securityState.twoFactorEnabled ? { text: '2FA đang bật', type: 'green' } : { text: 'Cần nâng cấp', type: 'orange' };
      case 'dia-chi': return { text: `${addresses.length} địa chỉ`, type: 'blue' };
      case 'thiet-bi': return { text: `${sessions.length} thiết bị`, type: 'blue' };
      default: return null;
    }
  };

  return (
    <div className="set-page">
      <div className="set-page-header">
        <h1 className="set-page-title">{t('Cài đặt')}</h1>
        <p className="set-page-desc">{t('Quản lý thông tin tài khoản và tùy chỉnh trải nghiệm của bạn')}</p>
      </div>

      <div className="set-overview-grid">
        {overviewItems.map((item) => {
          const Icon = item.icon;
          const status = getStatus(item.path);
          return (
            <Link key={item.path} to={`/dashboard/cai-dat/${item.path}`} className="set-overview-card">
              <div className={`set-icon-wrap bg-${item.color}-light text-${item.color}`}>
                <Icon size={20} />
              </div>
              <div className="set-overview-info">
                <h3 className="set-overview-title">{item.label}</h3>
                <p className="set-overview-desc">{item.desc}</p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {status && <span className={`set-badge set-badge-${status.type}`}>{status.text}</span>}
                <ChevronRight size={16} className="text-gray" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default SettingsOverview;
