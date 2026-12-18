import React, { useMemo } from 'react';
import './SidebarWidgets.css';

const StickyTocWidget = ({ article }) => {
  const headings = useMemo(() => {
    if (!article) return [];
    
    // Đặc tả cho bài viết mẫu art-006
    if (article.id === 'art-006') {
      return [
        { id: 'sec-1', text: '1. Xu hướng thiết kế nhà phố 3 tầng 2024', level: 'h2' },
        { id: 'sec-2', text: '2. 10+ Mẫu nhà phố hiện đại 3 tầng đẹp', level: 'h2' },
        { id: 'sec-2-1', text: '2.1. Mẫu nhà phố 3 tầng mặt tiền 4m', level: 'h3' },
        { id: 'sec-2-2', text: '2.2. Mẫu nhà phố 3 tầng mặt tiền 5m', level: 'h3' },
        { id: 'sec-2-3', text: '2.3. Mẫu nhà phố 3 tầng mặt tiền 6m', level: 'h3' },
        { id: 'sec-2-4', text: '2.4. Mẫu nhà phố 3 tầng 2 mặt tiền', level: 'h3' },
        { id: 'sec-3', text: '3. Chi phí xây nhà phố 3 tầng hiện đại', level: 'h2' },
        { id: 'sec-4', text: '4. Kinh nghiệm thiết kế & xây dựng', level: 'h2' },
      ];
    }
    
    if (!article.content) return [];
    
    // Tách h2, h3 cho các bài viết khác
    const regex = /<(h[23])[^>]*>(.*?)<\/\1>/gi;
    const matches = [];
    let match;
    let index = 0;
    while ((match = regex.exec(article.content)) !== null) {
      const text = match[2].replace(/<[^>]+>/g, '');
      matches.push({
        id: `heading-${index}`,
        text,
        level: match[1].toLowerCase()
      });
      index++;
    }
    return matches;
  }, [article]);

  const scrollToHeading = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  if (headings.length === 0) return null;

  return (
    <div className="nd-widget nd-sticky-toc">
      <h3 className="nd-widget-title">Nội dung bài viết</h3>
      <div className="nd-toc-list">
        {headings.map(h => (
          <a 
            key={h.id} 
            href={`#${h.id}`} 
            className={h.level === 'h3' ? 'toc-sub' : ''}
            onClick={(e) => scrollToHeading(e, h.id)}
          >
            {h.text}
          </a>
        ))}
      </div>
    </div>
  );
};

export default StickyTocWidget;
