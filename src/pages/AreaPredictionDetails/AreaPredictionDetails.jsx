import React, { useEffect, createContext, useContext, useState } from 'react';
import { ChevronRight, Share2, Bookmark, Check } from 'lucide-react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { PREDICTION_DATA } from '../../data/predictionData';
import './AreaPredictionDetails.css';

import AreaMapWidget from './components/MainSection/AreaMapWidget';
import InfrastructureWidget from './components/MainSection/InfrastructureWidget';
import AmenitiesWidget from './components/MainSection/AmenitiesWidget';
import OutstandingProjectsWidget from './components/MainSection/OutstandingProjectsWidget';
import CommunityReviewsWidget from './components/MainSection/CommunityReviewsWidget';

import PotentialIndexWidget from './components/Sidebar/PotentialIndexWidget';
import AreaInfoWidget from './components/Sidebar/AreaInfoWidget';
import PriceTrendWidget from './components/Sidebar/PriceTrendWidget';
import FutureForecastWidget from './components/Sidebar/FutureForecastWidget';
import ExpertConsultationCard from './components/Sidebar/ExpertConsultationCard';
import AIAdvisorSuggestionCard from './components/Sidebar/AIAdvisorSuggestionCard';

// 1. Create Context
export const AreaPredictionContext = createContext(null);
export const useAreaPrediction = () => useContext(AreaPredictionContext);

const AreaPredictionDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [isSaved, setIsSaved] = useState(false);
  const [isShared, setIsShared] = useState(false);
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  // 2. Fetch Data
  const prediction = PREDICTION_DATA[id];

  // 3. Not Found State
  if (!prediction) {
    return (
      <div className="apd-page">
        <div className="apd-container" style={{ textAlign: 'center', padding: '100px 20px' }}>
          <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1E3A8A', marginBottom: '16px' }}>Khu vực không tồn tại</h2>
          <p style={{ color: '#64748B', marginBottom: '32px' }}>Dữ liệu dự đoán cho khu vực này không được tìm thấy hoặc chưa được cập nhật.</p>
          <Link to="/du-doan" className="apd-btn-header" style={{ display: 'inline-flex', padding: '10px 24px', background: '#3B82F6', color: '#fff', textDecoration: 'none', borderRadius: '8px' }}>
            Quay lại Dự đoán
          </Link>
        </div>
      </div>
    );
  }

  const handleShare = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText(window.location.href);
    setIsShared(true);
    setTimeout(() => setIsShared(false), 2000);
  };

  const handleSave = (e) => {
    e.preventDefault();
    setIsSaved(!isSaved);
  };

  return (
    <AreaPredictionContext.Provider value={prediction}>
      <div className="apd-page">
        <div className="apd-container">
          {/* Breadcrumb */}
          <div className="apd-breadcrumb">
            <Link to="/">Trang chủ</Link>
            <ChevronRight size={14} />
            <Link to="/du-doan">Dự đoán khu vực</Link>
            <ChevronRight size={14} />
            <span>Chi tiết dự đoán {prediction.name}</span>
          </div>

          {/* Header */}
          <div className="apd-header">
            <div className="apd-header-left">
              <h1 className="apd-title">Chi tiết dự đoán khu vực {prediction.name}</h1>
              <p className="apd-subtitle">Phân tích tiềm năng tăng trưởng và đánh giá tổng quan khu vực {prediction.name} ({prediction.city}).</p>
            </div>
            <div className="apd-header-right">
              <button 
                className="apd-btn-header" 
                onClick={handleShare}
                style={isShared ? { color: '#10B981', borderColor: '#A7F3D0', background: '#ECFDF5' } : {}}
              >
                {isShared ? <Check size={16} /> : <Share2 size={16} />} 
                {isShared ? 'Đã copy link' : 'Chia sẻ'}
              </button>
              <button 
                className="apd-btn-header" 
                onClick={handleSave}
                style={isSaved ? { background: '#EFF6FF', color: '#3B82F6', borderColor: '#BFDBFE' } : {}}
              >
                <Bookmark size={16} fill={isSaved ? '#3B82F6' : 'none'} color={isSaved ? '#3B82F6' : 'currentColor'} /> 
                {isSaved ? 'Đã lưu' : 'Lưu khu vực'}
              </button>
            </div>
          </div>

          {/* 2-column Layout */}
          <div className="apd-content">
            <div className="apd-main">
              <AreaMapWidget />
              <InfrastructureWidget />
              <AmenitiesWidget />
              <OutstandingProjectsWidget />
              <CommunityReviewsWidget />
            </div>
            
            <div className="apd-sidebar">
              <PotentialIndexWidget />
              <AreaInfoWidget />
              <PriceTrendWidget />
              <FutureForecastWidget />
              <ExpertConsultationCard />
              <AIAdvisorSuggestionCard />
            </div>
          </div>

          {/* Footer info */}
          <div className="apd-footer-note">
            Dữ liệu được cập nhật vào {prediction.updatedAt || 'Hôm nay'}. Nguồn: {prediction.methodology?.dataSources?.join(', ') || 'HomeMatch Analytics, Batdongsan.com.vn, Sở Xây dựng TP.HCM, Google Maps'}
          </div>
        </div>
      </div>
    </AreaPredictionContext.Provider>
  );
};

export default AreaPredictionDetails;
