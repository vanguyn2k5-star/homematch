import React from 'react';
import { ArrowRight, MessageCircle, Plus, Star, MoreVertical, Calendar, Check, ClipboardList, Package, Heart, FileCheck, FileUp, Receipt, LayoutDashboard, Search, Home } from 'lucide-react';
import { useAppContext } from '../../../context/AppContext';
import { Link, useNavigate } from 'react-router-dom';
import './DashboardMain.css';

const DashboardMain = () => {
  const navigate = useNavigate();
  const { user, favorites, orders, unreadNotifications, myHomes, myProjects } = useAppContext();

  // Mapping actual projects to Dashboard UI format
  const realProjects = (myProjects || []).slice(0, 3).map(p => ({
    name: p.name,
    status: p.status || 'Tư vấn',
    statusColor: p.statusColor || 'blue',
    size: p.size || p.area ? `${p.area}m²` : '',
    specs: p.specs || p.bedrooms ? `${p.bedrooms} PN` : '',
    date: p.updatedAt ? new Date(p.updatedAt).toLocaleDateString('vi-VN') : 'Gần đây',
    img: p.coverImage || p.img || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&q=80'
  }));
  const realActivities = [];

  return (
    <main className="db-main">
      {/* Welcome */}
      <div className="db-welcome-section">
        <h1 className="db-welcome">
          Chào mừng trở lại, <span className="db-welcome-name">{user?.name}</span> <span className="wave-emoji">👋</span>
        </h1>
        <p className="db-welcome-sub">Đây là tổng quan các hoạt động và thông tin tài khoản của bạn.</p>
      </div>

      {/* Alert Banner */}
      {unreadNotifications > 0 && (
        <div className="db-alert-banner">
          <div className="db-alert-star s1"></div>
          <div className="db-alert-star s2"></div>
          <div className="db-alert-star s3"></div>
          
          <div className="db-alert-content">
            <h3>Bạn có {unreadNotifications} thông báo chưa đọc</h3>
            <p>Vui lòng kiểm tra để không bỏ lỡ thông tin quan trọng.</p>
            <Link to="/dashboard/thong-bao" className="db-alert-link">Xem ngay <ArrowRight size={14} /></Link>
          </div>
          
          <div className="db-alert-illus">
            <div className="db-doc-icon">
              <div className="db-doc-page back">
                <div className="db-doc-header">
                  <div className="db-doc-avatar"></div>
                  <div className="db-doc-lines">
                    <div className="db-doc-line"></div>
                    <div className="db-doc-line short"></div>
                  </div>
                </div>
                <div className="db-doc-badge">{unreadNotifications}</div>
              </div>
              
              <div className="db-doc-page front">
                <div className="db-doc-header">
                  <div className="db-doc-avatar"></div>
                  <div className="db-doc-lines">
                    <div className="db-doc-line"></div>
                    <div className="db-doc-line short"></div>
                  </div>
                </div>
                <div className="db-doc-header" style={{marginTop: '12px'}}>
                  <div className="db-doc-avatar"></div>
                  <div className="db-doc-lines">
                    <div className="db-doc-line"></div>
                    <div className="db-doc-line short"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Stats Row */}
      <div className="db-stats-container">
        {[
          { icon: <Home size={28} />, color: 'orange', label: 'My Home', num: myHomes?.length || 0, link: '/my-home' },
          { icon: <ClipboardList size={28} />, color: 'blue', label: 'Dự án của tôi', num: myProjects?.length || 0, link: '/my-projects' },
          { icon: <MessageCircle size={28} />, color: 'green', label: 'Yêu cầu tư vấn', num: 0, link: '/quan-ly-tu-van' },
          { icon: <Heart size={28} />, color: 'purple', label: 'Đã lưu', num: favorites?.length || 0, link: '/dashboard/yeu-thich' }
        ].map((stat, idx) => (
          <div key={idx} className="db-stat-item">
            <div className="db-stat-top">
              <div className={`db-stat-icon-large ${stat.color}`}>{stat.icon}</div>
              <div className="db-stat-content">
                <span className="db-stat-title">{stat.label}</span>
                <span className="db-stat-value">{stat.num > 0 ? stat.num : '—'}</span>
              </div>
            </div>
            {stat.link.startsWith('/') ? (
              <Link to={stat.link} className="db-stat-action">Xem chi tiết <ArrowRight size={14} /></Link>
            ) : (
              <a href={stat.link} className="db-stat-action">Xem chi tiết <ArrowRight size={14} /></a>
            )}
          </div>
        ))}
      </div>

      {/* My Projects */}
      <div className="db-projects-container">
        <div className="db-projects-header">
          <h2>Dự án của tôi</h2>
          <Link to="/my-projects" className="db-projects-link">
            Xem tất cả {realProjects.length > 0 && `(${realProjects.length})`} <ArrowRight size={14} />
          </Link>
        </div>

        {realProjects.length > 0 ? (
          <div className="db-projects-list">
            {realProjects.map((p, idx) => (
              <div key={idx} className="db-project-card">
                <img src={p.img} alt={p.name} className="db-project-img" />
                <div className="db-project-info">
                  <div className="db-project-top">
                    <div className="db-project-title-group">
                      <h4>{p.name}</h4>
                      <span className={`db-project-status ${p.statusColor}`}>{p.status}</span>
                    </div>
                    <button className="db-project-more" onClick={(e) => { e.preventDefault(); navigate('/my-projects'); }}><MoreVertical size={18} /></button>
                  </div>
                  <p className="db-project-specs">{p.size} • {p.specs}</p>
                  <p className="db-project-date"><Calendar size={12} /> Cập nhật: {p.date}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="db-empty-state">
            <div className="db-empty-icon"><LayoutDashboard size={40} /></div>
            <h3>Chưa có dự án nào</h3>
            <p>Hãy bắt đầu hành trình xây dựng ngôi nhà mơ ước của bạn cùng HomeMatch.</p>
            <button className="db-new-project-btn empty-cta" onClick={() => navigate('/thiet-ke')}>
              <Search size={18} /> Khám phá thiết kế
            </button>
          </div>
        )}
      </div>

      {/* Architects Suggestion (Kept as suggestions UI, but marked conceptually as suggestions) */}
      <div className="db-architects-container">
        <div className="db-architects-header">
          <h2>Kiến trúc sư nổi bật</h2>
          <Link to="/kien-truc-su" className="db-architects-link">Khám phá <ArrowRight size={14} /></Link>
        </div>
        <div className="db-architects-row-wrap">
          <div className="db-architects-row">
            {[
              { id: 'arc_001', name: 'KTS. Trần Minh Đức', avatar: '/avatars/arch1.png', rating: 4.9, reviews: 128, exp: '8 năm kinh nghiệm' },
              { id: 'arc_002', name: 'KTS. Lê Hoàng Nam', avatar: '/avatars/arch2.png', rating: 4.8, reviews: 96, exp: '7 năm kinh nghiệm' },
              { id: 'arc_003', name: 'KTS. Nguyễn Hoàng Nam', avatar: '/avatars/arch3.png', rating: 4.9, reviews: 156, exp: '10 năm kinh nghiệm' },
            ].map((a) => (
              <div key={a.id} className="db-architect-card">
                <div className="db-architect-avatar-wrap">
                  <img src={a.avatar} alt={a.name} className="db-architect-avatar" />
                  <span className="db-architect-status"></span>
                </div>
                <h4>{a.name}</h4>
                <div className="db-architect-rating"><Star size={12} fill="#F59E0B" color="#F59E0B" /> <strong>{a.rating}</strong> <span>({a.reviews})</span></div>
                <p className="db-architect-exp">{a.exp}</p>
                <Link to={`/kien-truc-su/${a.id}`} className="db-architect-btn">Xem hồ sơ</Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="db-activity-container">
        <div className="db-activity-header">
          <h2>Hoạt động gần đây</h2>
        </div>
        
        {realActivities.length > 0 ? (
          <div className="db-activity-list">
            {realActivities.map((a, idx) => (
              <div key={idx} className="db-activity-item">
                <span className={`db-activity-icon-wrap ${a.color}`}>{a.icon}</span>
                <div className="db-activity-text">
                  <strong>{a.title}</strong>
                  <span>{a.sub}</span>
                </div>
                <span className="db-activity-time">{a.time}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="db-empty-state compact">
            <p>Chưa có hoạt động nào gần đây.</p>
          </div>
        )}
      </div>
    </main>
  );
};

export default DashboardMain;
