import React, { createContext, useContext, useState, useMemo, useEffect } from 'react';
import { mockArticles } from '../data/mockArticles';

const ArticlesContext = createContext();

export const useArticles = () => {
  const context = useContext(ArticlesContext);
  if (!context) {
    throw new Error('useArticles must be used within an ArticlesProvider');
  }
  return context;
};

export const ArticlesProvider = ({ children }) => {
  const [articles] = useState(mockArticles);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Tất cả');
  const [sort, setSort] = useState('newest'); // newest, oldest, views, popular
  const [favorites, setFavorites] = useState(() => {
    try { return JSON.parse(localStorage.getItem('article_favorites')) || []; } catch (e) { return []; }
  });
  const [likedArticles, setLikedArticles] = useState(() => {
    try { return JSON.parse(localStorage.getItem('article_likes')) || []; } catch (e) { return []; }
  });
  const [dislikedArticles, setDislikedArticles] = useState(() => {
    try { return JSON.parse(localStorage.getItem('article_dislikes')) || []; } catch (e) { return []; }
  });

  // Lưu lại favorites mỗi khi thay đổi
  useEffect(() => {
    localStorage.setItem('article_favorites', JSON.stringify(favorites));
    localStorage.setItem('article_likes', JSON.stringify(likedArticles));
    localStorage.setItem('article_dislikes', JSON.stringify(dislikedArticles));
  }, [favorites, likedArticles, dislikedArticles]);

  const toggleFavorite = (articleId) => {
    setFavorites(prev => prev.includes(articleId) ? prev.filter(id => id !== articleId) : [...prev, articleId]);
  };

  const toggleLike = (articleId) => {
    setLikedArticles(prev => prev.includes(articleId) ? prev.filter(id => id !== articleId) : [...prev, articleId]);
    setDislikedArticles(prev => prev.filter(id => id !== articleId)); // Xóa khỏi dislike nếu có
  };

  const toggleDislike = (articleId) => {
    setDislikedArticles(prev => prev.includes(articleId) ? prev.filter(id => id !== articleId) : [...prev, articleId]);
    setLikedArticles(prev => prev.filter(id => id !== articleId)); // Xóa khỏi like nếu có
  };

  const getArticleBySlug = (slug) => {
    return articles.find(a => a.slug === slug) || null;
  };

  const getArticleById = (id) => {
    return articles.find(a => String(a.id) === String(id)) || null;
  };

  // Logic lọc và sort bài viết
  const filteredArticles = useMemo(() => {
    let result = [...articles];

    // Lọc theo keyword (tìm trong title, excerpt, tag, tác giả)
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(a => 
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        (a.tags && a.tags.some(t => t.toLowerCase().includes(q))) ||
        (a.author && a.author.name.toLowerCase().includes(q))
      );
    }

    // Lọc theo danh mục
    if (category !== 'Tất cả') {
      result = result.filter(a => a.category === category);
    }

    // Sort
    result.sort((a, b) => {
      if (sort === 'newest') {
        return new Date(b.publishedAt) - new Date(a.publishedAt);
      }
      if (sort === 'oldest') {
        return new Date(a.publishedAt) - new Date(b.publishedAt);
      }
      if (sort === 'views') {
        return b.views - a.views;
      }
      if (sort === 'popular') {
        return b.likes - a.likes;
      }
      return 0;
    });

    return result;
  }, [articles, search, category, sort]);

  const value = {
    articles,
    filteredArticles,
    search,
    setSearch,
    category,
    setCategory,
    sort,
    setSort,
    favorites,
    likedArticles,
    dislikedArticles,
    toggleFavorite,
    toggleLike,
    toggleDislike,
    getArticleBySlug,
    getArticleById,
    resetFilters: () => {
      setSearch('');
      setCategory('Tất cả');
      setSort('newest');
    }
  };

  return (
    <ArticlesContext.Provider value={value}>
      {children}
    </ArticlesContext.Provider>
  );
};
