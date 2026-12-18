import React, { useRef } from 'react';
import './PopularDesigns.css';
import { ArrowRight, Heart, Crosshair, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';

const PopularDesigns = () => {
  const { toggleFavorite, isFavorite } = useAppContext();
  const scrollRef = useRef(null);

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir * 320, behavior: 'smooth' });
    }
  };
  // Dữ liệu đồng bộ với trang /thiet-ke (dùng cùng ảnh design-X.jpg)
  const designs = [
    { 
      id: 1, 
      title: 'Thiết kế nhà phố 3 tầng', 
      badge: 'BEST SELLER', 
      price: '12.000.000đ', 
      rating: '4.9', 
      reviews: 126, 
      img: '/images/thiet-ke/design-1.jpg', 
      specs: '5x20m • 3 tầng • 4 PN • 4 WC',
      previews: [
        '/images/thiet-ke/preview/modern-024-1.jpg',
        '/images/thiet-ke/preview/modern-024-2.jpg',
        '/images/thiet-ke/preview/modern-024-3.jpg',
        '/images/thiet-ke/preview/modern-024-4.jpg',
        '/images/thiet-ke/preview/modern-024-5.jpg',
        '/images/thiet-ke/preview/modern-024-6.jpg',
        '/images/thiet-ke/preview/modern-024-7.jpg',
        '/images/thiet-ke/preview/modern-024-8.jpg',
        '/images/thiet-ke/preview/modern-024-9.jpg',
        '/images/thiet-ke/preview/modern-024-10.jpg'
      ],
      floorPlans: [
        { title: 'Mặt bằng tầng 1', area: '100m²', img: '/images/thiet-ke/floorplan/modern-024-1.jpg' },
        { title: 'Mặt bằng tầng 2', area: '100m²', img: '/images/thiet-ke/floorplan/modern-024-2.jpg' },
        { title: 'Mặt bằng tầng 3', area: '80m²', img: '/images/thiet-ke/floorplan/modern-024-3.jpg' }
      ]
    },
    { 
      id: 2, 
      title: 'Biệt thự tân cổ điển', 
      badge: '', 
      price: '45.000.000đ', 
      rating: '4.8', 
      reviews: 93, 
      img: '/images/thiet-ke/design-2.jpg', 
      specs: '5x18m • 2 tầng • 3 PN • 3 WC',
      previews: [
        '/images/thiet-ke/design-2.jpg'
      ],
      floorPlans: [
        { title: 'Mặt bằng tầng 1', area: '90m²', img: '/images/thiet-ke/floorplan/minimal-017-1.jpg' },
        { title: 'Mặt bằng tầng 2', area: '90m²', img: '/images/thiet-ke/floorplan/minimal-017-2.jpg' }
      ]
    },
    { 
      id: 3, 
      title: 'Thiết kế nhà phố Japandi', 
      badge: 'HOT', 
      price: '18.000.000đ', 
      rating: '4.9', 
      reviews: 76, 
      img: '/images/thiet-ke/design-3.jpg', 
      specs: '6x15m • 2 tầng • 4 PN • 3 WC',
      previews: [
        '/images/thiet-ke/preview/japandi-031-1.jpg',
        '/images/thiet-ke/preview/japandi-031-2.jpg',
        '/images/thiet-ke/preview/japandi-031-3.jpg',
        '/images/thiet-ke/preview/japandi-031-4.jpg',
        '/images/thiet-ke/preview/japandi-031-5.jpg',
        '/images/thiet-ke/preview/japandi-031-6.jpg',
        '/images/thiet-ke/preview/japandi-031-7.jpg',
        '/images/thiet-ke/preview/japandi-031-8.jpg',
        '/images/thiet-ke/preview/japandi-031-9.jpg',
        '/images/thiet-ke/preview/japandi-031-10.jpg'
      ],
      floorPlans: [
        { title: 'Mặt bằng tầng 1', area: '90m²', img: '/images/thiet-ke/floorplan/japandi-031-1.jpg' },
        { title: 'Mặt bằng tầng 2', area: '90m²', img: '/images/thiet-ke/floorplan/japandi-031-2.jpg' }
      ]
    },
    { 
      id: 4, 
      title: 'Biệt thự Indochine Đông Dương', 
      badge: 'VIP', 
      price: '38.000.000đ', 
      rating: '4.9', 
      reviews: 42, 
      img: '/images/thiet-ke/design-4.jpg', 
      specs: '10x20m • 3 tầng • 5 PN • 6 WC',
      previews: [
        '/images/thiet-ke/design-4.jpg'
      ],
      floorPlans: [
        { title: 'Mặt bằng tầng 1', area: '200m²', img: '/images/thiet-ke/floorplan/modern-024-1.jpg' },
        { title: 'Mặt bằng tầng 2', area: '200m²', img: '/images/thiet-ke/floorplan/modern-024-2.jpg' },
        { title: 'Mặt bằng tầng 3', area: '180m²', img: '/images/thiet-ke/floorplan/modern-024-3.jpg' }
      ]
    }
  ];

  return (
    <section className="designs-section">
      <div className="container">
        <div className="section-header">
          <div>
            <h2 className="section-title">Thiết kế được yêu thích</h2>
            <p className="section-subtitle">Những mẫu nhà đẹp, hiện đại và tối ưu không gian</p>
          </div>
          <div className="header-actions">
            <Link to="/thiet-ke" className="view-all-link">Xem tất cả thiết kế <ArrowRight size={16} /></Link>
          </div>
        </div>

        <div className="designs-wrapper">
          <button className="nav-btn prev-btn" onClick={() => scroll(-1)}><ChevronLeft size={20}/></button>
          <button className="nav-btn next-btn" onClick={() => scroll(1)}><ChevronRight size={20}/></button>
          
          <div className="designs-grid" ref={scrollRef}>
            {designs.map((design) => (
              <Link to={`/thiet-ke/${design.id}`} state={{ design }} key={design.id} className="design-card" style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className="design-img-wrapper">
                  <img src={design.img} alt={design.title} />
                  {design.badge && <span className="design-badge">{design.badge}</span>}
                  <button className="heart-btn" onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    toggleFavorite({ id: design.id, title: design.title, price: design.price, image: design.img, type: 'design' });
                  }}>
                    <Heart size={18} color={isFavorite(design.id) ? '#ef4444' : '#666'} fill={isFavorite(design.id) ? '#ef4444' : 'none'} />
                  </button>
                </div>
                <div className="design-content">
                  <h3 className="design-title">{design.title}</h3>
                  <p className="design-specs">
                    <Crosshair size={12}/> {design.specs}
                  </p>
                  <div className="design-footer">
                    <div className="design-price">{design.price}</div>
                    <div className="design-rating">
                      <Star size={14} fill="#F59E0B" color="#F59E0B" /> {design.rating} <span>({design.reviews})</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PopularDesigns;
