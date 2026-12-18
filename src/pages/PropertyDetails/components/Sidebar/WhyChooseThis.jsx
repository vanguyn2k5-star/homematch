import React from 'react';
import { Check } from 'lucide-react';
import './WhyChooseThis.css';

const WhyChooseThis = () => {
  const reasons = [
    'Thiết kế tối ưu công năng, không lãng phí diện tích',
    'Phong cách hiện đại, phù hợp xu hướng',
    'Khu vực tiềm năng, hạ tầng phát triển',
    'Pháp lý rõ ràng, sổ hồng riêng',
    'Giá hợp lý so với khu vực',
  ];

  return (
    <div className="pd-block">
      <h3 className="pd-block-title" style={{ marginBottom: '16px' }}>Tại sao chọn căn này?</h3>
      <ul className="pd-why-list">
        {reasons.map((reason, index) => (
          <li key={index} className="pd-why-item">
            <Check size={16} color="#10B981" className="pd-why-icon" />
            <span>{reason}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default WhyChooseThis;
