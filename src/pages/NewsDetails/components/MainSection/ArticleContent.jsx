import React, { useState, useEffect, useRef } from 'react';
import { ChevronUp, ChevronDown, ChevronRight, ChevronLeft, Hexagon, Layers, Wind, Leaf } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './ArticleContent.css';

const ArticleContent = ({ article }) => {
  const [showToc, setShowToc] = useState(true);
  const [headings, setHeadings] = useState([]);
  const contentRef = useRef(null);
  const navigate = useNavigate();

  // Carousel state cho art-006
  const [carouselIndex, setCarouselIndex] = useState(0);
  const totalSlides = 4;

  useEffect(() => {
    if (contentRef.current && article.id !== 'art-006') {
      const elements = contentRef.current.querySelectorAll('h2, h3');
      const parsedHeadings = Array.from(elements).map((el, index) => {
        const id = el.id || `heading-${index}`;
        el.id = id;
        return {
          id,
          text: el.textContent,
          level: el.tagName.toLowerCase()
        };
      });
      setHeadings(parsedHeadings);
    }
  }, [article.content, article.id]);

  const scrollToHeading = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNextSlide = (e) => {
    e.preventDefault();
    const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150);
    setCarouselIndex(prev => (prev + 1) % totalSlides);
  };

  const handlePrevSlide = (e) => {
    e.preventDefault();
    const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150);
    setCarouselIndex(prev => (prev - 1 + totalSlides) % totalSlides);
  };

  // Generic content renderer
  if (article.id !== 'art-006') {
    return (
      <div className="ac-wrapper">
        <img 
          src={article.thumbnail || "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80"} 
          alt={article.title} 
          className="ac-cover-image" 
        />
        
        {headings.length > 0 && (
          <div className="ac-toc">
            <div className="ac-toc-header" onClick={() => setShowToc(!showToc)}>
              <h3>Mục lục nội dung</h3>
              <button className="ac-btn-toggle" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>
                {showToc ? 'Ẩn' : 'Hiện'} {showToc ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
            </div>
            
            {showToc && (
              <div className="ac-toc-grid">
                <div className="ac-toc-col" style={{ flex: '1 1 100%' }}>
                  {headings.map((h) => (
                    <a 
                      key={h.id} 
                      href={`#${h.id}`} 
                      onClick={(e) => scrollToHeading(e, h.id)}
                      style={{ 
                        paddingLeft: h.level === 'h3' ? '20px' : '0',
                        fontSize: h.level === 'h3' ? '13px' : '14px',
                        color: h.level === 'h3' ? '#64748B' : '#334155',
                        fontWeight: h.level === 'h2' ? '600' : '400'
                      }}
                    >
                      {h.text}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        <div 
          className="ac-text" 
          ref={contentRef}
          dangerouslySetInnerHTML={{ __html: article.content || '<p>Nội dung đang được cập nhật...</p>' }}
        >
        </div>
      </div>
    );
  }

  // Showcase UI for art-006
  return (
    <div className="ac-wrapper">
      <img 
        src={article.thumbnail || "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80"} 
        alt={article.title} 
        className="ac-cover-image" 
      />
      
      <div className="ac-text">
        <p>
          {article.excerpt}
        </p>
      </div>

      {/* Table of Contents */}
      <div className="ac-toc">
        <div className="ac-toc-header" onClick={() => setShowToc(!showToc)}>
          <h3>Mục lục nội dung</h3>
          <button className="ac-btn-toggle" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>
            {showToc ? 'Ẩn' : 'Hiện'} {showToc ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
        </div>
        
        {showToc && (
          <div className="ac-toc-grid">
            <div className="ac-toc-col">
              <a href="#sec-1" onClick={(e) => scrollToHeading(e, 'sec-1')}>1. Xu hướng thiết kế nhà phố 3 tầng 2024</a>
              <a href="#sec-2" onClick={(e) => scrollToHeading(e, 'sec-2')}>2. 10+ Mẫu nhà phố hiện đại 3 tầng đẹp</a>
              <a href="#sec-3" onClick={(e) => scrollToHeading(e, 'sec-3')}>3. Chi phí xây nhà phố 3 tầng hiện đại</a>
              <a href="#sec-4" onClick={(e) => scrollToHeading(e, 'sec-4')}>4. Kinh nghiệm thiết kế & xây dựng</a>
            </div>
            <div className="ac-toc-col">
              <a href="#sec-2-1" onClick={(e) => scrollToHeading(e, 'sec-2-1')}>2.1. Mẫu nhà phố 3 tầng mặt tiền 4m</a>
              <a href="#sec-2-2" onClick={(e) => scrollToHeading(e, 'sec-2-2')}>2.2. Mẫu nhà phố 3 tầng mặt tiền 5m</a>
              <a href="#sec-2-3" onClick={(e) => scrollToHeading(e, 'sec-2-3')}>2.3. Mẫu nhà phố 3 tầng mặt tiền 6m</a>
              <a href="#sec-2-4" onClick={(e) => scrollToHeading(e, 'sec-2-4')}>2.4. Mẫu nhà phố 3 tầng 2 mặt tiền</a>
            </div>
          </div>
        )}
      </div>

      {/* Section 1 */}
      <div id="sec-1" className="ac-section">
        <h2>1. Xu hướng thiết kế nhà phố 3 tầng 2024</h2>
        <p>Năm 2024, xu hướng thiết kế nhà phố 3 tầng tập trung vào sự tối giản, công năng linh hoạt và gần gũi thiên nhiên.</p>
        
        <div className="ac-trends-grid">
          <div className="ac-trend-card">
            <div className="ac-trend-icon"><Hexagon size={20} strokeWidth={1.5} /></div>
            <h4>Thiết kế tối giản</h4>
            <p>Đường nét đơn giản, loại bỏ chi tiết rườm rà, tập trung vào công năng.</p>
          </div>
          <div className="ac-trend-card">
            <div className="ac-trend-icon"><Wind size={20} strokeWidth={1.5} /></div>
            <h4>Không gian mở</h4>
            <p>Tận dụng ánh sáng tự nhiên, thông gió hiệu quả, kết nối không gian trong nhà.</p>
          </div>
          <div className="ac-trend-card">
            <div className="ac-trend-icon"><Layers size={20} strokeWidth={1.5} /></div>
            <h4>Vật liệu hiện đại</h4>
            <p>Sử dụng kính, bê tông, gỗ nhựa, đá tự nhiên tạo nên vẻ đẹp sang trọng.</p>
          </div>
          <div className="ac-trend-card">
            <div className="ac-trend-icon"><Leaf size={20} strokeWidth={1.5} /></div>
            <h4>Xanh hóa không gian</h4>
            <p>Đưa cây xanh vào ban công, sân thượng, giếng trời mang lại không gian sống trong lành.</p>
          </div>
        </div>
      </div>

      {/* Section 2 */}
      <div id="sec-2" className="ac-section">
        <h2>2. 10+ Mẫu nhà phố hiện đại 3 tầng đẹp</h2>
        
        <div className="ac-subsection-header">
          <h3 id="sec-2-1">2.1. Mẫu nhà phố 3 tầng mặt tiền 4m</h3>
          <a href="#" onClick={(e) => { e.preventDefault(); navigate('/thiet-ke'); }} className="ac-link-more">Xem tất cả <ChevronRight size={14} /></a>
        </div>
        
        <div className="ac-carousel-wrapper">
          <button className="ac-carousel-btn left" onClick={handlePrevSlide}><ChevronLeft size={16} /></button>
          
          <div className="ac-carousel" style={{ overflow: 'hidden' }}>
            <div style={{ display: 'flex', transition: 'transform 0.3s ease', transform: `translateX(-${carouselIndex * 100}%)` }}>
              <div className="ac-house-card" onClick={() => navigate('/thiet-ke')} style={{ cursor: 'pointer', flex: '0 0 100%' }}>
                <img src="https://images.unsplash.com/photo-1613490908578-8d4841e4dc9e?w=300&h=300&fit=crop" alt="House 1" />
                <div className="ac-house-info">
                  <h4>Nhà phố 3 tầng 4x15m hiện đại</h4>
                  <div className="ac-house-meta">
                    <span>4x15m</span> • <span>3 PN</span> • <span>1 Gara</span>
                  </div>
                </div>
              </div>
              
              <div className="ac-house-card" onClick={() => navigate('/thiet-ke')} style={{ cursor: 'pointer', flex: '0 0 100%' }}>
                <img src="https://images.unsplash.com/photo-1613977257363-707ba9348227?w=300&h=300&fit=crop" alt="House 2" />
                <div className="ac-house-info">
                  <h4>Nhà phố 3 tầng 4x16m tông trắng</h4>
                  <div className="ac-house-meta">
                    <span>4x16m</span> • <span>3 PN</span> • <span>1 Gara</span>
                  </div>
                </div>
              </div>
              
              <div className="ac-house-card" onClick={() => navigate('/thiet-ke')} style={{ cursor: 'pointer', flex: '0 0 100%' }}>
                <img src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=300&h=300&fit=crop" alt="House 3" />
                <div className="ac-house-info">
                  <h4>Nhà phố 3 tầng 4x18m có giếng trời</h4>
                  <div className="ac-house-meta">
                    <span>4x18m</span> • <span>4 PN</span> • <span>1 Gara</span>
                  </div>
                </div>
              </div>
              
              <div className="ac-house-card" onClick={() => navigate('/thiet-ke')} style={{ cursor: 'pointer', flex: '0 0 100%' }}>
                <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=300&h=300&fit=crop" alt="House 4" />
                <div className="ac-house-info">
                  <h4>Nhà phố 3 tầng 4x20m phong cách tối giản</h4>
                  <div className="ac-house-meta">
                    <span>4x20m</span> • <span>4 PN</span> • <span>1 Gara</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <button className="ac-carousel-btn right" onClick={handleNextSlide}><ChevronRight size={16} /></button>
          
          <div className="ac-carousel-dots">
            {Array.from({ length: totalSlides }).map((_, idx) => (
              <span key={idx} className={`dot ${carouselIndex === idx ? 'active' : ''}`} onClick={() => setCarouselIndex(idx)} style={{ cursor: 'pointer' }}></span>
            ))}
          </div>
        </div>
      </div>

      {/* Section 3 */}
      <div id="sec-3" className="ac-section">
        <h2 id="sec-3-1">3. Chi phí xây nhà phố 3 tầng hiện đại</h2>
        <p>Chi phí xây dựng nhà phố 3 tầng hiện đại dao động tùy theo diện tích, vật liệu hoàn thiện và vị trí xây dựng.</p>
        
        <table className="ac-cost-table">
          <thead>
            <tr>
              <th>Gói xây dựng</th>
              <th>Đơn giá (VNĐ/m²)</th>
              <th>Đặc điểm</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Gói cơ bản</td>
              <td>5.000.000 - 5.500.000</td>
              <td>Vật liệu phổ thông, thiết kế cơ bản</td>
            </tr>
            <tr>
              <td>Gói khá</td>
              <td>5.500.000 - 6.500.000</td>
              <td>Vật liệu khá, thiết kế hiện đại</td>
            </tr>
            <tr>
              <td>Gói cao cấp</td>
              <td>6.500.000 - 8.000.000+</td>
              <td>Vật liệu cao cấp, thiết kế ấn tượng</td>
            </tr>
          </tbody>
        </table>
        
        <button className="ac-btn-estimate" onClick={(e) => { 
            e.preventDefault(); 
            const t = e.currentTarget;
            t.style.transform = 'scale(0.95)'; 
            setTimeout(() => {
              if (t) t.style.transform = '';
              navigate(`/du-doan/xay-nha?articleId=${article.id}`);
            }, 150); 
          }}>
          Xem chi tiết dự toán <ChevronRight size={14} />
        </button>
      </div>

      {/* Section 4 */}
      <div id="sec-4" className="ac-section">
        <h2 id="sec-4-1">4. Kinh nghiệm thiết kế & xây dựng nhà phố 3 tầng</h2>
        <p>Để sở hữu một ngôi nhà phố 3 tầng đẹp và tối ưu chi phí, bạn cần lưu ý một số kinh nghiệm sau...</p>
      </div>
    </div>
  );
};

export default ArticleContent;
