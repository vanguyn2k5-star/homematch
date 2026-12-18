import React from 'react';
import { Check } from 'lucide-react';
import './KeyFeatures.css';

const KeyFeatures = ({ land }) => {
  const features = land?.description ? land.description.split('.').map(s => s.trim()).filter(Boolean) : [
    'Vị trí đẹp, khu dân cư hiện hữu, an ninh',
    'Đường rộng 12m, xe hơi tránh nhau thoải mái',
    'Gần chợ, trường học, bệnh viện, siêu thị',
    'Xây dựng tự do, không quy hoạch',
    'Thích hợp xây nhà ở, đầu tư giữ tài sản',
  ];

  return (
    <div className="ld-block">
      <h3 className="ld-block-title" style={{ marginBottom: '16px' }}>Đặc điểm nổi bật</h3>
      <ul className="ld-features-list">
        {features.map((feature, index) => (
          <li key={index} className="ld-feature-item">
            <Check size={16} color="#10B981" className="ld-feature-icon" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default KeyFeatures;
