import React, { useEffect } from 'react';
import './RealEstateMarket.css';
import MarketHeader from './components/MarketHeader';
import MarketOverviewWidget from './components/MarketOverviewWidget';
import PriceTrendChartWidget from './components/PriceTrendChartWidget';
import SegmentAnalysisWidget from './components/SegmentAnalysisWidget';
import MarketNewsWidget from './components/MarketNewsWidget';
import DataSourceWidget from './components/DataSourceWidget';
import PriceForecastWidget from './components/PriceForecastWidget';
import PotentialAreasWidget from './components/PotentialAreasWidget';

const RealEstateMarket = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="real-estate-market-page">
      <div className="container">
        <div className="market-layout">
          {/* Main Column */}
          <div className="market-main-col">
            <MarketHeader />
            <div className="combined-overview-chart-widget" style={{ background: '#fff', borderRadius: '16px', border: '1px solid #E5E7EB', padding: '24px', marginBottom: '24px', boxShadow: '0 4px 20px rgba(0,0,0,0.02)' }}>
              <MarketOverviewWidget />
              <div style={{ height: '1px', background: '#E5E7EB', margin: '24px -24px' }}></div>
              <PriceTrendChartWidget />
            </div>
            <SegmentAnalysisWidget />
            <MarketNewsWidget />
          </div>
          
          {/* Sidebar Column */}
          <div className="market-sidebar-col">
            <DataSourceWidget />
            <PriceForecastWidget />
            <PotentialAreasWidget />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RealEstateMarket;
