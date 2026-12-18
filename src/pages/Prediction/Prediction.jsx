import React from 'react';
import './Prediction.css';
import { PredictionProvider, usePrediction } from '../../context/PredictionContext';
import PredictionHeader from './components/PredictionHeader';
import PredictionTabs from './components/PredictionTabs';

// Widgets
import PriceChartWidget from './components/PriceChartWidget';
import PotentialAreasWidget from './components/PotentialAreasWidget';
import MapWidget from './components/MapWidget';
import SupplyWidget from './components/SupplyWidget';
import SearchTrendWidget from './components/SearchTrendWidget';
import MarketIndexWidget from './components/MarketIndexWidget';
import KeyFactorsWidget from './components/KeyFactorsWidget';
import PriceTableWidget from './components/PriceTableWidget';
import TransactionChartWidget from './components/TransactionChartWidget';
import UpcomingProjectsWidget from './components/UpcomingProjectsWidget';
import RentalYieldWidget from './components/RentalYieldWidget';
import TopRentalAreasWidget from './components/TopRentalAreasWidget';
import InfrastructureProjectsWidget from './components/InfrastructureProjectsWidget';
import DemographicsWidget from './components/DemographicsWidget';

import AIPredictorBanner from './components/AIPredictorBanner';
import AIAnalysisWidget from './components/AIAnalysisWidget';

const TabContent = () => {
  const { activeTab } = usePrediction();

  switch (activeTab) {
    case 'Giá bất động sản':
      return (
        <div className="prediction-grid">
          <div className="widget-span-2">
            <PriceChartWidget />
          </div>
          <div className="widget-span-1">
            <KeyFactorsWidget />
          </div>
          <div className="widget-span-3">
            <PriceTableWidget />
          </div>
        </div>
      );
    case 'Lượng giao dịch':
      return (
        <div className="prediction-grid">
          <div className="widget-span-2">
            <TransactionChartWidget />
          </div>
          <div className="widget-span-1">
            <MarketIndexWidget />
          </div>
          <div className="widget-span-3">
            <PotentialAreasWidget />
          </div>
        </div>
      );
    case 'Nguồn cung':
      return (
        <div className="prediction-grid">
          <div className="widget-span-2">
            <SupplyWidget />
          </div>
          <div className="widget-span-1">
            <UpcomingProjectsWidget />
          </div>
        </div>
      );
    case 'Cho thuê':
      return (
        <div className="prediction-grid">
          <div className="widget-span-2">
            <RentalYieldWidget />
          </div>
          <div className="widget-span-1">
            <TopRentalAreasWidget />
          </div>
        </div>
      );
    case 'Dân số & Hạ tầng':
      return (
        <div className="prediction-grid">
          <div className="widget-span-2">
            <MapWidget />
          </div>
          <div className="widget-span-1">
            <InfrastructureProjectsWidget />
          </div>
        </div>
      );
    case 'Xu hướng tìm kiếm':
      return (
        <div className="prediction-grid">
          <div className="widget-span-2">
            <SearchTrendWidget />
          </div>
          <div className="widget-span-1">
            <DemographicsWidget />
          </div>
        </div>
      );
    case 'Tổng quan':
    default:
      return (
        <div className="prediction-grid">
          {/* Row 1 */}
          <div className="widget-span-2">
            <PriceChartWidget />
          </div>
          <div className="widget-span-1">
            <PotentialAreasWidget />
          </div>

          {/* Row 2 */}
          <div className="widget-span-2">
            <MapWidget />
          </div>
          <div className="widget-span-1">
            <SupplyWidget />
          </div>

          {/* Row 3 */}
          <div className="widget-span-1">
            <SearchTrendWidget />
          </div>
          <div className="widget-span-1">
            <MarketIndexWidget />
          </div>
          <div className="widget-span-1">
            <KeyFactorsWidget />
          </div>
        </div>
      );
  }
};

const PredictionContent = () => {
  return (
    <div className="prediction-page">
      <PredictionHeader />

      <div className="container">
        <PredictionTabs />

        <div className="prediction-layout">
          <TabContent />
        </div>

        {/* AI Analysis Widget */}
        <div style={{ marginTop: '24px', marginBottom: '32px' }}>
          <AIAnalysisWidget />
        </div>
      </div>

      <AIPredictorBanner />
    </div>
  );
};

const Prediction = () => {
  return (
    <PredictionProvider>
      <PredictionContent />
    </PredictionProvider>
  );
};

export default Prediction;
