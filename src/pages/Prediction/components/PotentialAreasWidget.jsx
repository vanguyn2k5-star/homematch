import React from 'react';
import { Info, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePrediction } from '../../../context/PredictionContext';

const PotentialAreasWidget = () => {
  const { currentData } = usePrediction();
  
  const areas = currentData?.potentialAreas || [];

  return (
    <div className="prediction-widget" style={{ background: '#fff', borderRadius: '16px', border: '1px solid #E5E7EB', padding: '24px', boxShadow: '0 4px 20px rgba(0,0,0,0.03)' }}>
      <div className="widget-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <h3 className="widget-title" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '18px', fontWeight: 700, color: '#111827', margin: 0 }}>
          Khu vực tiềm năng ({currentData?.name})
          <Info size={16} color="#9CA3AF" />
        </h3>
        <Link to={`/chi-tiet-du-doan/${areas[0]?.id || currentData?.id}`} className="widget-link" style={{ fontSize: '14px', color: '#2563EB', textDecoration: 'none', fontWeight: 500 }}>Xem tất cả</Link>
      </div>

      <div className="potential-areas-list" style={{ display: 'flex', flexDirection: 'column' }}>
        {areas.map((area, index) => (
          <Link key={area.id} to={`/chi-tiet-du-doan/${area.id}`} className="area-item" style={{ display: 'flex', alignItems: 'center', padding: '16px 0', borderBottom: index === areas.length - 1 ? 'none' : '1px solid #F3F4F6', textDecoration: 'none', color: 'inherit' }}>
            <div className="area-img-wrapper" style={{ position: 'relative', marginLeft: '12px', marginRight: '16px' }}>
              <img src={area.image || `/images/areas/${area.id}.png`} alt={area.name} className="area-img" style={{ width: '64px', height: '48px', borderRadius: '8px', objectFit: 'cover' }} onError={(e) => { e.target.src = 'https://via.placeholder.com/64x48?text=Area'; }} />

              <div className="area-rank" style={{
                position: 'absolute',
                left: '-12px',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '24px',
                height: '36px',
                backgroundColor: index === 0 ? '#FBBF24' : '#111827',
                borderRadius: '12px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                padding: '2px',
                boxShadow: index === 0 ? '0 4px 12px rgba(251, 191, 36, 0.4)' : 'none'
              }}>
                <div style={{ width: '20px', height: '20px', borderRadius: '50%', backgroundColor: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: index === 0 ? '#FBBF24' : '#111827', fontWeight: 800, fontSize: '12px' }}>
                  {index + 1}
                </div>
                <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: '#fff', opacity: 0.8 }}></div>
                </div>
              </div>
            </div>

            <div className="area-info" style={{ flex: 1 }}>
              <h4 style={{ fontSize: '15px', fontWeight: 600, color: '#111827', margin: '0 0 6px 0' }}>{area.name}</h4>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                padding: '4px 8px',
                borderRadius: '6px',
                backgroundColor: area.potential >= 90 ? '#ECFDF5' : '#FFF7ED',
                color: area.potential >= 90 ? '#059669' : '#D97706',
                fontSize: '12px',
                fontWeight: 500
              }}>
                <TrendingUp size={12} strokeWidth={3} /> {area.potential >= 90 ? 'Tiềm năng cao' : 'Tiềm năng trung bình'}
              </div>
            </div>

            <div className="area-growth" style={{ textAlign: 'right' }}>
              <div className="growth-val text-green" style={{ fontSize: '16px', fontWeight: 700, color: '#10B981', marginBottom: '4px' }}>+{area.growth}%</div>
              <div className="growth-sub" style={{ fontSize: '12px', color: '#6B7280' }}>Dự đoán 12T tới</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default PotentialAreasWidget;
