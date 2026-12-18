import React from 'react';
import { 
  IconClipboardCheck, 
  IconHeadGear, 
  IconTrendNodes, 
  IconShieldCheckCustom 
} from './NewsFeatureIcons';
import './NewsFeatures.css';

const NewsFeatures = () => {
  return (
    <div className="news-features-wrapper">
      <div className="container">
        <div className="news-features-box">
          <h2 className="news-features-title">Tại sao nên cập nhật tin tức cùng HomeMatch?</h2>
          
          <div className="news-features-row">
            <div className="feature-item">
              <div className="feature-icon-circle">
                <IconClipboardCheck color="#D49B55" />
              </div>
              <div className="feature-text">
                <h4>Thông tin chính xác</h4>
                <p>Cập nhật từ nguồn tin uy tín hàng đầu</p>
              </div>
            </div>

            <div className="feature-divider"></div>

            <div className="feature-item">
              <div className="feature-icon-circle">
                <IconHeadGear color="#D49B55" />
              </div>
              <div className="feature-text">
                <h4>Kiến thức chuyên sâu</h4>
                <p>Bài viết được phân tích bởi chuyên gia trong ngành</p>
              </div>
            </div>

            <div className="feature-divider"></div>

            <div className="feature-item">
              <div className="feature-icon-circle">
                <IconTrendNodes color="#D49B55" />
              </div>
              <div className="feature-text">
                <h4>Xu hướng mới nhất</h4>
                <p>Nắm bắt xu hướng thị trường và thiết kế mới nhất</p>
              </div>
            </div>

            <div className="feature-divider"></div>

            <div className="feature-item">
              <div className="feature-icon-circle">
                <IconShieldCheckCustom color="#D49B55" />
              </div>
              <div className="feature-text">
                <h4>Ứng dụng thực tế</h4>
                <p>Kiến thức dễ hiểu, áp dụng được ngay vào thực tế</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsFeatures;
