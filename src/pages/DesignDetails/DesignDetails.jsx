import React, { useEffect, useState } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import ErrorBoundary from '../../components/ErrorBoundary';
import { ChevronRight } from 'lucide-react';
import './DesignDetails.css';

import DesignGallery from './components/MainContent/DesignGallery';
import DesignTabs from './components/MainContent/DesignTabs';
import DesignFloorPlans from './components/MainContent/DesignFloorPlans';
import DesignSpecsCost from './components/MainContent/DesignSpecsCost';
import DesignReviews from './components/MainContent/DesignReviews';
import ActionButtons from './components/Sidebar/ActionButtons';

import DesignInfo from './components/MainContent/DesignInfo';
import PricingCard from './components/Sidebar/PricingCard';
import ArchitectCard from './components/Sidebar/ArchitectCard';
import SimilarDesigns from './components/Sidebar/SimilarDesigns';
import ConsultationCard from './components/Sidebar/ConsultationCard';

import { mockDesigns } from '../../data/mockDesigns';
import { normalizeDesignAssets } from '../../data/designAssets';

const DesignDetails = () => {
  const { id } = useParams();
  const location = useLocation();
  const [design, setDesign] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);

    const cleanId = id ? id.toString().replace(/\D/g, '') : '';
    const numericId = parseInt(cleanId || id, 10) || 1;
    const mockMatch = mockDesigns.find(d => 
      d.id === numericId || 
      d.id?.toString() === id?.toString()
    );

    const fetchDesign = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/v1/designs/${numericId}`);
        if (res.ok) {
          const data = await res.json();
          const d = data.data;

          const baseMock = mockMatch ? normalizeDesignAssets(mockMatch) : {};

          // Keep rich previews gallery (8-10 images) if backend only returns 1 single primary image
          const previewList = (mockMatch?.previews && mockMatch.previews.length > 1)
            ? mockMatch.previews
            : (baseMock?.previews && baseMock.previews.length > 1)
              ? baseMock.previews
              : ((d.images && d.images.length > 1) ? d.images : [
                  d.Image || '/images/thiet-ke/design-1.jpg',
                  '/images/thiet-ke/preview/modern-024-1.jpg',
                  '/images/thiet-ke/preview/modern-024-2.jpg',
                  '/images/thiet-ke/preview/modern-024-3.jpg',
                  '/images/thiet-ke/preview/modern-024-4.jpg',
                  '/images/thiet-ke/preview/modern-024-5.jpg',
                  '/images/thiet-ke/preview/modern-024-6.jpg',
                  '/images/thiet-ke/preview/modern-024-7.jpg'
                ]);

          const galleryList = (d.images && d.images.length > 1)
            ? d.images
            : previewList;

          const priceVal = parseFloat(d.EstimatedCost) || (mockMatch?.priceVal || 12000000);
          const priceFormatted = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(priceVal);
          const originalPrice = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(Math.round(priceVal * 1.25));

          setDesign({
            ...baseMock,
            id: d.DesignId,
            title: d.Title || mockMatch?.title || 'Thiết kế kiến trúc hiện đại',
            category: d.Category || mockMatch?.category || 'nha-pho',
            style: d.Style || mockMatch?.style || 'Hiện đại',
            specs: d.Specs || mockMatch?.specs || `${d.Floors || 3} tầng • ${d.Bedrooms || 3} phòng ngủ • ${d.Area || 100}m²`,
            price: priceFormatted,
            priceVal: priceVal,
            originalPrice: originalPrice,
            image: d.Image || galleryList[0],
            img: d.Image || galleryList[0],
            images: galleryList,
            previews: previewList,
            rating: d.Rating || mockMatch?.rating || 4.9,
            reviews: d.Reviews || mockMatch?.reviews || 128,
            views: d.Views || mockMatch?.views || 3120,
            tags: Array.isArray(d.Tags) ? d.Tags : (mockMatch?.tags || ['Bán chạy', d.Style || 'Hiện đại']),
            description: d.Description || mockMatch?.description || 'Mẫu thiết kế kiến trúc hiện đại, tối ưu không gian sống và công năng sử dụng.',
            floors: d.Floors || mockMatch?.floors || 3,
            bedrooms: d.Bedrooms || mockMatch?.bedrooms || 3,
            bathrooms: d.Bathrooms || mockMatch?.bathrooms || 3,
            area: d.Area || mockMatch?.area || 100,
            frontage: d.Frontage || mockMatch?.frontage || 5,
            depth: d.Depth || mockMatch?.depth || 20,
            direction: d.Direction || mockMatch?.direction || 'Đông Nam',
            structure: d.Structure || mockMatch?.structure || 'Bê tông cốt thép',
            roofType: d.RoofType || mockMatch?.roofType || 'Mái bằng',
            floorPlans: (Array.isArray(d.FloorPlans) && d.FloorPlans.length > 0) ? d.FloorPlans : (mockMatch?.floorPlans || [
              { id: 'f1', title: 'Mặt bằng tầng 1', area: '100m²', img: '/images/thiet-ke/floorplan/modern-024-1.jpg' },
              { id: 'f2', title: 'Mặt bằng tầng 2', area: '100m²', img: '/images/thiet-ke/floorplan/modern-024-2.jpg' },
              { id: 'f3', title: 'Mặt bằng tầng 3', area: '80m²', img: '/images/thiet-ke/floorplan/modern-024-3.jpg' }
            ]),
            rooms: (Array.isArray(d.Rooms) && d.Rooms.length > 0) ? d.Rooms : (mockMatch?.rooms || [
              { name: 'Phòng khách', floor: 1 },
              { name: 'Bếp + Phòng ăn', floor: 1 },
              { name: 'Phòng ngủ 1', floor: 2 },
              { name: 'Phòng ngủ 2', floor: 2 },
              { name: 'Phòng thờ', floor: 3 }
            ]),
            specifications: (Array.isArray(d.Specifications) && d.Specifications.length > 0) ? d.Specifications : (mockMatch?.specifications || [
              { label: 'Diện tích xây dựng', value: `${d.Area || 100} m²` },
              { label: 'Mặt tiền', value: `${d.Frontage || 5} m` },
              { label: 'Chiều sâu', value: `${d.Depth || 20} m` },
              { label: 'Số tầng', value: `${d.Floors || 3} tầng` },
              { label: 'Hướng nhà', value: d.Direction || 'Đông Nam' },
              { label: 'Kết cấu', value: d.Structure || 'Bê tông cốt thép' },
              { label: 'Mái', value: d.RoofType || 'Mái bằng' }
            ]),
            virtualTour: {
              enabled: !!(d.Has360 || d.VirtualTourUrl || mockMatch?.virtualTour?.enabled),
              scenes: d.VirtualTourUrl ? [{ id: 's1', title: 'Toàn cảnh 360', image: d.VirtualTourUrl }] : (mockMatch?.virtualTour?.scenes || [])
            },
            architect: {
              name: d.AuthorName || mockMatch?.architect?.name || 'KTS. Trần Minh Đức',
              avatar: d.AuthorAvatar || mockMatch?.architect?.avatar || '/avatars/arch1.png',
              phone: d.AuthorPhone || '0981 234 567',
              email: d.AuthorEmail || 'duc.tran@homematch.vn'
            }
          });
          return;
        }
      } catch (err) {
        console.warn('Backend fetch failed, falling back to local dataset:', err);
      }

      // Fallback to location state or mock
      if (location.state?.design) {
        setDesign(normalizeDesignAssets(location.state.design));
      } else if (mockMatch) {
        setDesign(normalizeDesignAssets(mockMatch));
      } else if (mockDesigns.length > 0) {
        setDesign(normalizeDesignAssets(mockDesigns[0]));
      }
    };

    fetchDesign().finally(() => setLoading(false));
  }, [id, location.state]);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
        <div style={{ width: '40px', height: '40px', border: '3px solid #f3f3f3', borderTop: '3px solid #D97706', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
        <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (!design) {
    return (
      <div style={{ padding: '100px 20px', textAlign: 'center' }}>
        <h2>Không tìm thấy mẫu thiết kế</h2>
        <Link to="/thiet-ke" style={{ color: '#D97706', fontWeight: '500' }}>Quay lại thư viện thiết kế</Link>
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <div className="design-details-page-v2">
        <div className="dd-v2-container">
        {/* Breadcrumb */}
        <div className="design-breadcrumb-v2">
          <Link to="/">Trang chủ</Link>
          <ChevronRight size={14} />
          <Link to="/thiet-ke">Thiết kế</Link>
          <ChevronRight size={14} />
          <span className="current">{design.title}</span>
        </div>

        {/* 2-Column Main Layout */}
        <div className="dd-v2-layout">
          {/* Main Content (Left) */}
          <div className="dd-v2-main">
            {/* Top Row: Gallery + Info */}
            <div className="dd-v2-top-row">
              <DesignGallery design={design} />
              <DesignInfo design={design} />
            </div>

            <DesignTabs design={design} />
            
            <div className="dd-v2-sections">
              <section id="mat-bang" className="dd-v2-section">
                <DesignFloorPlans design={design} />
              </section>
              
              <section id="thong-so" className="dd-v2-section">
                <DesignSpecsCost design={design} />
              </section>

              <section id="danh-gia" className="dd-v2-section">
                <DesignReviews design={design} />
              </section>
            </div>
          </div>

          {/* Sidebar (Right) */}
          <div className="dd-v2-sidebar">
            <PricingCard design={design} />
            <ActionButtons design={design} />
            <ArchitectCard design={design} />
            <SimilarDesigns design={design} />
            <ConsultationCard design={design} />
          </div>
        </div>
      </div>
    </div>
    </ErrorBoundary>
  );
};

export default DesignDetails;
