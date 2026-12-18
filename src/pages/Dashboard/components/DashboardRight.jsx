import React from 'react';
import { ArrowRight, MessageCircle, ClipboardList, Mail, Calendar, Heart } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../../../context/AppContext';
import './DashboardRight.css';

const DashboardRight = () => {
  const navigate = useNavigate();
  const { notifications, favorites } = useAppContext();

  // No real appointments store currently, use empty state
  const realAppointments = []; 
  
  // Filter favorites that have images for inspiration board
  const savedImages = favorites.filter(f => f.image || f.img).slice(0, 4);

  return (
    <aside className="db-right">
      {/* Calendar */}
      <div className="db-right-widget">
        <div className="db-right-header">
          <h3>Lịch hẹn sắp tới</h3>
        </div>

        {realAppointments.length > 0 ? (
          <>
            {realAppointments.map(app => (
              <div key={app.id}>
                <div className="db-calendar-day">{app.date}</div>
                <div className="db-calendar-item">
                  <div className="db-cal-time orange"><span>{app.time}</span></div>
                  <div className="db-cal-info">
                    <strong>{app.title}</strong>
                    <span className="db-cal-arch">
                      <img src={app.avatar} alt="" className="db-cal-avatar" />
                      {app.architect}
                    </span>
                  </div>
                </div>
              </div>
            ))}
            <Link to="/quan-ly-tu-van" className="db-cal-view-link">Xem lịch đầy đủ <ArrowRight size={14} /></Link>
          </>
        ) : (
          <div className="db-empty-state compact">
            <div className="db-empty-icon mini"><Calendar size={20} /></div>
            <p>Chưa có lịch hẹn nào sắp tới.</p>
          </div>
        )}
      </div>

      {/* Notifications */}
      <div className="db-right-widget db-notif-widget">
        <div className="db-right-header">
          <h3>Thông báo mới</h3>
          {notifications.length > 0 && (
            <Link to="/dashboard/thong-bao" className="db-right-link">Xem tất cả</Link>
          )}
        </div>

        {notifications.length > 0 ? (
          <>
            <div className="db-notif-list">
              {notifications.slice(0, 3).map((notif) => (
                <div key={notif.id} className="db-notif-item">
                  <div className={`db-notif-icon-wrap ${notif.badgeType || 'blue'}`}>
                    {notif.type === 'message' ? <MessageCircle size={20} /> : <ClipboardList size={20} />}
                  </div>
                  <div className="db-notif-text">
                    <p><strong>{notif.title}</strong> - {notif.message}</p>
                    <span>{notif.time}</span>
                  </div>
                  {!notif.read && <div className="db-notif-unread"></div>}
                </div>
              ))}
            </div>
            {notifications.length > 3 && (
              <Link to="/dashboard/thong-bao" className="db-notif-view-link">Xem tất cả thông báo <ArrowRight size={14} /></Link>
            )}
          </>
        ) : (
          <div className="db-empty-state compact">
            <p>Không có thông báo mới.</p>
          </div>
        )}
      </div>

      {/* Saved Inspirations */}
      <div className="db-right-widget db-inspiration-widget">
        <div className="db-right-header">
          <h3>Cảm hứng đã lưu</h3>
          {favorites.length > 0 && (
            <Link to="/dashboard/yeu-thich" className="db-right-link">Xem tất cả</Link>
          )}
        </div>
        
        {savedImages.length > 0 ? (
          <div className="db-inspiration-grid">
            {savedImages.map((fav, idx) => (
              <img key={fav.id || idx} src={fav.image || fav.img} alt={fav.title || 'Inspiration'} />
            ))}
          </div>
        ) : (
          <div className="db-empty-state compact">
            <div className="db-empty-icon mini"><Heart size={20} /></div>
            <p>Bạn chưa lưu mẫu thiết kế nào.</p>
            <button className="db-new-project-btn empty-cta mini" onClick={() => navigate('/thiet-ke')}>
              Khám phá
            </button>
          </div>
        )}
      </div>

      {/* Support Widget */}
      <div className="db-right-widget db-support-widget">
        <div className="db-support-stars">
          <div className="star s1"></div>
          <div className="star s2"></div>
          <div className="star s3"></div>
        </div>
        <div className="db-support-content">
          <h3>Trợ lý AI HomeMatch</h3>
          <p>Bạn cần tư vấn phong thủy hay thiết kế? Hãy hỏi tôi ngay!</p>
          <button className="db-support-btn" onClick={(e) => { e.preventDefault(); navigate('/ai-home-advisor'); }}>Chat với AI</button>
        </div>
        <img src="/images/trang-chu/robot_assistant.png" alt="AI Assistant" className="db-support-illus" />
      </div>
    </aside>
  );
};

export default DashboardRight;
