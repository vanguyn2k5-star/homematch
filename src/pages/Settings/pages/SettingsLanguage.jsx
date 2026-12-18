import React from 'react';
import { Globe, Clock, DollarSign, Ruler } from 'lucide-react';
import { useSettings } from '../../../context/SettingsContext';
import { useTranslation } from '../../../context/TranslationContext';

const SettingsLanguage = () => {
  const { interfacePrefs, updateInterfacePref } = useSettings();
  const { t } = useTranslation();

  return (
    <div className="set-page">
      <div className="set-page-header">
        <h1 className="set-page-title">{t('Ngôn ngữ & Khu vực')}</h1>
        <p className="set-page-desc">{t('Tùy chỉnh ngôn ngữ, múi giờ và đơn vị hiển thị')}</p>
      </div>

      <div className="set-card">
        <h2 className="set-card-title">{t('Ngôn ngữ')}</h2>
        <div className="set-list">
          <div className="set-item">
            <div className="set-icon-wrap bg-blue-light text-blue"><Globe size={20} /></div>
            <div className="set-info">
              <h4 className="set-item-title">{t('Ngôn ngữ hiển thị')}</h4>
              <p className="set-item-desc">{t('Ngôn ngữ giao diện HomeMatch')}</p>
            </div>
            <select
              className="set-input"
              style={{ width: 'auto', minWidth: '160px' }}
              value={interfacePrefs.language}
              onChange={e => updateInterfacePref('language', e.target.value)}
            >
              <option value="Tiếng Việt">Tiếng Việt</option>
              <option value="English">English</option>
            </select>
          </div>
        </div>
      </div>

      <div className="set-card">
        <h2 className="set-card-title">{t('Khu vực & Múi giờ')}</h2>
        <div className="set-list">
          <div className="set-item">
            <div className="set-icon-wrap bg-green-light text-green"><Clock size={20} /></div>
            <div className="set-info">
              <h4 className="set-item-title">{t('Múi giờ')}</h4>
              <p className="set-item-desc">{t('Ảnh hưởng đến lịch tư vấn và thời gian hiển thị')}</p>
            </div>
            <select
              className="set-input"
              style={{ width: 'auto', minWidth: '200px' }}
              value={interfacePrefs.timezone}
              onChange={e => updateInterfacePref('timezone', e.target.value)}
            >
              <option value="Asia/Ho_Chi_Minh">{t('Việt Nam (UTC+7)')}</option>
              <option value="Asia/Bangkok">Bangkok (UTC+7)</option>
              <option value="Asia/Tokyo">Tokyo (UTC+9)</option>
              <option value="America/New_York">New York (UTC-5)</option>
              <option value="Europe/London">London (UTC+0)</option>
            </select>
          </div>
        </div>
      </div>

      <div className="set-card">
        <h2 className="set-card-title">{t('Đơn vị')}</h2>
        <div className="set-list">
          <div className="set-item">
            <div className="set-icon-wrap bg-orange-light text-orange"><DollarSign size={20} /></div>
            <div className="set-info">
              <h4 className="set-item-title">{t('Đơn vị tiền tệ')}</h4>
              <p className="set-item-desc">{t('Đơn vị tiền hiển thị trên toàn bộ website')}</p>
            </div>
            <select
              className="set-input"
              style={{ width: 'auto', minWidth: '140px' }}
              value={interfacePrefs.currency}
              onChange={e => updateInterfacePref('currency', e.target.value)}
            >
              <option value="VND (đ)">VND (đ)</option>
              <option value="USD ($)">USD ($)</option>
            </select>
          </div>
          <div className="set-item">
            <div className="set-icon-wrap bg-purple-light text-purple"><Ruler size={20} /></div>
            <div className="set-info">
              <h4 className="set-item-title">{t('Đơn vị diện tích')}</h4>
              <p className="set-item-desc">{t('Đơn vị đo diện tích nhà đất')}</p>
            </div>
            <select
              className="set-input"
              style={{ width: 'auto', minWidth: '100px' }}
              value={interfacePrefs.areaUnit}
              onChange={e => updateInterfacePref('areaUnit', e.target.value)}
            >
              <option value="m²">m²</option>
              <option value="ft²">ft²</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsLanguage;
