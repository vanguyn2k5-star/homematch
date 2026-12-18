import React, { useState } from 'react';
import './SidebarWidgets.css';

const NewsletterWidget = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      // Simulate API call success via state change immediately
      setIsSubscribed(true);
      setEmail('');
    }
  };

  return (
    <div className="nd-widget nd-newsletter">
      <h3 className="nd-widget-title">Nhận thông tin mới nhất</h3>
      {isSubscribed ? (
        <div style={{ padding: '16px', background: '#dcfce7', color: '#166534', borderRadius: '8px', fontSize: '14px', marginTop: '12px', textAlign: 'center' }}>
          Đăng ký thành công! Cảm ơn bạn.
        </div>
      ) : (
        <>
          <p className="nd-newsletter-desc">
            Đăng ký nhận bản tin để không bỏ lỡ những bài viết hữu ích từ HomeMatch.
          </p>
          <form className="nd-newsletter-form" onSubmit={handleSubmit}>
            <input 
              type="email" 
              placeholder="Nhập email của bạn" 
              className="nd-newsletter-input" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
            <button type="submit" className="nd-newsletter-btn">Đăng ký</button>
          </form>
        </>
      )}
    </div>
  );
};

export default NewsletterWidget;
