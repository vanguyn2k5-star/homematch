import React, { useEffect } from 'react';
import SearchHero from './components/SearchHero';
import SearchSidebar from './components/SearchSidebar';
import SearchContent from './components/SearchContent';
import SearchRightSidebar from './components/SearchRightSidebar';
import './SearchResults.css';

const SearchResults = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="search-page-wrapper">
      <div className="search-page-container container">
        <SearchHero />
        
        <div className="search-main-layout">
          <aside className="search-left-col">
            <SearchSidebar />
          </aside>
          
          <main className="search-center-col">
            <SearchContent />
          </main>
          
          <aside className="search-right-col">
            <SearchRightSidebar />
          </aside>
        </div>
      </div>
    </div>
  );
};

export default SearchResults;
