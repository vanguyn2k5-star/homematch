import React from 'react';
import { useSettings } from '../../../context/SettingsContext';

const SettingsToast = () => {
  const { toast } = useSettings();
  if (!toast) return null;

  const bgColor = toast.type === 'error' ? '#EF4444' : toast.type === 'success' ? '#10B981' : '#3B82F6';

  return (
    <div style={{
      position: 'fixed',
      bottom: '24px',
      right: '24px',
      background: bgColor,
      color: 'white',
      padding: '12px 24px',
      borderRadius: '8px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
      zIndex: 9999,
      fontWeight: 600,
      fontSize: '14px',
      animation: 'slideIn 0.3s ease'
    }}>
      {toast.message}
    </div>
  );
};

export default SettingsToast;
