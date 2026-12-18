import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { 
  ArrowLeft, CalendarDays, Share2, Box, Check, FileText, 
  MessageSquare, CalendarCheck, DollarSign, Activity, 
  MoreVertical, Paperclip, Image as ImageIcon, Send, Phone, Video, 
  MoreHorizontal, Circle, CheckCircle2, ChevronRight, ChevronDown, Download, ArrowRight
} from 'lucide-react';
import './ProjectContent.css';

const timelineSteps = [
  { id: 1, label: 'Khảo sát', date: '12/05/2025', status: 'completed' },
  { id: 2, label: 'Thiết kế', date: '25/05/2025', status: 'completed' },
  { id: 3, label: 'Chỉnh sửa', date: '10/06/2025', status: 'completed' },
  { id: 4, label: 'Duyệt bản vẽ', date: '20/06/2025', status: 'active' },
  { id: 5, label: 'Thi công', date: 'Chưa bắt đầu', status: 'upcoming' },
  { id: 6, label: 'Hoàn thành', date: 'Chưa bắt đầu', status: 'upcoming' },
];

const documents = [
  { id: 'doc1', title: 'Mặt bằng tầng 1', type: 'PDF', size: '2.4 MB', status: 'Đã xem', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=300' },
  { id: 'doc2', title: 'Mặt bằng tầng 2', type: 'PDF', size: '2.1 MB', status: 'Bản mới', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=300' },
  { id: 'doc3', title: 'Phối cảnh ngoại thất', type: 'JPG', size: '5.8 MB', status: 'Đã xem', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=300' },
  { id: 'doc4', title: 'Thiết kế nội thất', type: 'PDF', size: '4.3 MB', status: 'Cần phản hồi', image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=300' },
  { id: 'doc5', title: 'Bản vẽ kết cấu', type: 'PDF', size: '3.2 MB', status: 'Đã xem', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=300' },
  { id: 'doc6', title: 'File CAD', type: 'DWG', size: '12.5 MB', status: 'Bản mới', isIcon: true },
  { id: 'doc7', title: 'Thuyết minh thiết kế', type: 'PDF', size: '1.8 MB', status: 'Đã xem', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=300' },
  { id: 'doc8', title: 'Ảnh thực tế công trình', type: 'JPG', size: '6.7 MB', status: 'Đang cập nhật', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=300' },
];

const chatContacts = [
  { id: 'c1', name: 'KTS. Nguyễn Minh Tuấn', role: 'Kiến trúc sư', lastMsg: 'Đã gửi bản vẽ tầng 2. Anh/Chị xem...', time: '10:24', unread: 2, avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100' },
  { id: 'c2', name: 'Đội thi công', role: 'Quản lý dự án', lastMsg: 'Cập nhật tiến độ thi công ngày 18/08.', time: '09:15', unread: 1, avatar: 'https://images.unsplash.com/photo-1504307651254-35680f356f12?auto=format&fit=crop&q=80&w=100' },
  { id: 'c3', name: 'Bạn & Hỗ trợ', role: 'CSKH', lastMsg: 'Cảm ơn anh/chị đã liên hệ!', time: 'Hôm qua', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=100' },
];

const chatMessages = [
  { id: 'm1', sender: 'kts', text: 'Đã gửi bản vẽ tầng 2 đã chỉnh sửa theo yêu cầu của anh. Anh/Chị kiểm tra và cho ý kiến nhé!', time: '10:24', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100' },
  { id: 'm2', sender: 'kts', file: { name: 'Mat_bang_tang_2.pdf', size: '2.1 MB' }, time: '10:24', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100' },
  { id: 'm3', sender: 'me', text: 'Bản vẽ rất đẹp ạ! Anh có thể điều chỉnh thêm phần phòng khách theo hướng này giúp em không?', time: '10:32', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100' },
  { id: 'm4', sender: 'kts', text: 'Được rồi, em sẽ cập nhật trong hôm nay. Dự kiến 3h chiều sẽ có bản mới.', time: '10:35', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100' },
];

const tasks = [
  { id: 't1', title: 'Duyệt phương án phòng khách', date: 'Hạn 20/08/2026', completed: false, tag: 'Ưu tiên' },
  { id: 't2', title: 'Xác nhận vật liệu hoàn thiện', date: 'Hạn 25/08/2026', completed: false, tag: 'Ưu tiên' },
  { id: 't3', title: 'Thanh toán đợt 2', date: 'Hạn 30/08/2026', completed: false, tag: 'Thanh toán' },
  { id: 't4', title: 'Duyệt mặt bằng tầng 1', date: 'Hoàn thành 15/08/2026', completed: true },
  { id: 't5', title: 'Chọn màu sơn nội thất', date: 'Hạn 28/08/2026', completed: false },
];

const updates = [
  { id: 'u1', type: 'kts', text: 'KTS. Nguyễn Minh Tuấn vừa cập nhật bản vẽ tầng 2', time: '10:24 - 18/08/2026', icon: FileText, avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100' },
  { id: 'u2', type: 'image', text: 'Đội thi công đã gửi hình ảnh tiến độ thi công', time: '09:15 - 18/08/2026', icon: ImageIcon, avatar: 'https://images.unsplash.com/photo-1504307651254-35680f356f12?auto=format&fit=crop&q=80&w=100' },
  { id: 'u3', type: 'me', text: 'Bạn đã duyệt phương án phòng khách', time: '21:30 - 17/08/2026', icon: CheckCircle2, avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100' },
  { id: 'u4', type: 'payment', text: 'Thanh toán đợt 1 thành công', time: '16:45 - 15/08/2026', icon: CheckCircle2, avatar: null },
];

const budgetData = [
  { name: 'Đã thanh toán', value: 65, color: '#0ea5e9' },
  { name: 'Còn lại', value: 35, color: '#e2e8f0' },
];

const ProjectContent = () => {
  const [activeTab, setActiveTab] = useState('docs');

  return (
    <main className="pmt-content">
      {/* Top Banner Area */}
      <div className="pmt-header-card">
        <div className="phc-left">
          <button className="phc-back-btn">
            <ArrowLeft size={16} /> Quay lại danh sách dự án
          </button>
          <div className="phc-title-row">
            <h1 className="phc-title">Nhà phố hiện đại – Quận 9</h1>
            <span className="phc-status-badge">Đang triển khai</span>
          </div>
          
          <div className="phc-progress-wrap">
            <div className="phc-progress-bar">
              <div className="phc-progress-fill" style={{width: '65%'}}></div>
            </div>
            <span className="phc-progress-text"><strong>65%</strong> hoàn thành</span>
          </div>

          <div className="phc-info-row">
            <div className="phc-architect">
              <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100" alt="Avatar" className="phc-avatar" />
              <div>
                <p className="phc-architect-name">KTS. Nguyễn Minh Tuấn</p>
                <p className="phc-architect-role">Kiến trúc sư phụ trách</p>
              </div>
            </div>
            <div className="phc-date-box">
              <CalendarDays size={18} className="text-gray-400" />
              <div>
                <p className="phc-date-label">Ngày bắt đầu</p>
                <p className="phc-date-value">12/05/2025</p>
              </div>
            </div>
            <div className="phc-date-box">
              <CalendarDays size={18} className="text-gray-400" />
              <div>
                <p className="phc-date-label">Dự kiến hoàn thành</p>
                <p className="phc-date-value">30/11/2025</p>
              </div>
            </div>
            <button className="phc-btn-secondary" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}><Share2 size={16} /> Chia sẻ</button>
          </div>
        </div>
        <div className="phc-right-bg" style={{backgroundImage: "url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800')"}}>
          <button className="phc-btn-primary" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}><Box size={16} /> Xem 3D <ChevronRight size={16} /></button>
        </div>
      </div>

      <div className="pmt-main-layout">
        {/* LEFT COLUMN */}
        <div className="pmt-left-col">
          
          {/* Timeline Box */}
          <div className="pmt-box">
            <div className="box-header-flex">
              <h3 className="box-title">Tiến độ dự án</h3>
              <button className="box-link-blue" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>Xem chi tiết timeline <ChevronRight size={14}/></button>
            </div>
            <div className="timeline-horizontal">
              {timelineSteps.map((step, idx) => (
                <div className={`tlh-step ${step.status}`} key={step.id}>
                  <div className="tlh-marker-wrapper">
                    <div className="tlh-line"></div>
                    <div className="tlh-marker">
                      {step.status === 'completed' ? <Check size={14} /> : step.id}
                    </div>
                  </div>
                  <div className="tlh-info">
                    <p className="tlh-label">{step.label}</p>
                    <p className="tlh-date">{step.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Main Tabs */}
          <div className="pmt-tabs">
            <button className={`pmt-tab ${activeTab === 'docs' ? 'active' : ''}`} onClick={() => setActiveTab('docs')}>
              <FileText size={16} /> Tài liệu & bản vẽ
            </button>
            <button className={`pmt-tab ${activeTab === 'chat' ? 'active' : ''}`} onClick={() => setActiveTab('chat')}>
              <MessageSquare size={16} /> Trao đổi dự án
            </button>
            <button className={`pmt-tab ${activeTab === 'tasks' ? 'active' : ''}`} onClick={() => setActiveTab('tasks')}>
              <CalendarCheck size={16} /> Công việc
            </button>
            <button className={`pmt-tab ${activeTab === 'finance' ? 'active' : ''}`} onClick={() => setActiveTab('finance')}>
              <DollarSign size={16} /> Tài chính
            </button>
            <button className={`pmt-tab ${activeTab === 'updates' ? 'active' : ''}`} onClick={() => setActiveTab('updates')}>
              <Activity size={16} /> Cập nhật
            </button>
          </div>

          {/* TAB CONTENT: Documents */}
          {activeTab === 'docs' && (
            <div className="pmt-box pmt-docs-section">
              <div className="box-header-flex">
                <h3 className="box-title">Tài liệu & bản vẽ</h3>
                <button className="box-filter-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>Tất cả (12) <ChevronDown size={14} /></button>
              </div>
              <div className="docs-grid">
                {documents.map(doc => (
                  <div className="doc-card" key={doc.id}>
                    <div className="doc-preview">
                      {doc.isIcon ? (
                        <div className="doc-icon-preview">
                          <span className="doc-type-badge blue">DWG</span>
                          <FileText size={48} className="text-blue-500" />
                        </div>
                      ) : (
                        <>
                          <img src={doc.image} alt={doc.title} className="doc-img" />
                          <span className="doc-type-badge">{doc.type}</span>
                        </>
                      )}
                      <button className="doc-more-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}><MoreHorizontal size={16} /></button>
                    </div>
                    <div className="doc-info">
                      <div className="doc-title-row">
                        <FileText size={16} className="text-gray-400" />
                        <span className="doc-title">{doc.title}</span>
                      </div>
                      <div className="doc-meta-row">
                        <span className="doc-size">{doc.type} • {doc.size}</span>
                      </div>
                      <div className="doc-status-row">
                        <span className={`doc-status-tag ${doc.status === 'Đã xem' ? 'viewed' : doc.status === 'Bản mới' ? 'new' : doc.status === 'Cần phản hồi' ? 'urgent' : 'pending'}`}>
                          {doc.status}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB CONTENT: Chat (Trao đổi dự án) */}
          <div className="pmt-box pmt-chat-section">
            <div className="box-header-flex">
              <h3 className="box-title">Trao đổi dự án</h3>
            </div>
            <div className="chat-container">
              <div className="chat-sidebar">
                {chatContacts.map(contact => (
                  <div className={`chat-contact ${contact.id === 'c1' ? 'active' : ''}`} key={contact.id}>
                    <div className="chat-contact-avatar">
                      <img src={contact.avatar} alt={contact.name} />
                      {contact.unread && <span className="chat-unread-badge">{contact.unread}</span>}
                    </div>
                    <div className="chat-contact-info">
                      <div className="cci-top">
                        <span className="cci-name">{contact.name}</span>
                        <span className="cci-time">{contact.time}</span>
                      </div>
                      <span className="cci-role">{contact.role}</span>
                      <p className="cci-lastmsg">{contact.lastMsg}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="chat-main">
                <div className="chat-header">
                  <div className="chat-header-user">
                    <img src={chatContacts[0].avatar} alt="User" />
                    <div>
                      <h4 className="chu-name">{chatContacts[0].name}</h4>
                      <p className="chu-role">{chatContacts[0].role}</p>
                    </div>
                  </div>
                  <div className="chat-header-actions">
                    <button><Phone size={18}/></button>
                    <button><Video size={18}/></button>
                    <button><MoreVertical size={18}/></button>
                  </div>
                </div>
                <div className="chat-messages">
                  {chatMessages.map(msg => (
                    <div className={`chat-msg-wrapper ${msg.sender === 'me' ? 'me' : 'other'}`} key={msg.id}>
                      {msg.sender !== 'me' && <img src={msg.avatar} alt="avatar" className="chat-msg-avatar" />}
                      <div className="chat-msg-content">
                        {msg.text && (
                          <div className={`chat-bubble ${msg.sender === 'me' ? 'me' : 'other'}`}>
                            {msg.text}
                          </div>
                        )}
                        {msg.file && (
                          <div className="chat-file-bubble">
                            <FileText size={32} className="text-red-500"/>
                            <div>
                              <p className="cfb-name">{msg.file.name}</p>
                              <p className="cfb-size">{msg.file.size}</p>
                            </div>
                            <button className="cfb-download" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}><Download size={16}/></button>
                          </div>
                        )}
                        <span className="chat-msg-time">{msg.time}</span>
                      </div>
                      {msg.sender === 'me' && <img src={msg.avatar} alt="avatar" className="chat-msg-avatar" />}
                    </div>
                  ))}
                </div>
                <div className="chat-input-area">
                  <input type="text" placeholder="Nhập tin nhắn..." className="chat-input" />
                  <button className="chat-action-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}><Paperclip size={20}/></button>
                  <button className="chat-action-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}><ImageIcon size={20}/></button>
                  <button className="chat-send-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}><Send size={18}/></button>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN */}
        <div className="pmt-right-col">
          
          {/* Tasks Box */}
          <div className="pmt-box">
            <div className="box-header-flex">
              <h3 className="box-title">Công việc cần xử lý</h3>
              <button className="box-link-blue" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>Xem tất cả <ChevronRight size={14}/></button>
            </div>
            <div className="task-filters">
              <button className="tf-btn active" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>Tất cả (5)</button>
              <button className="tf-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>Ưu tiên (2)</button>
              <button className="tf-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>Đã hoàn thành (3)</button>
            </div>
            <div className="task-list">
              {tasks.map(task => (
                <div className="task-item" key={task.id}>
                  <button className="task-check-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>
                    {task.completed ? <CheckCircle2 size={20} className="text-green-500" /> : <Circle size={20} className="text-gray-300" />}
                  </button>
                  <div className="task-info">
                    <p className={`task-title ${task.completed ? 'completed' : ''}`}>{task.title}</p>
                    <div className="task-meta">
                      <span className={`task-date ${task.completed ? 'completed' : ''}`}>{task.date}</span>
                      {task.tag && <span className={`task-tag ${task.tag === 'Ưu tiên' ? 'urgent' : 'payment'}`}>{task.tag}</span>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Finance Box */}
          <div className="pmt-box">
            <div className="box-header-flex">
              <h3 className="box-title">Tài chính dự án</h3>
              <button className="box-link-blue" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>Xem chi tiết <ChevronRight size={14}/></button>
            </div>
            <div className="finance-summary">
              <div className="finance-chart">
                <ResponsiveContainer width="100%" height={100}>
                  <PieChart>
                    <Pie data={budgetData} innerRadius={35} outerRadius={45} paddingAngle={0} dataKey="value" stroke="none">
                      {budgetData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="chart-center-val">65%</div>
              </div>
              <div className="finance-total">
                <p className="ft-label">Tổng ngân sách</p>
                <p className="ft-val">1.200.000.000đ</p>
              </div>
            </div>
            <div className="finance-legend">
              <div className="fl-item">
                <div><span className="fl-dot blue"></span> Đã thanh toán</div>
                <div className="fl-val">780.000.000đ <span className="fl-pct">(65%)</span></div>
              </div>
              <div className="fl-item">
                <div><span className="fl-dot gray"></span> Còn lại</div>
                <div className="fl-val">420.000.000đ <span className="fl-pct">(35%)</span></div>
              </div>
            </div>
            
            <div className="payment-milestones">
              <h4 className="pm-title">Các đợt thanh toán</h4>
              <div className="pm-list">
                <div className="pm-item">
                  <div className="pm-icon-wrap"><FileText size={14} className="text-gray-400"/></div>
                  <div className="pm-info">
                    <p className="pm-name">Đợt 1 - Đặt cọc 20%</p>
                    <p className="pm-amount">240.000.000đ</p>
                  </div>
                  <span className="pm-status paid">Đã thanh toán</span>
                </div>
                <div className="pm-item">
                  <div className="pm-icon-wrap"><FileText size={14} className="text-gray-400"/></div>
                  <div className="pm-info">
                    <p className="pm-name">Đợt 2 - Thiết kế 30%</p>
                    <p className="pm-amount">360.000.000đ</p>
                  </div>
                  <span className="pm-status pending">Đang chờ</span>
                </div>
                <div className="pm-item">
                  <div className="pm-icon-wrap"><FileText size={14} className="text-gray-400"/></div>
                  <div className="pm-info">
                    <p className="pm-name">Đợt 3 - Thi công 40%</p>
                    <p className="pm-amount">480.000.000đ</p>
                  </div>
                  <span className="pm-status unpaid">Chưa thanh toán</span>
                </div>
              </div>
            </div>
          </div>

          {/* Updates Box */}
          <div className="pmt-box">
            <div className="box-header-flex">
              <h3 className="box-title">Cập nhật mới nhất</h3>
              <button className="box-link-blue">Xem tất cả <ChevronRight size={14}/></button>
            </div>
            <div className="updates-list">
              {updates.map(upd => (
                <div className="upd-item" key={upd.id}>
                  <div className="upd-icon-col">
                    {upd.avatar ? (
                      <img src={upd.avatar} alt="avt" className="upd-avatar" />
                    ) : (
                      <div className="upd-icon-circle"><upd.icon size={16} /></div>
                    )}
                    <div className="upd-line"></div>
                  </div>
                  <div className="upd-info">
                    <p className="upd-text"><strong>{upd.type === 'kts' ? 'KTS. Nguyễn Minh Tuấn ' : upd.type === 'me' ? 'Bạn ' : ''}</strong>
                    {upd.text.replace('KTS. Nguyễn Minh Tuấn ', '').replace('Bạn ', '')}</p>
                    <p className="upd-time">{upd.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Banner */}
      <div className="pmt-bottom-banner">
        <div className="pbb-bg-image" style={{backgroundImage: "url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200')"}}></div>
        <div className="pbb-overlay"></div>
        <div className="pbb-content">
          <div className="pbb-left">
            <div className="pbb-icon-wrap"><Box size={24}/></div>
            <div>
              <h2>Cùng bạn xây dựng tổ ấm mơ ước</h2>
              <p>HomeMatch luôn đồng hành trong từng bước của hành trình, từ bản vẽ<br/>đến khi ngôi nhà của bạn hoàn thiện.</p>
            </div>
          </div>
          <button className="pbb-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>Xem chi tiết dự án <ArrowRight size={16}/></button>
        </div>
      </div>
    </main>
  );
};

export default ProjectContent;
