import React from 'react';
import { ArrowRight, Briefcase, Check, Circle, ClipboardCheck, Compass, CreditCard, Heart, Home, MessageCircle, UserRound } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './JourneyStepsDetail.css';

const eventMeta = {
  milestone: { icon: Compass, label: 'Cột mốc hành trình' },
  property: { icon: Home, label: 'Bất động sản' },
  design: { icon: ClipboardCheck, label: 'Thiết kế' },
  architect: { icon: UserRound, label: 'Kiến trúc sư' },
  consultation: { icon: MessageCircle, label: 'Tư vấn' },
  order: { icon: CreditCard, label: 'Đơn hàng' },
  project: { icon: Briefcase, label: 'Dự án' }
};

const getEventPath = (event) => {
  if (!event.entityId) return '';
  if (event.type === 'property') return `/chi-tiet-nha/${event.entityId}`;
  if (event.type === 'design') return `/thiet-ke/${event.entityId}`;
  if (event.type === 'architect') return `/kien-truc-su/arc_00${event.entityId}`;
  if (event.type === 'order') return `/dashboard/don-mua-dich-vu/${event.entityId}`;
  if (event.type === 'project') return `/my-projects/${event.entityId}`;
  if (event.type === 'consultation') return '/quan-ly-tu-van';
  return '';
};

const formatDate = (value) => new Intl.DateTimeFormat('vi-VN', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value));

const JourneyTimeline = ({ events = [], loading }) => {
  const navigate = useNavigate();

  if (loading) return <div className="mj-steps-detail"><div className="mj-card mj-empty-state">Đang tải hoạt động hành trình...</div></div>;

  return (
    <div className="mj-steps-detail">
      <div className="mj-sd-card active">
        <div className="mj-sd-header">
          <div className="mj-sd-icon-main bg-blue"><Heart size={24} className="text-white" /></div>
          <div className="mj-sd-header-text">
            <p className="mj-sd-step-num">Hoạt động gần đây</p>
            <h3 className="mj-sd-title">Dòng thời gian hành trình</h3>
            <p className="mj-sd-desc">Các hoạt động được xác nhận từ tài khoản và các nghiệp vụ của bạn trên HomeMatch.</p>
          </div>
        </div>
        <div className="mj-journey-timeline">
          {events.length === 0 ? <div className="mj-empty-copy"><Circle size={18} /> Chưa có hoạt động nào được ghi nhận.</div> : events.map(event => {
            const meta = eventMeta[event.type] || eventMeta.milestone;
            const Icon = meta.icon;
            const path = getEventPath(event);
            return <div key={`${event.type}-${event.eventId}`} className="mj-journey-event">
              <div className="mj-journey-event-icon"><Icon size={17} /></div>
              <div className="mj-journey-event-content">
                <span className="mj-journey-event-type">{meta.label}</span>
                <h4>{event.title}</h4>
                <p>{event.description || `Trạng thái: ${event.status || 'Đang cập nhật'}`}</p>
                <time>{formatDate(event.occurredAt)}</time>
              </div>
              {path && <button type="button" className="mj-sd-btn outline" onClick={() => navigate(path)}>Xem chi tiết <ArrowRight size={14} /></button>}
              {event.status === 'Completed' && <Check size={17} className="mj-journey-event-complete" />}
            </div>;
          })}
        </div>
      </div>
    </div>
  );
};

export default JourneyTimeline;