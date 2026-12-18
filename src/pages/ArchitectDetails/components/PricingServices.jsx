import React from 'react';
import { FileText } from 'lucide-react';
import './PricingServices.css';

const PricingServices = ({ architect }) => {
  if (!architect || !architect.services || architect.services.length === 0) return null;

  return (
    <div className="ad-card">
      <h3 className="ad-card-title">Giá dịch vụ</h3>
      
      <div className="ps-list">
        {architect.services.map((item, idx) => (
          <div key={item.serviceId || idx} className="ps-item">
            <div className="ps-info">
              <FileText size={14} className="text-muted" />
              <span>{item.name}</span>
            </div>
            <span className="ps-price">{item.price.toLocaleString()}đ</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PricingServices;
