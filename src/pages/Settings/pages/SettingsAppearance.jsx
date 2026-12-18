import React from 'react';
import { Sun, Moon, Laptop } from 'lucide-react';
import { useAppContext } from '../../../context/AppContext';

const SettingsAppearance = () => {
  const { theme, setTheme } = useAppContext();

  const themes = [
    { key: 'light', label: 'Sáng', desc: 'Giao diện nền trắng, dễ đọc ban ngày', icon: Sun },
    { key: 'dark', label: 'Tối', desc: 'Giao diện nền tối, giảm mỏi mắt ban đêm', icon: Moon },
    { key: 'system', label: 'Theo hệ thống', desc: 'Tự động theo cài đặt thiết bị của bạn', icon: Laptop },
  ];

  return (
    <div className="set-page">
      <div className="set-page-header">
        <h1 className="set-page-title">Giao diện</h1>
        <p className="set-page-desc">Tùy chỉnh chế độ hiển thị của HomeMatch</p>
      </div>

      <div className="set-card">
        <h2 className="set-card-title">Chế độ hiển thị</h2>
        <div className="set-list">
          {themes.map(t => {
            const Icon = t.icon;
            const isActive = theme === t.key;
            return (
              <div
                key={t.key}
                className={`set-item clickable`}
                onClick={() => setTheme(t.key)}
                style={{ background: isActive ? '#EFF6FF' : undefined }}
              >
                <div className={`set-icon-wrap ${isActive ? 'bg-blue-light text-blue' : 'bg-blue-light text-blue'}`}>
                  <Icon size={20} />
                </div>
                <div className="set-info">
                  <h4 className="set-item-title">{t.label}</h4>
                  <p className="set-item-desc">{t.desc}</p>
                </div>
                {isActive && <div className="set-radio-dot"></div>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SettingsAppearance;
