import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import './BuyHouse.css';
import SearchBanner from './components/SearchBanner';
import FilterSidebar from './components/FilterSidebar';
import PropertyList from './components/PropertyList';
import SidebarWidgets from './components/SidebarWidgets';

const BuyHouse = () => {
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    searchQuery: searchParams.get('search') || searchParams.get('q') || '',
    location: searchParams.get('location') || searchParams.get('city') || '',
    categories: searchParams.get('type') ? [searchParams.get('type')] : (searchParams.get('category') ? [searchParams.get('category')] : []),
    bedrooms: Number(searchParams.get('bedrooms')) || 0,
    priceRange: searchParams.get('priceRange') || '',
    areaRange: searchParams.get('areaRange') || '',
    amenities: []
  });

  useEffect(() => {
    const q = searchParams.get('search') || searchParams.get('q');
    const type = searchParams.get('type') || searchParams.get('category');
    const loc = searchParams.get('location') || searchParams.get('city');
    if (q !== null || type !== null || loc !== null) {
      setFilters(prev => ({
        ...prev,
        ...(q !== null && { searchQuery: q }),
        ...(type !== null && { categories: type ? [type] : [] }),
        ...(loc !== null && { location: loc })
      }));
    }
  }, [searchParams]);
  
  const [sortOption, setSortOption] = useState('relevance');

  return (
    <div className="buy-house-page">
      <SearchBanner filters={filters} setFilters={setFilters} />
      <div className="container">
        <div className="buy-house-layout">
          <FilterSidebar filters={filters} setFilters={setFilters} />
          <div className="center-column">
            <PropertyList filters={filters} sortOption={sortOption} setSortOption={setSortOption} />
          </div>
          <SidebarWidgets />
        </div>
      </div>
    </div>
  );
};

export default BuyHouse;
