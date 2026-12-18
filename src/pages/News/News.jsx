import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useArticles } from '../../context/ArticlesContext';
import NewsHero from './components/NewsHero';
import NewsCategories from './components/NewsCategories';
import FeaturedArticle from './components/FeaturedArticle';
import LatestArticles from './components/LatestArticles';
import NewsSidebar from './components/NewsSidebar';
import NewsFeatures from './components/NewsFeatures';
import './News.css';

const News = () => {
  const [searchParams] = useSearchParams();
  const { setCategory, setSearch } = useArticles();

  useEffect(() => {
    const categoryParam = searchParams.get('category');
    const searchParam = searchParams.get('search');
    
    if (categoryParam) {
      setCategory(categoryParam);
    }
    
    if (searchParam) {
      setSearch(searchParam);
    }
  }, [searchParams, setCategory, setSearch]);

  return (
    <div className="news-page">
      <NewsHero />
      
      <div className="container">
        <div className="news-layout">
          <div className="news-main-content">
            <NewsCategories />
            <FeaturedArticle />
            <LatestArticles />
          </div>
          
          <div className="news-sidebar-content">
            <NewsSidebar />
          </div>
        </div>
      </div>
      
      <NewsFeatures />
    </div>
  );
};

export default News;
