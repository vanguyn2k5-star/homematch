import React from 'react';
import { HardHat, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { usePrediction } from '../../../context/PredictionContext';

const InfrastructureProjectsWidget = () => {
  const { currentData } = usePrediction();
  
  const projects = currentData?.infrastructureProjects || [];

  const getStatusIcon = (status) => {
    if (status.includes('hoàn thành') || status.includes('vận hành')) return <CheckCircle2 size={16} color="#10B981" />;
    if (status.includes('thi công')) return <HardHat size={16} color="#D97706" />;
    return <Clock size={16} color="#6B7280" />;
  };

  const getImpactColor = (impact) => {
    if (impact.includes('Rất cao')) return '#EF4444';
    if (impact.includes('Cao')) return '#D97706';
    return '#3B82F6';
  };

  return (
    <div className="prediction-widget">
      <div className="widget-header">
        <h3 className="widget-title">Dự án hạ tầng trọng điểm</h3>
      </div>
      
      <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {projects.map((project) => (
          <div key={project.id} style={{ display: 'flex', gap: '16px' }}>
            <div style={{ 
              width: '40px', height: '40px', 
              borderRadius: '8px', 
              background: '#F3F4F6', 
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0
            }}>
              {getStatusIcon(project.status)}
            </div>
            
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                <div>
                  <h4 style={{ margin: '0 0 4px 0', fontSize: '15px', fontWeight: 600, color: '#111827' }}>{project.name}</h4>
                  <div style={{ fontSize: '13px', color: '#6B7280', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    {project.status}
                  </div>
                </div>
                <div style={{ 
                  fontSize: '12px', fontWeight: 600, 
                  color: getImpactColor(project.impact),
                  background: `${getImpactColor(project.impact)}15`,
                  padding: '4px 8px', borderRadius: '4px'
                }}>
                  Tác động: {project.impact}
                </div>
              </div>
              
              <div style={{ width: '100%', height: '6px', background: '#E5E7EB', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{ 
                  height: '100%', 
                  background: project.progress >= 90 ? '#10B981' : '#D97706', 
                  width: `${project.progress}%`,
                  borderRadius: '3px'
                }}></div>
              </div>
              <div style={{ textAlign: 'right', fontSize: '12px', color: '#6B7280', marginTop: '4px', fontWeight: 500 }}>
                Tiến độ: {project.progress}%
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InfrastructureProjectsWidget;
