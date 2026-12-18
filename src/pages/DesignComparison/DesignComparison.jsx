import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import { mockDesigns } from '../../data/mockDesigns';
import './DesignComparison.css';
import ComparisonHeader from './components/ComparisonHeader';
import ComparisonStepper from './components/ComparisonStepper';
import ComparisonSidebar from './components/ComparisonSidebar';
import ComparisonTable from './components/ComparisonTable';
import ComparisonSummary from './components/ComparisonSummary';
import ComparisonFooterBanner from './components/ComparisonFooterBanner';

const DesignComparison = () => {
  const { compareList, addToCompare, clearCompare } = useAppContext();
  const [searchParams, setSearchParams] = useSearchParams();
  const [showDifferencesOnly, setShowDifferencesOnly] = useState(false);
  const [activeCriteria, setActiveCriteria] = useState(['cong-nang', 'thiet-ke', 'chi-phi', 'vat-lieu', 'phong-thuy', 'tien-do']);

  // Sync URL to Context on mount
  useEffect(() => {
    const urlDesigns = searchParams.get('designs');
    if (urlDesigns) {
      const ids = urlDesigns.split(',').map(id => isNaN(id) ? id : Number(id));
      clearCompare();
      ids.forEach(id => addToCompare(id));
    }
  }, []);

  // Sync Context to URL when compareList changes
  useEffect(() => {
    if (compareList.length > 0) {
      setSearchParams({ designs: compareList.join(',') });
    } else {
      setSearchParams({});
    }
  }, [compareList, setSearchParams]);

  // Hydrate data from IDs
  const displayDesigns = useMemo(() => {
    return compareList.map(id => {
      const design = mockDesigns.find(d => d.id === id || String(d.id) === String(id));
      return design;
    }).filter(Boolean); // Remove if not found
  }, [compareList]);

  if (displayDesigns.length === 0) {
    return (
      <div className="design-comparison-page empty-state" style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#0F172A', color: '#F8FAFC' }}>
        <h2 style={{ fontSize: '24px', marginBottom: '16px' }}>Chưa có thiết kế nào để so sánh</h2>
        <p style={{ color: '#94A3B8', marginBottom: '24px' }}>Hãy thêm các thiết kế bạn quan tâm vào danh sách so sánh.</p>
        <Link to="/thiet-ke" style={{ padding: '12px 24px', background: '#3B82F6', color: '#FFF', borderRadius: '8px', textDecoration: 'none', fontWeight: 600 }}>
          Khám phá thiết kế
        </Link>
      </div>
    );
  }

  return (
    <div className="design-comparison-page">
      <div className="container">
        <ComparisonHeader designs={displayDesigns} />
        <ComparisonStepper />
        
        <div className="dc-main-layout">
          <aside className="dc-sidebar-col">
            <ComparisonSidebar 
              showDifferencesOnly={showDifferencesOnly} 
              setShowDifferencesOnly={setShowDifferencesOnly} 
              activeCriteria={activeCriteria}
              setActiveCriteria={setActiveCriteria}
            />
          </aside>
          <div className="dc-table-col">
            <ComparisonTable 
              designs={displayDesigns} 
              showDifferencesOnly={showDifferencesOnly} 
              activeCriteria={activeCriteria}
            />
            <ComparisonSummary designs={displayDesigns} />
          </div>
        </div>
      </div>
      
      <ComparisonFooterBanner designs={displayDesigns} />
    </div>
  );
};

export default DesignComparison;
