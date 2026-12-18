import React from 'react';
import { Link } from 'react-router-dom';
import './SidebarWidgets.css';

const topics = [
  'Nhà đẹp', 'Kiến trúc BĐS', 'Phong thủy',
  'Thiết kế nội thất', 'Kinh nghiệm hay', 'Pháp lý BĐS'
];

const PopularTopicsWidget = () => {
  return (
    <div className="nd-widget">
      <h3 className="nd-widget-title">Chủ đề nổi bật</h3>
      <div className="nd-topics-list">
        {topics.map((topic, index) => (
          <Link to={`/tin-tuc?search=${encodeURIComponent(topic)}`} key={index} className="nd-topic-tag" style={{ textDecoration: 'none' }}>
            #{topic}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default PopularTopicsWidget;
