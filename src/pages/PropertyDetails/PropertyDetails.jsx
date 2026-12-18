import React, { useEffect } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import './PropertyDetails.css';

import PropertyGallery from './components/MainContent/PropertyGallery';
import PropertyHeader from './components/MainContent/PropertyHeader';
import DetailedSpecs from './components/MainContent/DetailedSpecs';
import PropertyFloorPlans from './components/MainContent/PropertyFloorPlans';
import InteriorImages from './components/MainContent/InteriorImages';
import LocationAmenities from './components/MainContent/LocationAmenities';

import PricingCard from './components/Sidebar/PricingCard';
import ArchitectCard from './components/Sidebar/ArchitectCard';
import ConsultationForm from './components/Sidebar/ConsultationForm';
import BankLoanEstimator from './components/Sidebar/BankLoanEstimator';
import WhyChooseThis from './components/Sidebar/WhyChooseThis';

import { properties } from '../../data/mockProperties';
import { normalizePropertyAssets } from '../../data/propertyAssets';
import SimilarProperties from './components/SimilarProperties/SimilarProperties';

const PropertyDetails = () => {
  const { id } = useParams();
  const location = useLocation();
  
  const [property, setProperty] = React.useState(null);
  const [loading, setLoading] = React.useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);

    const fetchProperty = async () => {
      const propertyId = parseInt(id) || id;
      const cleanId = typeof propertyId === 'number' ? propertyId : (parseInt(String(propertyId).replace(/\D/g, ''), 10) || 1);
      const mockMatch = properties.find(p => p.id == propertyId || p.id == cleanId);

      // 1. Try fetching from backend API FIRST
      try {
        const res = await fetch(`http://localhost:5000/api/v1/properties/${cleanId}`);
        if (res.ok) {
          const data = await res.json();
          const p = data.data || data;
          const rawImg = Array.isArray(p.Image) ? p.Image[0] : p.Image;
          const houseNumMatch = rawImg?.match(/nha-(\d+)/) || (p.images && p.images[0]?.match(/nha-(\d+)/));
          const houseNum = houseNumMatch 
            ? parseInt(houseNumMatch[1], 10)
            : ((((parseInt(p.PropertyId) || 1) - 1) % 4) + 1);
          const cardImg = rawImg || (p.images && p.images.length > 0 ? p.images[0] : `/images/muanha/nha-${houseNum}.jpg`);
          const previews = (p.images && p.images.length >= 5)
            ? p.images
            : Array.from({ length: 10 }, (_, i) => `/images/muanha/preview/nha-${houseNum}.${i + 1}.png`);
          
          let parsedFeatures = ['Hồ bơi', 'Sân vườn', 'Garage', 'Smart Home'];
          if (p.Amenities) {
            try {
              parsedFeatures = typeof p.Amenities === 'string' ? JSON.parse(p.Amenities) : p.Amenities;
            } catch {
              parsedFeatures = [p.Amenities];
            }
          } else if (mockMatch?.features) {
            parsedFeatures = mockMatch.features;
          }

          const priceVal = parseFloat(p.Price) || mockMatch?.priceVal || 5850000000;
          const priceFormatted = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(priceVal);

          const baseMock = mockMatch ? normalizePropertyAssets(mockMatch) : {};

          setProperty({
            ...baseMock,
            id: p.PropertyId,
            title: p.Title || mockMatch?.title || 'Nhà phố hiện đại',
            location: p.Address ? `${p.Address}, ${p.City || 'TP. Hồ Chí Minh'}` : (p.City ? `TP. ${p.City}` : (mockMatch?.location || 'TP. Hồ Chí Minh')),
            category: p.PropertyType === 'Villa' || (p.Title && p.Title.toLowerCase().includes('biệt thự')) ? 'biet-thu' : 'nha-pho',
            propertyType: p.PropertyType || mockMatch?.propertyType || 'Căn hộ',
            beds: p.Bedrooms || mockMatch?.beds || 3,
            baths: p.Bathrooms || mockMatch?.baths || 2,
            area: p.Area || mockMatch?.area || 100,
            floors: p.Floors || mockMatch?.floors || 3,
            direction: p.Direction || mockMatch?.direction || 'Đông Nam',
            furnishing: p.Furnishing || mockMatch?.furnishing || 'Cơ bản',
            legalStatus: p.LegalStatus || mockMatch?.legalStatus || 'Sổ hồng riêng',
            has360: !!(p.Has360 || p.VirtualTourUrl || mockMatch?.has360),
            virtualTourUrl: p.VirtualTourUrl || mockMatch?.virtualTourUrl || null,
            price: priceFormatted,
            priceVal: priceVal,
            image: cardImg,
            img: cardImg,
            previews: previews,
            images: previews.includes(cardImg) ? previews : [cardImg, ...previews],
            desc: p.Description || mockMatch?.desc || 'Bất động sản chất lượng cao, vị trí đắc địa, pháp lý minh bạch hoàn chỉnh.',
            features: Array.isArray(parsedFeatures) ? parsedFeatures : ['Hồ bơi', 'Sân vườn', 'Garage'],
            author: { name: p.AuthorName || mockMatch?.author?.name || 'Đại lý HomeMatch', avatar: '/avatars/anime_1.jpg', verified: true }
          });
          setLoading(false);
          return;
        }
      } catch (apiErr) {
        console.warn('Backend fetch failed, trying local data:', apiErr);
      }

      // 2. Fallback to location state
      if (location.state?.property) {
        setProperty(normalizePropertyAssets(location.state.property));
        setLoading(false);
        return;
      }

      // 3. Fallback to mock data if backend fails
      if (mockMatch) {
        setProperty(normalizePropertyAssets(mockMatch));
      } else if (properties.length > 0) {
        setProperty(normalizePropertyAssets(properties[0]));
      }
      setLoading(false);
    };
    fetchProperty();
  }, [id, location.state]);

  if (loading) {
    return (
      <div className="pd-page" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
        <div className="spinner" style={{ width: '40px', height: '40px', border: '3px solid #f3f3f3', borderTop: '3px solid #EA580C', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
        <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="pd-page" style={{ padding: '100px 20px', textAlign: 'center' }}>
        <h2>Không tìm thấy bất động sản</h2>
        <p>Bất động sản bạn đang tìm kiếm không tồn tại hoặc đã bị gỡ.</p>
        <Link to="/mua-nha" style={{ color: '#EA580C', fontWeight: '500', marginTop: '20px', display: 'inline-block' }}>
          Quay lại danh sách Mua nhà
        </Link>
      </div>
    );
  }

  return (
    <div className="pd-page">
      <div className="pd-container">
        {/* Breadcrumb */}
        <div className="pd-breadcrumb">
          <Link to="/">Trang chủ</Link>
          <ChevronRight size={14} />
          <Link to="/mua-nha">Mua nhà</Link>
          <ChevronRight size={14} />
          <Link to="/mua-nha">{property.category === 'nha-pho' ? 'Nhà phố' : property.category === 'biet-thu' ? 'Biệt thự' : property.category === 'chung-cu' ? 'Chung cư' : property.category === 'shophouse' ? 'Shophouse' : 'Nhà bán'}</Link>
          <ChevronRight size={14} />
          <span className="current">{property.title}</span>
        </div>

        {/* 2-Column Main Layout */}
        <div className="pd-layout-grid">
          {/* Main Content (Left) */}
          <div className="pd-main-content">
            <PropertyGallery property={property} />
            <PropertyHeader property={property} />
            <DetailedSpecs property={property} />
            <PropertyFloorPlans property={property} />
            <InteriorImages property={property} />
            <LocationAmenities property={property} />
          </div>

          {/* Sidebar (Right) */}
          <div className="pd-sidebar">
            <PricingCard property={property} />
            <ArchitectCard property={property} />
            <ConsultationForm property={property} />
            <BankLoanEstimator property={property} />
            <WhyChooseThis property={property} />
          </div>
        </div>

        {/* Bottom */}
        <SimilarProperties property={property} />
      </div>
    </div>
  );
};

export default PropertyDetails;
