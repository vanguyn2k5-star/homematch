import React, { useState, useEffect } from 'react';
import { ShieldCheck, FileCheck, Headset,  ArrowRight } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import './BuyLand.css';
import SearchBanner from './components/SearchBanner';
import FilterSidebar from './components/FilterSidebar';
import PropertyList from './components/PropertyList';
import SidebarWidgets from './components/SidebarWidgets';

const BuyLand = () => {
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    searchQuery: searchParams.get('search') || searchParams.get('q') || '',
    categories: searchParams.get('type') ? [searchParams.get('type')] : (searchParams.get('category') ? [searchParams.get('category')] : []),
    priceRange: searchParams.get('priceRange') || '',
    areaRange: searchParams.get('areaRange') || '',
    amenities: []
  });
  const [sortOption, setSortOption] = useState('relevance');

  useEffect(() => {
    const q = searchParams.get('search') || searchParams.get('q');
    const type = searchParams.get('type') || searchParams.get('category');
    if (q !== null || type !== null) {
      setFilters(prev => ({
        ...prev,
        ...(q !== null && { searchQuery: q }),
        ...(type !== null && { categories: type ? [type] : [] })
      }));
    }
  }, [searchParams]);

  return (
    <div className="buy-land-page">
      <div className="container">
        <SearchBanner filters={filters} setFilters={setFilters} />
        <div className="buy-land-layout">
          <FilterSidebar filters={filters} setFilters={setFilters} />
          <div className="center-column">
            <PropertyList filters={filters} sortOption={sortOption} setSortOption={setSortOption} />
          </div>
          <SidebarWidgets />
        </div>
        
        <div className="trust-features-block" style={{
          background: '#fff',
          borderRadius: '16px',
          padding: '24px 0',
          display: 'flex',
          alignItems: 'center',
          marginBottom: '24px',
          boxShadow: '0 4px 16px rgba(0,0,0,0.02)',
          border: '1px solid #F3F4F6'
        }}>
          {[
            { icon: ShieldCheck, title: 'Pháp lý minh bạch', desc: 'Kiểm tra giấy tờ kỹ lưỡng' },
            { icon: FileCheck, title: 'Thông tin chính xác', desc: 'Cập nhật liên tục mỗi ngày' },
            { icon: Headset, title: 'Hỗ trợ tận tâm', desc: 'Tư vấn 24/7 miễn phí' },
            { icon: ShieldCheck, title: 'Giao dịch an toàn', desc: 'Bảo vệ quyền lợi khách hàng' }
          ].map((feature, index) => (
            <div key={index} style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '16px',
              flex: 1,
              padding: '0 32px',
              borderRight: index < 3 ? '1px solid #F3F4F6' : 'none'
            }}>
              <div style={{
                minWidth: '56px',
                height: '56px',
                borderRadius: '50%',
                background: '#FDF6EA',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#065F46'
              }}>
                <feature.icon size={26} strokeWidth={1.5} />
              </div>
              <div>
                <div style={{ fontWeight: '700', color: '#111827', fontSize: '15px', marginBottom: '4px' }}>{feature.title}</div>
                <div style={{ fontSize: '13px', color: '#6B7280', lineHeight: '1.4' }}>{feature.desc}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="bottom-promo-banner" style={{
          borderRadius: '16px',
          padding: '48px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '24px',
          backgroundImage: 'url(/images/muadat/promo-mua-dat.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          position: 'relative',
          boxShadow: '0 12px 32px rgba(0,0,0,0.1)',
          border: '1px solid #E5E7EB'
        }}>
          <div style={{ position: 'relative', zIndex: 2 }}>
            <h3 style={{ color: '#064E3B', fontSize: '28px', fontWeight: '800', marginBottom: '8px' }}>Không tìm thấy mảnh đất ưng ý?</h3>
            <p style={{ color: '#047857', fontSize: '16px', fontWeight: '500' }}>Để lại nhu cầu, chúng tôi sẽ tìm giúp bạn những lô đất phù hợp nhất!</p>
          </div>
          <Link to="/lien-he" style={{
            background: '#fff',
            color: '#064E3B',
            padding: '14px 28px',
            borderRadius: '8px',
            fontWeight: '700',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            position: 'relative',
            zIndex: 2,
            fontSize: '15px',
            textDecoration: 'none'
          }}>Để lại nhu cầu <ArrowRight size={18} /></Link>
        </div>
      </div>
    </div>
  );
};

export default BuyLand;
