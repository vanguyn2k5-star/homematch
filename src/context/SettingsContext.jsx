import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useAppContext } from './AppContext';

const SettingsContext = createContext();
export const useSettings = () => useContext(SettingsContext);

export const SettingsProvider = ({ children }) => {
  const { user, updateUser, theme, setTheme } = useAppContext();

  // --- TOAST SYSTEM ---
  const [toast, setToast] = useState(null);
  const showToast = useCallback((message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  // --- SAVING STATE ---
  const [saving, setSaving] = useState(false);

  const saveWithDelay = useCallback((fn, successMsg) => {
    setSaving(true);
    // Simulate network latency for realistic UX
    setTimeout(() => {
      try {
        fn();
        setSaving(false);
        showToast(successMsg || 'Đã lưu thành công!', 'success');
      } catch (err) {
        setSaving(false);
        showToast('Không thể lưu. Vui lòng thử lại.', 'error');
      }
    }, 400);
  }, [showToast]);

  // --- ADDRESSES ---
  const [addresses, setAddresses] = useState(() => {
    const saved = localStorage.getItem('hm_addresses');
    if (saved) { try { return JSON.parse(saved); } catch (e) {} }
    return [
      { id: 1, label: 'Nhà riêng', recipientName: 'Nguyễn Văn An', phone: '0901 234 567', province: 'TP. Hồ Chí Minh', district: 'Quận Phú Nhuận', ward: 'Phường 2', addressLine: '123 Đường Hoa Lan', isDefault: true, createdAt: new Date().toISOString() }
    ];
  });

  useEffect(() => {
    localStorage.setItem('hm_addresses', JSON.stringify(addresses));
  }, [addresses]);

  const addAddress = (addr) => {
    const newAddr = { ...addr, id: Date.now(), createdAt: new Date().toISOString() };
    setAddresses(prev => [...prev, newAddr]);
    return newAddr;
  };

  const updateAddress = (id, updates) => {
    setAddresses(prev => prev.map(a => a.id === id ? { ...a, ...updates, updatedAt: new Date().toISOString() } : a));
  };

  const removeAddress = (id) => {
    setAddresses(prev => prev.filter(a => a.id !== id));
  };

  const setDefaultAddress = (id) => {
    setAddresses(prev => prev.map(a => ({ ...a, isDefault: a.id === id })));
  };

  // --- NOTIFICATION PREFERENCES ---
  const [notifPrefs, setNotifPrefs] = useState(() => {
    const saved = localStorage.getItem('hm_notif_prefs');
    if (saved) { try { return JSON.parse(saved); } catch (e) {} }
    return {
      tinNhan: { inApp: true, email: true, push: false },
      tuVan: { inApp: true, email: true, push: false },
      duAn: { inApp: true, email: false, push: false },
      donHang: { inApp: true, email: true, push: true },
      thanhToan: { inApp: true, email: true, push: false },
      batDongSan: { inApp: true, email: false, push: false },
      khuyenMai: { inApp: false, email: false, push: false },
      baoMat: { inApp: true, email: true, push: true },
      heThong: { inApp: true, email: false, push: false },
    };
  });

  useEffect(() => {
    localStorage.setItem('hm_notif_prefs', JSON.stringify(notifPrefs));
  }, [notifPrefs]);

  const updateNotifPref = (group, channel, value) => {
    setNotifPrefs(prev => ({
      ...prev,
      [group]: { ...prev[group], [channel]: value }
    }));
  };

  // --- PRIVACY PREFERENCES ---
  const [privacyPrefs, setPrivacyPrefs] = useState(() => {
    const saved = localStorage.getItem('hm_privacy_prefs');
    if (saved) { try { return JSON.parse(saved); } catch (e) {} }
    return {
      profileVisibility: 'public', // public | limited | private
      messagingPermission: 'everyone', // everyone | contacts | nobody
      showOnlineStatus: true,
      showRecentActivity: true,
    };
  });

  useEffect(() => {
    localStorage.setItem('hm_privacy_prefs', JSON.stringify(privacyPrefs));
  }, [privacyPrefs]);

  const updatePrivacyPref = (key, value) => {
    setPrivacyPrefs(prev => ({ ...prev, [key]: value }));
  };

  // --- INTERFACE PREFERENCES ---
  const [interfacePrefs, setInterfacePrefs] = useState(() => {
    const saved = localStorage.getItem('hm_interface_prefs');
    if (saved) { try { return JSON.parse(saved); } catch (e) {} }
    return {
      language: 'Tiếng Việt',
      currency: 'VND (đ)',
      timezone: 'Asia/Ho_Chi_Minh',
      areaUnit: 'm²',
      mapType: 'Tiêu chuẩn',
    };
  });

  useEffect(() => {
    localStorage.setItem('hm_interface_prefs', JSON.stringify(interfacePrefs));
  }, [interfacePrefs]);

  const updateInterfacePref = (key, value) => {
    setInterfacePrefs(prev => ({ ...prev, [key]: value }));
  };

  // --- SECURITY STATE ---
  const [securityState, setSecurityState] = useState(() => {
    const saved = localStorage.getItem('hm_security');
    if (saved) { try { return JSON.parse(saved); } catch (e) {} }
    return {
      twoFactorEnabled: false,
      twoFactorMethod: null, // 'sms' | 'app'
      passwordLastChanged: new Date(Date.now() - 30 * 86400000).toISOString(),
      loginAlerts: true,
    };
  });

  useEffect(() => {
    localStorage.setItem('hm_security', JSON.stringify(securityState));
  }, [securityState]);

  const updateSecurityState = (key, value) => {
    setSecurityState(prev => ({ ...prev, [key]: value }));
  };

  // --- SESSIONS ---
  const [sessions, setSessions] = useState(() => {
    const saved = localStorage.getItem('hm_sessions');
    if (saved) { try { return JSON.parse(saved); } catch (e) {} }
    const ua = navigator.userAgent;
    const browser = ua.includes('Chrome') ? 'Chrome' : ua.includes('Firefox') ? 'Firefox' : ua.includes('Safari') ? 'Safari' : 'Trình duyệt';
    const os = ua.includes('Windows') ? 'Windows' : ua.includes('Mac') ? 'macOS' : ua.includes('Linux') ? 'Linux' : 'Khác';
    return [
      { id: 'current', device: `${os} - ${browser}`, location: 'Hồ Chí Minh, Việt Nam', lastActive: new Date().toISOString(), isCurrent: true },
      { id: 's2', device: 'iPhone 14 Pro - Safari', location: 'Hồ Chí Minh, Việt Nam', lastActive: new Date(Date.now() - 3600000).toISOString(), isCurrent: false },
      { id: 's3', device: 'iPad Air - Safari', location: 'Hà Nội, Việt Nam', lastActive: new Date(Date.now() - 86400000).toISOString(), isCurrent: false },
    ];
  });

  useEffect(() => {
    localStorage.setItem('hm_sessions', JSON.stringify(sessions));
  }, [sessions]);

  const revokeSession = (id) => {
    setSessions(prev => prev.filter(s => s.id !== id));
  };

  const revokeAllOtherSessions = () => {
    setSessions(prev => prev.filter(s => s.isCurrent));
  };

  // --- CONNECTED ACCOUNTS ---
  const [connectedAccounts, setConnectedAccounts] = useState(() => {
    const saved = localStorage.getItem('hm_connected_accounts');
    if (saved) { try { return JSON.parse(saved); } catch (e) {} }
    return {
      google: { connected: false, email: null },
      facebook: { connected: false, email: null },
      apple: { connected: false, email: null },
    };
  });

  useEffect(() => {
    localStorage.setItem('hm_connected_accounts', JSON.stringify(connectedAccounts));
  }, [connectedAccounts]);

  // --- PAYMENT METHODS ---
  const [paymentMethods, setPaymentMethods] = useState(() => {
    const saved = localStorage.getItem('hm_payment_methods');
    if (saved) { try { return JSON.parse(saved); } catch (e) {} }
    return [];
  });

  useEffect(() => {
    localStorage.setItem('hm_payment_methods', JSON.stringify(paymentMethods));
  }, [paymentMethods]);

  // --- FORMATTERS ---
  const formatCurrency = (value) => {
    if (typeof value !== 'number') return value;
    if (interfacePrefs.currency === 'USD ($)') {
      // rough conversion for UI demo
      return `$${(value / 25000).toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
    }
    return `${value.toLocaleString('vi-VN')} đ`;
  };

  const formatArea = (value) => {
    if (typeof value !== 'number') return value;
    if (interfacePrefs.areaUnit === 'ft²') {
      return `${(value * 10.764).toLocaleString('en-US', { maximumFractionDigits: 1 })} ft²`;
    }
    return `${value.toLocaleString('vi-VN')} m²`;
  };

  const value = {
    toast, showToast,
    saving, saveWithDelay,
    // Addresses
    addresses, addAddress, updateAddress, removeAddress, setDefaultAddress,
    // Notification prefs
    notifPrefs, updateNotifPref,
    // Privacy
    privacyPrefs, updatePrivacyPref,
    // Interface
    interfacePrefs, updateInterfacePref, formatCurrency, formatArea,
    // Security
    securityState, updateSecurityState,
    // Sessions
    sessions, revokeSession, revokeAllOtherSessions,
    // Connected accounts
    connectedAccounts, setConnectedAccounts,
    // Payment methods
    paymentMethods, setPaymentMethods,
  };

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
};
