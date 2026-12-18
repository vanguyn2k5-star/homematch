import React from 'react';
import './Services.css';
import { Home, Map, Layout, PenTool, Aperture, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  const services = [
    { id: 1, title: 'Mua nhà', desc: 'Tìm kiếm ngôi nhà phù hợp với nhu cầu và ngân sách', icon: <Home size={22} strokeWidth={2} />, img: '/images/trang-chu/mua-nha.jpg', path: '/mua-nha' },
    { id: 2, title: 'Mua đất', desc: 'Khám phá quỹ đất tiềm năng tại vị trí đắc địa', icon: <Map size={22} strokeWidth={2} />, img: '/images/trang-chu/mua-dat.jpg', path: '/mua-dat' },
    { id: 3, title: 'Tìm thiết kế', desc: 'Hơn 1000+ mẫu thiết kế nhà đẹp, hiện đại và tối ưu công năng', icon: <Layout size={22} strokeWidth={2} />, img: '/images/trang-chu/tim-thiet-ke.jpg', path: '/thiet-ke' },
    { id: 4, title: 'Dự toán chi phí', desc: 'Ước tính chi phí xây dựng chi tiết và chính xác', icon: <PenTool size={22} strokeWidth={2} />, img: '/images/trang-chu/du-toan.jpg', path: '/du-doan/xay-nha' },
    { id: 5, title: 'Tư vấn 1:1', desc: 'Kết nối với kiến trúc sư và chuyên gia hàng đầu', icon: <Aperture size={22} strokeWidth={2} />, img: '/images/trang-chu/tu-van.jpg', path: '/yeu-cau-tu-van' },
  ];

  return (
    <section className="services-section">
      <div className="container">
        <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', width: '100%' }}>
          <div style={{ flex: 1 }}>
            <h2 className="section-title">Khám phá theo nhu cầu</h2>
            <p className="section-subtitle">Chọn hành trình phù hợp với bạn</p>
          </div>
          <div className="header-actions">
            <Link to="/find-my-home" className="view-all-link">Xem tất cả hành trình <ArrowRight size={16} /></Link>
          </div>
        </div>

        <div className="home-services-grid">
          {services.map((service) => (
            <Link to={service.path} key={service.id} className="service-card" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="service-img">
                <img src={service.img} alt={service.title} />
              </div>
              <div className="service-content">
                <div className="service-icon">{service.icon}</div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.desc}</p>
                <div className="service-arrow">
                  <ArrowRight size={18} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
