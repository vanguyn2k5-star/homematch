import React from 'react';
import { MessageSquare, Send, FileText } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useCustomization } from '../context/CustomizationContext';
import './CustomizationFooterBar.css';

const CustomizationFooterBar = () => {
  const { design, config, addToast } = useCustomization();
  const navigate = useNavigate();

  const handleChat = (e) => {
    e.preventDefault();
    const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150);
    addToast({
      title: 'Kết nối kiến trúc sư',
      message: 'Đang chuyển hướng đến phòng Chat...',
      type: 'info'
    });
    setTimeout(() => navigate('/dashboard/tin-nhan'), 1000);
  };

  return (
    <div className="cf-footer-banner">
      <div className="container cf-banner-inner">
        <div className="cf-banner-left">
          <div className="cf-icon-box">
            <FileText size={20} color="#EA580C" strokeWidth={2.5} />
          </div>
          <div className="cf-banner-text">
            <h4>Bạn cần tư vấn thêm về thiết kế?</h4>
            <p>Kiến trúc sư của chúng tôi sẵn sàng hỗ trợ bạn hoàn thiện ngôi nhà mơ ước.</p>
          </div>
        </div>
        <div className="cf-banner-actions">
          <button className="cf-btn-outline" onClick={handleChat}>
            <MessageSquare size={16} /> Chat với kiến trúc sư
          </button>
          <Link to="/yeu-cau-tu-van" state={{ designId: design?.id, configuration: config }} style={{ textDecoration: 'none' }}>
            <button className="cf-btn-primary" onClick={(e) => { const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>
              <Send size={16} /> Gửi yêu cầu tư vấn
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CustomizationFooterBar;
