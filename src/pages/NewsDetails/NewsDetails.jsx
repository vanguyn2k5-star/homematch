import React, { useEffect } from 'react';
import { ChevronRight } from 'lucide-react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useArticles } from '../../context/ArticlesContext';
import './NewsDetails.css';

import ArticleHeader from './components/MainSection/ArticleHeader';
import ArticleContent from './components/MainSection/ArticleContent';
import ArticleFeedback from './components/MainSection/ArticleFeedback';

import AuthorWidget from './components/Sidebar/AuthorWidget';
import StickyTocWidget from './components/Sidebar/StickyTocWidget';
import RelatedArticlesWidget from './components/Sidebar/RelatedArticlesWidget';
import PopularTopicsWidget from './components/Sidebar/PopularTopicsWidget';
import NewsletterWidget from './components/Sidebar/NewsletterWidget';
import FindArchitectBanner from './components/Sidebar/FindArchitectBanner';

const NewsDetails = () => {
  const { articleId } = useParams();
  const { getArticleById } = useArticles();
  const navigate = useNavigate();
  
  const article = getArticleById(articleId);

  useEffect(() => {
    window.scrollTo(0, 0);
    
    if (article) {
      document.title = `${article.title} | HomeMatch`;
      
      // Update meta tags
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) {
        metaDescription.setAttribute('content', article.excerpt || '');
      }

      let ogTitle = document.querySelector('meta[property="og:title"]');
      if (!ogTitle) {
        ogTitle = document.createElement('meta');
        ogTitle.setAttribute('property', 'og:title');
        document.head.appendChild(ogTitle);
      }
      ogTitle.setAttribute('content', article.title);

      let ogDesc = document.querySelector('meta[property="og:description"]');
      if (!ogDesc) {
        ogDesc = document.createElement('meta');
        ogDesc.setAttribute('property', 'og:description');
        document.head.appendChild(ogDesc);
      }
      ogDesc.setAttribute('content', article.excerpt || '');

      let ogImage = document.querySelector('meta[property="og:image"]');
      if (!ogImage) {
        ogImage = document.createElement('meta');
        ogImage.setAttribute('property', 'og:image');
        document.head.appendChild(ogImage);
      }
      ogImage.setAttribute('content', article.thumbnail || '');
      
      let canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', window.location.href);
    }
  }, [articleId, article]);

  if (!article) {
    return (
      <div className="nd-page" style={{ padding: '100px 20px', textAlign: 'center' }}>
        <h2>Không tìm thấy bài viết</h2>
        <p style={{ color: '#64748B', marginTop: '16px', marginBottom: '24px' }}>Bài viết bạn đang tìm kiếm không tồn tại hoặc đã bị xóa.</p>
        <button 
          onClick={() => navigate('/tin-tuc')}
          style={{ padding: '10px 24px', background: '#0F172A', color: 'white', borderRadius: '8px', cursor: 'pointer' }}
        >
          Quay lại Tin tức
        </button>
      </div>
    );
  }

  return (
    <div className="nd-page">
      <div className="nd-container">
        {/* Breadcrumb */}
        <div className="nd-breadcrumb">
          <Link to="/">Trang chủ</Link>
          <ChevronRight size={14} />
          <Link to="/tin-tuc">Tin tức</Link>
          <ChevronRight size={14} />
          <Link to={`/tin-tuc?category=${article.category}`}>{article.category}</Link>
          <ChevronRight size={14} />
          <span>{article.title}</span>
        </div>

        {/* 2-column Layout */}
        <div className="nd-layout">
          {/* Main Content */}
          <div className="nd-main">
            <ArticleHeader article={article} />
            <ArticleContent article={article} />
            <ArticleFeedback article={article} />
          </div>

          {/* Sidebar */}
          <div className="nd-sidebar">
            <AuthorWidget article={article} />
            <RelatedArticlesWidget article={article} />
            <PopularTopicsWidget />
            <NewsletterWidget />
            <FindArchitectBanner article={article} />
            <StickyTocWidget article={article} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsDetails;
