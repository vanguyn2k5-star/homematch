import React from 'react';
import { useArticles } from '../../../context/ArticlesContext';
import { 
  IconAll,
  IconTrend,
  IconMarket,
  IconArch,
  IconFengshui,
  IconInterior,
  IconBuild,
  IconLegal,
  IconExp
} from './NewsIcons';
import './NewsCategories.css';

const categoriesList = [
  { id: 'all', name: 'Tất cả', icon: IconAll },
  { id: 'trend', name: 'Xu hướng', icon: IconTrend },
  { id: 'market', name: 'Thị trường BĐS', icon: IconMarket },
  { id: 'arch', name: 'Kiến trúc', icon: IconArch },
  { id: 'fengshui', name: 'Phong thủy', icon: IconFengshui },
  { id: 'interior', name: 'Nội thất', icon: IconInterior },
  { id: 'build', name: 'Xây dựng', icon: IconBuild },
  { id: 'legal', name: 'Pháp lý', icon: IconLegal },
  { id: 'exp', name: 'Kinh nghiệm', icon: IconExp },
];

const NewsCategories = () => {
  const { category, setCategory } = useArticles();

  return (
    <section className="news-categories">
      <div className="categories-list">
          {categoriesList.map(cat => {
            const Icon = cat.icon;
            const isActive = category === cat.name || (category === 'Tất cả' && cat.name === 'Tất cả');
            
            return (
              <div 
                key={cat.id} 
                className={`category-item ${isActive ? 'active' : ''}`}
                onClick={() => setCategory(cat.name)}
                style={{ cursor: 'pointer' }}
              >
                <div className="category-icon-circle">
                  <Icon size={28} strokeWidth={2.5} />
                </div>
                <span className="category-name">{cat.name}</span>
              </div>
            );
          })}
        </div>
    </section>
  );
};

export default NewsCategories;
