import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useArticles } from '../../../context/ArticlesContext';
import './NewsHero.css';

const NewsHero = () => {
  const { search, setSearch } = useArticles();
  const [inputValue, setInputValue] = React.useState(search || '');
  const navigate = useNavigate();

  // Đồng bộ giá trị từ Context vào Input (khi search context thay đổi từ bên ngoài như URL hoặc Sidebar)
  React.useEffect(() => {
    setInputValue(search || '');
  }, [search]);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearch(inputValue);
    // Cập nhật cả URL để khi share link giữ nguyên bộ lọc
    navigate(`/tin-tuc?search=${encodeURIComponent(inputValue)}`);
  };

  const handleTagClick = (tag, e) => {
    e.preventDefault();
    setInputValue(tag);
    setSearch(tag);
    navigate(`/tin-tuc?search=${encodeURIComponent(tag)}`);
  };

  return (
    <section className="news-hero">
      <div className="news-hero-bg">
        <img src="/images/News/hero-banner.png" alt="News Hero Banner" />
        <div className="news-hero-gradient"></div>
      </div>
      <div className="container">
        <div className="news-hero-inner">
          <div className="news-hero-content">
            <h1>Tin tức & Kiến thức</h1>
            <p>
              Cập nhật xu hướng mới nhất, kiến thức chuyên sâu và<br />
              thông tin hữu ích trong lĩnh vực bất động sản, kiến trúc & xây dựng.
            </p>
            
            <form className="news-search-box" onSubmit={handleSearch}>
              <div className="search-input-wrapper">
                <Search className="search-icon" size={20} color="#64748B" />
                <input 
                  type="text" 
                  placeholder="Tìm kiếm bài viết, chủ đề bạn quan tâm..." 
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                />
              </div>
              <button 
                type="submit"
                className="search-btn" 
                onClick={(e) => { 
                  const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); 
                }}
              >
                Tìm kiếm
              </button>
            </form>
            
            <div className="trending-searches">
              <span>Xu hướng tìm kiếm:</span>
              <div className="tags">
                <a href="#" onClick={(e) => handleTagClick('nhà 3 tầng', e)}>Nhà 3 tầng</a>
                <a href="#" onClick={(e) => handleTagClick('phong thủy', e)}>Phong thủy nhà ở</a>
                <a href="#" onClick={(e) => handleTagClick('chi phí xây dựng', e)}>Chi phí xây dựng</a>
                <a href="#" onClick={(e) => handleTagClick('nội thất', e)}>Nội thất hiện đại</a>
                <a href="#" onClick={(e) => handleTagClick('thông minh', e)}>Nhà thông minh</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsHero;
