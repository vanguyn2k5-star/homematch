import React from 'react';
import { 
  HelpCircle, Search, CreditCard, PenTool, ShoppingBag, User, Users,
  Home, MapPin, ShieldCheck, AlertCircle, Percent,
  Send, ChevronRight, MessageCircle, Mail, Phone, Calendar, 
  MonitorPlay, FileText, Newspaper, ArrowRight
} from 'lucide-react';
import './HelpCenterMain.css';

const HelpCenterMain = () => {
  return (
    <div className="hc-container">
      <div className="hc-scroll">
        
        {/* Header */}
        <div className="hc-header">
          <div className="hc-header-icon">
            <HelpCircle size={24} />
          </div>
          <div className="hc-header-text">
            <h1 className="hc-title">Trung tâm hỗ trợ</h1>
            <p className="hc-subtitle">Chúng tôi luôn sẵn sàng hỗ trợ bạn 24/7</p>
          </div>
        </div>

        {/* Hero Banner */}
        <div className="hc-hero">
          <img src="/images/find_my_home_hero_bg.png" alt="Background" className="hc-hero-bg" />
          <div className="hc-hero-overlay"></div>
          
          <div className="hc-hero-content">
            <h2 className="hc-hero-title">Bạn đang cần hỗ trợ điều gì?</h2>
            <p className="hc-hero-desc">Tìm kiếm câu trả lời hoặc chọn chủ đề bên dưới để được hỗ trợ nhanh nhất.</p>
            
            <div className="hc-search-box">
              <Search size={20} className="hc-search-icon" />
              <input type="text" placeholder="Nhập câu hỏi của bạn..." className="hc-search-input" />
              <button className="hc-search-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>
                <Search size={16} /> Tìm kiếm
              </button>
            </div>
            
            <div className="hc-hero-tags">
              <div className="hc-tag"><CreditCard size={14} /> Thanh toán</div>
              <div className="hc-tag"><PenTool size={14} /> Bản vẽ</div>
              <div className="hc-tag"><ShoppingBag size={14} /> Đơn hàng</div>
              <div className="hc-tag"><User size={14} /> Tài khoản</div>
              <div className="hc-tag"><Users size={14} /> Kiến trúc sư</div>
            </div>
          </div>
        </div>

        {/* Danh mục hỗ trợ */}
        <h3 className="hc-section-title">Danh mục hỗ trợ</h3>
        <div className="hc-category-grid">
          <div className="hc-cat-card">
            <div className="hc-cat-icon-wrap bg-orange-light text-orange"><Home size={24} /></div>
            <div className="hc-cat-info">
              <h4 className="hc-cat-title">Mua nhà & bất động sản</h4>
              <p className="hc-cat-desc">Tìm hiểu, đặt cọc và giao dịch mua nhà</p>
            </div>
            <ChevronRight size={16} className="hc-cat-arrow text-gray" />
          </div>
          <div className="hc-cat-card">
            <div className="hc-cat-icon-wrap bg-green-light text-green"><MapPin size={24} /></div>
            <div className="hc-cat-info">
              <h4 className="hc-cat-title">Mua đất</h4>
              <p className="hc-cat-desc">Tìm kiếm, đặt cọc và giao dịch mua đất</p>
            </div>
            <ChevronRight size={16} className="hc-cat-arrow text-gray" />
          </div>
          <div className="hc-cat-card">
            <div className="hc-cat-icon-wrap bg-purple-light text-purple"><PenTool size={24} /></div>
            <div className="hc-cat-info">
              <h4 className="hc-cat-title">Thiết kế & bản vẽ</h4>
              <p className="hc-cat-desc">Mua bản vẽ, chỉnh sửa và tải xuống</p>
            </div>
            <ChevronRight size={16} className="hc-cat-arrow text-gray" />
          </div>
          <div className="hc-cat-card">
            <div className="hc-cat-icon-wrap bg-blue-light text-blue"><User size={24} /></div>
            <div className="hc-cat-info">
              <h4 className="hc-cat-title">Kiến trúc sư</h4>
              <p className="hc-cat-desc">Tìm kiếm, theo dõi và làm việc với KTS</p>
            </div>
            <ChevronRight size={16} className="hc-cat-arrow text-gray" />
          </div>
          
          <div className="hc-cat-card">
            <div className="hc-cat-icon-wrap bg-orange-light text-orange"><ShoppingBag size={24} /></div>
            <div className="hc-cat-info">
              <h4 className="hc-cat-title">Đơn hàng & dịch vụ</h4>
              <p className="hc-cat-desc">Quản lý đơn hàng và dịch vụ đã mua</p>
            </div>
            <ChevronRight size={16} className="hc-cat-arrow text-gray" />
          </div>
          <div className="hc-cat-card">
            <div className="hc-cat-icon-wrap bg-blue-light text-blue"><CreditCard size={24} /></div>
            <div className="hc-cat-info">
              <h4 className="hc-cat-title">Thanh toán & hoàn tiền</h4>
              <p className="hc-cat-desc">Phương thức thanh toán và chính sách hoàn tiền</p>
            </div>
            <ChevronRight size={16} className="hc-cat-arrow text-gray" />
          </div>
          <div className="hc-cat-card">
            <div className="hc-cat-icon-wrap bg-green-light text-green"><ShieldCheck size={24} /></div>
            <div className="hc-cat-info">
              <h4 className="hc-cat-title">Tài khoản & bảo mật</h4>
              <p className="hc-cat-desc">Quản lý tài khoản và bảo mật thông tin</p>
            </div>
            <ChevronRight size={16} className="hc-cat-arrow text-gray" />
          </div>
          <div className="hc-cat-card">
            <div className="hc-cat-icon-wrap bg-pink-light text-pink"><Percent size={24} /></div>
            <div className="hc-cat-info">
              <h4 className="hc-cat-title">Lỗi website</h4>
              <p className="hc-cat-desc">Báo lỗi và sự cố khi sử dụng website</p>
            </div>
            <ChevronRight size={16} className="hc-cat-arrow text-gray" />
          </div>
        </div>

        {/* 2-Column Section: AI Assistant + Support Tickets */}
        <div className="hc-2col-layout mt-32">
          
          {/* AI Assistant */}
          <div className="hc-box">
            <div className="hc-box-header">
              <h3 className="hc-box-title">HomeMatch AI Assistant <span className="badge-beta">BETA</span></h3>
              <p className="hc-box-subtitle">Trợ lý AI thông minh luôn sẵn sàng giải đáp mọi thắc mắc của bạn.</p>
            </div>
            <div className="hc-chat-area">
              <div className="hc-chat-bubble-row">
                <img src="/images/support-robot.png" alt="AI" className="hc-chat-avatar" />
                <div className="hc-chat-bubble">
                  Xin chào! 👋<br />
                  Tôi có thể giúp gì cho bạn hôm nay?
                </div>
              </div>
              <div className="hc-chat-chips">
                <div className="hc-chat-chip">Làm sao để tải bản vẽ? <ChevronRight size={14} className="text-blue" /></div>
                <div className="hc-chat-chip">Thanh toán có an toàn không? <ChevronRight size={14} className="text-blue" /></div>
                <div className="hc-chat-chip">Làm sao liên hệ kiến trúc sư? <ChevronRight size={14} className="text-blue" /></div>
                <div className="hc-chat-chip">Chính sách hoàn tiền là gì? <ChevronRight size={14} className="text-blue" /></div>
              </div>
              <div className="hc-chat-input-box">
                <input type="text" placeholder="Nhập câu hỏi của bạn..." className="hc-chat-input" />
                <button className="hc-chat-send-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>
                  <Send size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Yêu cầu hỗ trợ của bạn */}
          <div className="hc-box">
            <div className="hc-box-header hc-flex-between">
              <div>
                <h3 className="hc-box-title">Yêu cầu hỗ trợ của bạn</h3>
                <p className="hc-box-subtitle">Quản lý và theo dõi các yêu cầu hỗ trợ bạn đã gửi.</p>
              </div>
            </div>
            <button className="hc-new-ticket-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>
              + Gửi yêu cầu hỗ trợ
            </button>
            <div className="hc-ticket-list">
              <div className="hc-ticket-item">
                <div className="hc-ticket-info">
                  <h4 className="hc-ticket-title">Không tải được bản vẽ đã mua</h4>
                  <p className="hc-ticket-meta">#HM-240521 <span className="hc-dot"></span> 2 giờ trước</p>
                </div>
                <div className="hc-ticket-status status-processing">Đang xử lý <ChevronRight size={14} /></div>
              </div>
              <div className="hc-ticket-item">
                <div className="hc-ticket-info">
                  <h4 className="hc-ticket-title">Yêu cầu chỉnh sửa bản vẽ</h4>
                  <p className="hc-ticket-meta">#HM-240520 <span className="hc-dot"></span> 1 ngày trước</p>
                </div>
                <div className="hc-ticket-status status-replied">Đã phản hồi <ChevronRight size={14} /></div>
              </div>
              <div className="hc-ticket-item">
                <div className="hc-ticket-info">
                  <h4 className="hc-ticket-title">Hỏi về chính sách hoàn tiền</h4>
                  <p className="hc-ticket-meta">#HM-240518 <span className="hc-dot"></span> 2 ngày trước</p>
                </div>
                <div className="hc-ticket-status status-completed">Hoàn tất <ChevronRight size={14} /></div>
              </div>
            </div>
            <div className="hc-view-all">
              <a href="#" onClick={(e) => e.preventDefault()}>Xem tất cả yêu cầu <ArrowRight size={14} /></a>
            </div>
          </div>

        </div>

        {/* 2-Column Section: Liên hệ nhanh + FAQ */}
        <div className="hc-2col-layout mt-32">
          
          {/* Liên hệ nhanh */}
          <div className="hc-box">
            <div className="hc-box-header">
              <h3 className="hc-box-title">Liên hệ nhanh</h3>
              <p className="hc-box-subtitle">Chọn cách thức phù hợp để chúng tôi hỗ trợ bạn tốt nhất.</p>
            </div>
            <div className="hc-contact-grid">
              <div className="hc-contact-card">
                <div className="hc-contact-icon bg-green-light text-green"><MessageCircle size={24} /></div>
                <h4 className="hc-contact-title">Chat trực tuyến</h4>
                <p className="hc-contact-desc">Trò chuyện ngay với chuyên viên hỗ trợ</p>
                <div className="hc-contact-meta"><div className="status-dot green"></div> Thường phản hồi trong 1-2 phút</div>
              </div>
              <div className="hc-contact-card">
                <div className="hc-contact-icon bg-blue-light text-blue"><Mail size={24} /></div>
                <h4 className="hc-contact-title">Gửi email</h4>
                <p className="hc-contact-desc">Gửi yêu cầu qua email cho chúng tôi</p>
                <a href="mailto:support@homematch.vn" className="hc-contact-link">support@homematch.vn</a>
                <div className="hc-contact-meta">Phản hồi trong 2-4 giờ</div>
              </div>
              <div className="hc-contact-card">
                <div className="hc-contact-icon bg-orange-light text-orange"><Phone size={24} /></div>
                <h4 className="hc-contact-title">Hotline</h4>
                <p className="hc-contact-desc">Gọi trực tiếp đến đội ngũ hỗ trợ</p>
                <a href="tel:19001234" className="hc-contact-link">1900 1234</a>
                <div className="hc-contact-meta">8:00 - 22:00 (T2 - CN)</div>
              </div>
              <div className="hc-contact-card">
                <div className="hc-contact-icon bg-purple-light text-purple"><Calendar size={24} /></div>
                <h4 className="hc-contact-title">Đặt lịch hỗ trợ</h4>
                <p className="hc-contact-desc">Đặt lịch hẹn để được hỗ trợ chi tiết</p>
                <div className="hc-contact-meta"><div className="status-dot purple"></div> Chọn thời gian phù hợp với bạn</div>
              </div>
            </div>
          </div>

          {/* Câu hỏi thường gặp */}
          <div className="hc-box">
            <div className="hc-box-header hc-flex-between">
              <div>
                <h3 className="hc-box-title">Câu hỏi thường gặp</h3>
                <p className="hc-box-subtitle">Tìm câu trả lời nhanh trong các câu hỏi phổ biến.</p>
              </div>
              <a href="#" onClick={(e) => e.preventDefault()} className="hc-link-text">Xem tất cả</a>
            </div>
            <div className="hc-faq-list">
              <div className="hc-faq-item">
                <span>Làm sao để tải bản vẽ sau khi mua?</span>
                <ChevronRight size={16} className="text-gray" />
              </div>
              <div className="hc-faq-item">
                <span>Tôi có thể yêu cầu chỉnh sửa bản vẽ không?</span>
                <ChevronRight size={16} className="text-gray" />
              </div>
              <div className="hc-faq-item">
                <span>Chính sách hoàn tiền như thế nào?</span>
                <ChevronRight size={16} className="text-gray" />
              </div>
              <div className="hc-faq-item">
                <span>Làm sao để liên hệ với kiến trúc sư?</span>
                <ChevronRight size={16} className="text-gray" />
              </div>
              <div className="hc-faq-item">
                <span>Thanh toán trên HomeMatch có an toàn không?</span>
                <ChevronRight size={16} className="text-gray" />
              </div>
              <div className="hc-faq-item">
                <span>Thời gian xử lý đơn hàng là bao lâu?</span>
                <ChevronRight size={16} className="text-gray" />
              </div>
            </div>
          </div>

        </div>

        {/* Footer Banner */}
        <div className="hc-footer-banner mt-32">
          <div className="hc-footer-content">
            <h3 className="hc-footer-title">Khám phá thêm nguồn hỗ trợ</h3>
            <p className="hc-footer-desc">Những tài nguyên hữu ích giúp bạn sử dụng HomeMatch hiệu quả hơn.</p>
            
            <div className="hc-resource-grid">
              <div className="hc-res-card">
                <div className="hc-res-icon bg-green-light text-green"><MonitorPlay size={20} /></div>
                <div className="hc-res-info">
                  <h4 className="hc-res-title">Hướng dẫn sử dụng</h4>
                  <p className="hc-res-desc">Xem hướng dẫn chi tiết về các tính năng</p>
                  <a href="#" onClick={(e) => e.preventDefault()} className="hc-res-link">Xem ngay <ArrowRight size={14} /></a>
                </div>
              </div>
              <div className="hc-res-card">
                <div className="hc-res-icon bg-blue-light text-blue"><MonitorPlay size={20} /></div>
                <div className="hc-res-info">
                  <h4 className="hc-res-title">Video hướng dẫn</h4>
                  <p className="hc-res-desc">Các video hướng dẫn chi tiết từng bước</p>
                  <a href="#" onClick={(e) => e.preventDefault()} className="hc-res-link">Xem ngay <ArrowRight size={14} /></a>
                </div>
              </div>
              <div className="hc-res-card">
                <div className="hc-res-icon bg-pink-light text-pink"><FileText size={20} /></div>
                <div className="hc-res-info">
                  <h4 className="hc-res-title">Chính sách & điều khoản</h4>
                  <p className="hc-res-desc">Tìm hiểu các chính sách và điều khoản sử dụng</p>
                  <a href="#" onClick={(e) => e.preventDefault()} className="hc-res-link">Xem ngay <ArrowRight size={14} /></a>
                </div>
              </div>
              <div className="hc-res-card">
                <div className="hc-res-icon bg-orange-light text-orange"><Newspaper size={20} /></div>
                <div className="hc-res-info">
                  <h4 className="hc-res-title">Blog & Tin tức</h4>
                  <p className="hc-res-desc">Cập nhật thông tin mới nhất từ HomeMatch</p>
                  <a href="#" onClick={(e) => e.preventDefault()} className="hc-res-link">Xem ngay <ArrowRight size={14} /></a>
                </div>
              </div>
            </div>
          </div>
          <div className="hc-footer-img-wrap">
            <img src="/images/trang-chu/modern-house.png" alt="Resource" className="hc-footer-house" />
            <img src="/images/support-robot.png" alt="Robot" className="hc-footer-robot" />
          </div>
        </div>

      </div>
    </div>
  );
};

export default HelpCenterMain;
