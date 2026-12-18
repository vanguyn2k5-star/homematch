import React, { useState } from 'react';
import { Download, Trash2, Database, FileText } from 'lucide-react';
import { useSettings } from '../../../context/SettingsContext';

const SettingsData = () => {
  const { showToast, saving, saveWithDelay } = useSettings();
  const [exportStatus, setExportStatus] = useState('idle'); // idle | processing | ready

  const handleExportData = () => {
    setExportStatus('processing');
    // Simulate backend processing delay
    setTimeout(() => {
      // Gather all user data from localStorage
      const data = {};
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key.startsWith('hm_')) {
          try { data[key] = JSON.parse(localStorage.getItem(key)); }
          catch { data[key] = localStorage.getItem(key); }
        }
      }
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `homematch-data-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      setExportStatus('ready');
      showToast('Đã tải xuống dữ liệu thành công!', 'success');
    }, 2000);
  };

  const handleClearSearchHistory = () => {
    saveWithDelay(() => {
      localStorage.removeItem('hm_recently_viewed');
      localStorage.removeItem('hm_saved_searches');
    }, 'Đã xóa lịch sử tìm kiếm!');
  };

  return (
    <div className="set-page">
      <div className="set-page-header">
        <h1 className="set-page-title">Dữ liệu</h1>
        <p className="set-page-desc">Xuất và quản lý dữ liệu cá nhân của bạn trên HomeMatch</p>
      </div>

      <div className="set-card">
        <h2 className="set-card-title">Xuất dữ liệu</h2>
        <div className="set-list">
          <div className="set-item" style={{ alignItems: 'flex-start' }}>
            <div className="set-icon-wrap bg-blue-light text-blue"><Download size={20} /></div>
            <div className="set-info">
              <h4 className="set-item-title">Tải xuống dữ liệu của tôi</h4>
              <p className="set-item-desc">Tạo file chứa tất cả dữ liệu cá nhân của bạn trên HomeMatch (hồ sơ, cài đặt, yêu thích, đơn hàng...)</p>
            </div>
            <button
              className="set-btn set-btn-primary"
              onClick={handleExportData}
              disabled={exportStatus === 'processing'}
              style={{ fontSize: '13px', whiteSpace: 'nowrap' }}
            >
              {exportStatus === 'processing' ? 'Đang xử lý...' : exportStatus === 'ready' ? 'Tải lại' : 'Tải xuống'}
            </button>
          </div>
        </div>
      </div>

      <div className="set-card">
        <h2 className="set-card-title">Quản lý dữ liệu</h2>
        <div className="set-list">
          <div className="set-item">
            <div className="set-icon-wrap bg-orange-light text-orange"><FileText size={20} /></div>
            <div className="set-info">
              <h4 className="set-item-title">Xóa lịch sử tìm kiếm & duyệt</h4>
              <p className="set-item-desc">Xóa dữ liệu tìm kiếm và lịch sử xem gần đây</p>
            </div>
            <button className="set-btn set-btn-danger" onClick={handleClearSearchHistory} disabled={saving} style={{ fontSize: '13px' }}>
              Xóa
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsData;
