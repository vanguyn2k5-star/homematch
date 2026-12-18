import React, { useEffect, useState } from 'react';
import { useLocation, Link, useSearchParams } from 'react-router-dom';
import './DesignConsultation.css';

import StepProgress from './components/StepProgress';
import ProjectInfo from './components/MainForm/ProjectInfo';
import ProjectSummary from './components/Sidebar/ProjectSummary';
import ArchitectPreview from './components/Sidebar/ArchitectPreview';
import ConsultationProcess from './components/Sidebar/ConsultationProcess';
import SupportCard from './components/Sidebar/SupportCard';
import CommitmentBanner from './components/CommitmentBanner';
import { ChevronRight, BadgeCheck  } from 'lucide-react';
import { useArchitects } from '../../context/ArchitectsContext';

// Import data to resolve context
import { properties } from '../../data/mockProperties';
import { mockLands } from '../../data/mockLands';
import { mockDesigns } from '../../data/mockDesigns';

const DesignConsultation = () => {
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const { architects } = useArchitects();
  
  const [contextData, setContextData] = useState({
    property: null,
    land: null,
    design: null,
    architect: null,
    configuration: null,
    type: 'general'
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Read from both location.state and URL search params
    const sPropertyId = searchParams.get('propertyId') || location.state?.propertyId;
    const sLandId = searchParams.get('landId') || location.state?.landId;
    const sDesignId = searchParams.get('designId') || location.state?.designId;
    const sArchitectId = searchParams.get('architectId') || location.state?.architectId;
    
    let resolvedProp = null;
    let resolvedLand = null;
    let resolvedDesign = null;
    let resolvedArch = null;
    let cType = 'general';

    if (sPropertyId) {
      resolvedProp = properties.find(p => String(p.id) === String(sPropertyId));
      cType = 'property';
    }
    if (sLandId) {
      resolvedLand = mockLands.find(l => String(l.id) === String(sLandId));
      cType = 'buy-land';
    }
    if (sDesignId) {
      resolvedDesign = mockDesigns.find(d => String(d.id) === String(sDesignId));
      cType = location.state?.configuration ? 'customize-design' : 'design';
    }
    if (sArchitectId) {
      resolvedArch = architects.find(a => String(a.id) === String(sArchitectId));
      if (!resolvedProp && !resolvedLand && !resolvedDesign) {
        cType = 'architect';
      }
    }

    setContextData({
      property: resolvedProp,
      land: resolvedLand,
      design: resolvedDesign,
      architect: resolvedArch,
      configuration: location.state?.configuration || null,
      type: cType
    });
  }, [location, searchParams, architects]);

  // Determine title based on context
  const getPageTitle = () => {
    switch (contextData.type) {
      case 'property': return 'Yêu cầu tư vấn mua nhà';
      case 'buy-land': return 'Yêu cầu tư vấn mua đất';
      case 'customize-design': return 'Yêu cầu tư vấn tùy chỉnh thiết kế';
      case 'design': return 'Yêu cầu tư vấn thiết kế';
      case 'architect': return 'Yêu cầu tư vấn với Kiến trúc sư';
      default: return 'Yêu cầu tư vấn';
    }
  };

  return (
    <div className="dc-page">
      <div className="dc-container">
        {/* Breadcrumb */}
        <div className="dc-breadcrumb">
          <Link to="/">Trang chủ</Link>
          <ChevronRight size={14} />
          <span>Yêu cầu tư vấn</span>
        </div>

        {/* Header */}
        <div className="dc-header">
          <div className="dc-header-left">
            <h1 className="dc-title">{getPageTitle()}</h1>
            <p className="dc-subtitle">Chia sẻ nhu cầu của bạn, chuyên gia phù hợp sẽ liên hệ và tư vấn giải pháp tối ưu nhất.</p>
          </div>
          <div className="dc-header-badge">
            <div className="dc-badge-icon">
              <BadgeCheck size={20} strokeWidth={2} />
            </div>
            <div className="dc-badge-text">
              <span className="dc-badge-title">Tư vấn hoàn toàn miễn phí</span>
              <span className="dc-badge-subtitle">Không ràng buộc - Không spam</span>
            </div>
          </div>
        </div>

        {/* Step Progress */}
        <StepProgress currentStep={1} />

        {/* Main Content: 2 columns */}
        <div className="dc-content">
          <div className="dc-main">
            <ProjectInfo contextData={contextData} />
          </div>
          <div className="dc-sidebar">
            <ProjectSummary contextData={contextData} />
            <ArchitectPreview architect={contextData.architect} />
            <ConsultationProcess />
            <SupportCard />
          </div>
        </div>

        {/* CommitmentBanner */}
        <CommitmentBanner />
      </div>
    </div>
  );
};

export default DesignConsultation;
