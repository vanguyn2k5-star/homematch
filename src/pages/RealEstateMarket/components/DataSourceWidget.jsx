import React from 'react';
import { Calendar, Building, Home, Activity } from 'lucide-react';

const DataSourceWidget = () => {
  return (
    <div className="prediction-widget data-source-widget" style={{ background: '#fff', borderRadius: '16px', border: '1px solid #E5E7EB', padding: '24px', height: 'auto', boxShadow: '0 4px 20px rgba(0,0,0,0.02)' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: 700, color: '#111827', margin: 0 }}>
          <Calendar size={16} color="#4B5563" />
          Cập nhật dữ liệu mới nhất
        </h3>
        <span style={{ fontSize: '13px', color: '#6B7280', display: 'flex', alignItems: 'center', gap: '4px' }}>
          <Calendar size={12} /> 20/05/2024
        </span>
      </div>
      
      <p style={{ fontSize: '12px', color: '#6B7280', margin: '0 0 16px 0' }}>
        Dữ liệu được cập nhật hằng tuần từ các nguồn uy tín.
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', fontWeight: 600, color: '#DC2626' }}>
          <Building size={14} /> Batdongsan.com.vn
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', fontWeight: 600, color: '#000' }}>
          <Home size={14} /> NHÀ TỐT
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', fontWeight: 600, color: '#1D4ED8' }}>
          <Building size={14} /> Bộ Xây dựng
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', fontWeight: 600, color: '#F59E0B' }}>
          <Activity size={14} /> Tổng cục thống kê
        </div>
      </div>
    </div>
  );
};

export default DataSourceWidget;
