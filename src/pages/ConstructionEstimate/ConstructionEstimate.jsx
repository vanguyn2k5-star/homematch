import React, { useState, useEffect, useMemo } from 'react';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './ConstructionEstimate.css';

import ProjectOverview from './components/MainSection/ProjectOverview';
import TotalCostWidget from './components/MainSection/TotalCostWidget';
import DetailedEstimateTable from './components/MainSection/DetailedEstimateTable';
import OptimizationHints from './components/MainSection/OptimizationHints';
import EditEstimateModal from './components/MainSection/EditEstimateModal';

import ActionMenu from './components/Sidebar/ActionMenu';
import ArchitectAdvisor from './components/Sidebar/ArchitectAdvisor';
import AICostAdvisor from './components/Sidebar/AICostAdvisor';
import ProjectDetailsSidebar from './components/Sidebar/ProjectDetailsSidebar';
import NoteAndSupport from './components/Sidebar/NoteAndSupport';

import { calculateEstimate } from './PricingEngine';

const defaultData = {
  projectType: 'townhouse',
  style: 'modern',
  width: 5,
  depth: 20,
  floors: 3,
  foundation: 'coc',
  roof: 'bang',
  package: 'standard'
};

const ConstructionEstimate = () => {
  const [params, setParams] = useState(defaultData);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const result = useMemo(() => calculateEstimate(params), [params]);

  return (
    <div className="ce-page">
      <div className="ce-container">
        {/* Breadcrumb */}
        <div className="ce-breadcrumb">
          <Link to="/">Trang chủ</Link>
          <ChevronRight size={14} />
          <Link to="/du-toan">Dự toán</Link>
          <ChevronRight size={14} />
          <span>Dự toán xây nhà</span>
        </div>

        {/* Header */}
        <div className="ce-header">
          <h1 className="ce-title">Dự toán xây nhà</h1>
          <p className="ce-subtitle">Dự toán chi phí xây dựng chi tiết, minh bạch và chính xác. Điều chỉnh các thông số để nhận dự toán phù hợp nhất.</p>
        </div>

        {/* Top Overview Block */}
        <ProjectOverview params={params} result={result} onEdit={() => setIsModalOpen(true)} />

        {/* 2-column Layout */}
        <div className="ce-content">
          <div className="ce-main">
            <TotalCostWidget result={result} />
            <DetailedEstimateTable result={result} />
            <OptimizationHints />
          </div>
          
          <div className="ce-sidebar">
            <ActionMenu result={result} />
            <AICostAdvisor params={params} result={result} />
            <ArchitectAdvisor />
            <ProjectDetailsSidebar params={params} result={result} onEdit={() => setIsModalOpen(true)} />
            <NoteAndSupport />
          </div>
        </div>
      </div>
      
      <EditEstimateModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        data={params}
        onSave={(newData) => setParams(newData)}
      />
    </div>
  );
};

export default ConstructionEstimate;
