import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate, useLocation } from 'react-router-dom';
import { ChevronRight, ArrowLeft } from 'lucide-react';
import './LandDetails.css';

import { mockLands } from '../../data/mockLands';

// Components
import LandGallery from './components/MainContent/LandGallery';
import LandHeader from './components/MainContent/LandHeader';
import LandSpecs from './components/MainContent/LandSpecs';
import LandLocationMap from './components/MainContent/LandLocationMap';
import LandActualImages from './components/MainContent/LandActualImages';
import DesignSuggestions from './components/MainContent/DesignSuggestions';
import AIAdvisorBanner from './components/MainContent/AIAdvisorBanner';

import LandPricingCard from './components/Sidebar/LandPricingCard';
import LegalInfo from './components/Sidebar/LegalInfo';
import KeyFeatures from './components/Sidebar/KeyFeatures';
import SellerProfile from './components/Sidebar/SellerProfile';
import QuickCompare from './components/Sidebar/QuickCompare';
import BankLoanEstimator from '../PropertyDetails/components/Sidebar/BankLoanEstimator';
import SimilarLands from './components/SimilarLands/SimilarLands';

const landImageSets = {
  'dat-001': ['/images/muadat/land-1.jpg', '/images/muadat/land-2.jpg', '/images/muadat/land_plot_1.png', '/images/muadat/land-4.jpg'],
  'dat-002': ['/images/muadat/land-2.jpg', '/images/muadat/land-1.jpg', '/images/muadat/land-3.jpg', '/images/muadat/land-5.jpg'],
  'dat-003': ['/images/muadat/land-3.jpg', '/images/muadat/land-4.jpg', '/images/muadat/land-5.jpg', '/images/muadat/land_plot_1.png'],
  'dat-004': ['/images/muadat/land-4.jpg', '/images/muadat/land-5.jpg', '/images/muadat/land-1.jpg', '/images/muadat/land_plot_2.png'],
  'dat-005': ['/images/muadat/land-5.jpg', '/images/muadat/land-3.jpg', '/images/muadat/land-2.jpg', '/images/muadat/land_plot_3.png'],
};

const normalizeLandImages = (land) => {
  if (!land) return land;
  const key = String(land.id).startsWith('dat-')
    ? String(land.id)
    : `dat-${String(land.id).padStart(3, '0')}`;
  const images = landImageSets[key] || [
    land.img || '/images/muadat/land-1.jpg',
    '/images/muadat/land-2.jpg',
    '/images/muadat/land-3.jpg',
    '/images/muadat/land-4.jpg',
  ];
  return { ...land, img: images[0], images };
};

const LandDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [land, setLand] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    
    const requestedLandId = String(id).replace(/^dat-0*/, '');
    const cleanId = parseInt(requestedLandId, 10) || requestedLandId;
    const foundLand = mockLands.find((l) => {
      const landId = String(l.id);
      return landId === String(id)
        || landId.replace(/^dat-0*/, '') === String(requestedLandId);
    });

    // Fetch from backend API FIRST
    const fetchLand = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/v1/lands/${cleanId}`);
        if (res.ok) {
          const data = await res.json();
          const l = data.data;
          const landImages = (l.images && l.images.length > 0) 
            ? l.images 
            : (l.Image ? [l.Image] : (foundLand?.images || ['/images/muadat/land-1.jpg', '/images/muadat/land-2.jpg']));

          const fullAddress = l.Address 
            ? `${l.Address}${l.Ward ? ', ' + l.Ward : ''}${l.District ? ', ' + l.District : ''}${l.City ? ', ' + l.City : ''}`
            : (l.City ? `TP. ${l.City}` : (foundLand?.location || 'TP. Hồ Chí Minh'));

          const dimStr = (l.Frontage && l.Depth) 
            ? `${l.Frontage}x${l.Depth}m` 
            : (foundLand?.dimensions || (l.Frontage ? `Mặt tiền ${l.Frontage}m` : '10x20m'));

          const priceVal = parseFloat(l.Price) || foundLand?.priceVal || 1850000000;
          const priceFormatted = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(priceVal);

          const baseMock = foundLand ? normalizeLandImages(foundLand) : {};

          setLand({
            ...baseMock,
            id: l.LandId,
            title: l.Title || foundLand?.title || 'Đất nền vị trí đẹp',
            location: fullAddress,
            price: priceFormatted,
            priceVal: priceVal,
            area: l.Area || foundLand?.area || 200,
            dimensions: dimStr,
            direction: l.Direction || foundLand?.direction || 'Đông Nam',
            images: landImages,
            img: landImages[0],
            tags: [l.ZoningType || 'Đất thổ cư', l.ApprovalStatus === 'Active' ? 'Đang bán' : (l.ApprovalStatus || 'Đang bán')],
            description: l.Description || foundLand?.description || 'Khu đất vị trí vàng, mặt tiền đường lớn, sổ hồng riêng chính chủ, xây dựng tự do.',
            features: [
              l.ZoningType || foundLand?.zoningType || 'Đất thổ cư 100%',
              l.LegalStatus || foundLand?.legalStatus || 'Sổ hồng riêng',
              l.RoadWidth ? `Đường trước đất ${l.RoadWidth}m` : (foundLand?.roadWidth ? `Đường ${foundLand.roadWidth}m` : 'Mặt tiền thông thoáng 12m'),
              'Đã cắm mốc ranh giới rõ ràng'
            ]
          });
          setLoading(false);
          return;
        }
      } catch (err) {
        console.warn('Backend fetch failed, falling back to local data:', err);
      }

      // Fallback to location.state.land
      if (location.state && location.state.land) {
        setLand(normalizeLandImages(location.state.land));
        setLoading(false);
        return;
      }

      // Fallback to foundLand or default mock
      if (foundLand) {
        setLand(normalizeLandImages(foundLand));
      } else if (mockLands.length > 0) {
        setLand(normalizeLandImages(mockLands[0]));
      }
      setLoading(false);
    };

    fetchLand();
  }, [id, location]);

  if (loading) {
    return <div style={{ padding: '100px', textAlign: 'center' }}>Đang tải dữ liệu...</div>;
  }

  if (!land) {
    return (
      <div style={{ padding: '100px 20px', textAlign: 'center', minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <h2>Không tìm thấy thông tin khu đất.</h2>
        <p style={{ color: '#64748b', marginBottom: '24px' }}>Mảnh đất bạn đang tìm kiếm có thể đã bị gỡ hoặc không tồn tại.</p>
        <button 
          onClick={() => navigate('/mua-dat')}
          style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', backgroundColor: '#EA580C', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600 }}
        >
          <ArrowLeft size={18} />
          Quay lại trang Mua đất
        </button>
      </div>
    );
  }

  // Mock data for the layout
  const landData = {
    title: 'Lô đất 5x20m, đường số 12, P. Bình Thọ',
    price: '3.20 tỷ',
  };

  return (
    <div className="ld-page">
      <div className="ld-container">
        
        {/* Breadcrumb */}
        <div className="ld-breadcrumb">
          <Link to="/">Trang chủ</Link>
          <ChevronRight size={14} />
          <Link to="/mua-dat">Mua đất</Link>
          <ChevronRight size={14} />
          <span>{land.address?.province || land.city || 'TP. Hồ Chí Minh'}</span>
          <ChevronRight size={14} />
          <span>{land.address?.district || land.district || 'Thủ Đức'}</span>
          <ChevronRight size={14} />
          <span className="ld-current">{land.title}</span>
        </div>

        {/* Main Layout */}
        <div className="ld-main-layout">
          {/* Left Column (65%) */}
          <div className="ld-main-content">
            <LandGallery land={land} />
            <LandHeader land={land} />
            <LandSpecs land={land} />
            <LandLocationMap land={land} />
            <LandActualImages land={land} />
            <DesignSuggestions land={land} />
            <AIAdvisorBanner land={land} />
          </div>

          {/* Right Column (35%) */}
          <div className="ld-sidebar">
            <LandPricingCard land={land} />
            <BankLoanEstimator property={land} />
            <LegalInfo land={land} />
            <KeyFeatures land={land} />
            <SellerProfile land={land} />
            <QuickCompare land={land} />
          </div>
        </div>

        {/* Similar Lands */}
        <SimilarLands land={land} />

      </div>
    </div>
  );
};

export default LandDetails;
