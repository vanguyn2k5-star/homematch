import React, { useMemo, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Building2, Sparkles } from 'lucide-react';
import InputForm from './components/InputForm';
import AIChatPanel from './components/AIChatPanel';
import ProposalCard from './components/ProposalCard';
import ResultsSection from './components/ResultsSection';
import { AIAdvisorProvider, useAIAdvisor } from './context/AIAdvisorContext';
import './AIHomeAdvisor.css';

const ProposalSidebar = () => {
  const { proposals, activeProposal, setActiveProposal } = useAIAdvisor();

  if (!activeProposal && proposals.length === 0) return null;

  return (
    <div className="advisor-step-card advisor-proposals-sidebar">
      <div className="proposals-sidebar-header">
        <Building2 size={18} />
        <h3>Phương án nhà ở</h3>
        {proposals.length > 0 && <span className="proposals-count">{proposals.length}</span>}
      </div>
      
      {activeProposal && (
        <ProposalCard 
          proposal={activeProposal} 
          isActive={true}
          onSelect={() => {}}
        />
      )}

      {proposals.filter(p => p.title !== activeProposal?.title).map((p, i) => (
        <ProposalCard 
          key={i} 
          proposal={p}
          isActive={false}
          onSelect={() => setActiveProposal(p)}
        />
      ))}
    </div>
  );
};

const AIHomeAdvisorContent = () => {
  const { activeProposal } = useAIAdvisor();

  return (
    <div className="container">
      {/* Breadcrumb */}
      <div className="advisor-breadcrumb">
        <Link to="/">Trang chủ</Link>
        <ChevronRight size={14} />
        <span className="current">AI Home Advisor</span>
      </div>

      {/* Page Header */}
      <div className="advisor-page-header">
        <div className="advisor-header-left">
          <h1>
            <Sparkles size={28} className="header-sparkle" />
            AI Home Advisor
            <span className="advisor-beta-badge">PROMAX</span>
          </h1>
          <p>Trợ lý AI lập phương án nhà ở — Từ nhu cầu đến phương án có cấu trúc, dự toán chi phí và đối chiếu thực tế.</p>
        </div>
        <div
          className="advisor-greeting-card"
          style={{ backgroundImage: "url('/images/AIHomeAdvisor/banner.png')" }}
        >
          <div className="greeting-content">
            <p className="greeting-hello">Xin chào! 👋</p>
            <p className="greeting-name">Tôi là <strong>HomeMatch AI Home Advisor</strong></p>
            <p className="greeting-desc">Mô tả nhu cầu nhà ở — Tôi sẽ tạo phương án, dự toán chi phí và tìm bất động sản phù hợp.</p>
          </div>
        </div>
      </div>

      {/* Main Layout: InputForm + Chat + Proposal */}
      <div className={`advisor-main-layout ${activeProposal ? 'has-proposal' : ''}`}>
        <InputForm />
        <AIChatPanel />
        <ProposalSidebar />
      </div>

      {/* Results Section */}
      <ResultsSection />
    </div>
  );
};

const AIHomeAdvisor = () => {
  const location = useLocation();

  const initialContext = useMemo(() => {
    const sp = new URLSearchParams(location.search);
    const ctx = {
      propertyId: sp.get('propertyId'),
      landId: sp.get('landId'),
      designId: sp.get('designId'),
      architectId: sp.get('architectId'),
      articleId: sp.get('articleId')
    };
    return Object.values(ctx).some(Boolean) ? ctx : null;
  }, [location.search]);

  return (
    <div className="ai-home-advisor-page">
      <AIAdvisorProvider initialContext={initialContext}>
        <AIHomeAdvisorContent />
      </AIAdvisorProvider>
    </div>
  );
};

export default AIHomeAdvisor;
