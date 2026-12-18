import React from 'react';
import { Calendar, Building2 } from 'lucide-react';
import { usePrediction } from '../../../context/PredictionContext';

const UpcomingProjectsWidget = () => {
  const { currentData } = usePrediction();
  
  const projects = currentData?.upcomingProjects || [];

  return (
    <div className="prediction-widget">
      <div className="widget-header">
        <h3 className="widget-title">Các dự án sắp mở bán</h3>
      </div>
      
      <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {projects.map((project) => (
          <div key={project.id} style={{ 
            padding: '16px', 
            borderRadius: '12px', 
            border: '1px solid #E5E7EB',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: '#fff',
            transition: 'all 0.2s',
            cursor: 'default'
          }}
          onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#D97706'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(217, 119, 6, 0.08)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#E5E7EB'; e.currentTarget.style.boxShadow = 'none'; }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '10px', background: '#FFFBEB', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#D97706' }}>
                <Building2 size={24} />
              </div>
              <div>
                <h4 style={{ margin: '0 0 4px 0', fontSize: '15px', fontWeight: 600, color: '#111827' }}>{project.name}</h4>
                <p style={{ margin: 0, fontSize: '13px', color: '#6B7280' }}>
                  {project.type} &bull; {project.units.toLocaleString()} sản phẩm
                </p>
              </div>
            </div>
            
            <div style={{ textAlign: 'right' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#4B5563', fontSize: '13px', fontWeight: 500 }}>
                <Calendar size={14} />
                Dự kiến
              </div>
              <div style={{ fontSize: '15px', fontWeight: 600, color: '#0A192F', marginTop: '2px' }}>
                {project.launchDate}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UpcomingProjectsWidget;
