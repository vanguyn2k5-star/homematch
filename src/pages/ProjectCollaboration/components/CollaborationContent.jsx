import React, { useState } from 'react';
import { 
  ArrowLeft, MapPin, CalendarDays, Share2, 
  LayoutDashboard, FileText, MessageSquare, DollarSign, CalendarCheck, Users, Settings,
  Crown, MoreVertical, Eye, Edit3, ShieldCheck,
  Search, UserPlus, Plus, ArrowRight, Home, CheckCircle2, X
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './CollaborationContent.css';

const initialMembers = [
  { id: 'm1', name: 'Nguyễn Văn An', role: 'Chủ sở hữu dự án', email: 'nguyenvanan@gmail.com', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100', access: 'Quản trị', isOwner: true },
  { id: 'm2', name: 'Nguyễn Minh Tuấn', role: 'Kiến trúc sư', email: 'kts.minhtuan@gmail.com', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100', access: 'Chỉnh sửa' },
  { id: 'm3', name: 'Trần Thị Mai', role: 'Kỹ thuật viên', email: 'maitk@homematch.vn', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=100', access: 'Chỉnh sửa' },
  { id: 'm4', name: 'Lê Văn Hùng', role: 'Nhà thầu', email: 'hungnt@homematch.vn', avatar: 'https://images.unsplash.com/photo-1504307651254-35680f356f12?auto=format&fit=crop&q=80&w=100', access: 'Bình luận' },
];

const initialSuggested = [
  { id: 'sm1', name: 'Nguyễn Thị Hoa', role: 'Bà xã', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100', category: 'Gia đình' },
  { id: 'sm2', name: 'Lê Văn Nam', role: 'Anh trai', avatar: 'https://images.unsplash.com/photo-1504307651254-35680f356f12?auto=format&fit=crop&q=80&w=100', category: 'Gia đình' },
  { id: 'sm3', name: 'KTS. Lê Quang', role: 'Kiến trúc sư', avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=100', category: 'Kiến trúc sư' },
];

const activities = [
  { id: 'a1', name: 'Nguyễn Minh Tuấn', text: 'đã thêm bản vẽ Mặt bằng tầng 2 vào dự án', time: '2 giờ trước', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100' },
  { id: 'a2', name: 'Trần Thị Mai', text: 'đã bình luận vào bản vẽ Phối cảnh ngoại thất', time: '4 giờ trước', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=100' },
];

const CollaborationContent = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('collaboration');
  const [members, setMembers] = useState(initialMembers);
  const [suggested, setSuggested] = useState(initialSuggested);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('Tất cả');
  const [toast, setToast] = useState(null);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');

  const showNotification = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  const handleAddMember = (member) => {
    setMembers([...members, { ...member, email: `${member.name.replace(/\s/g, '').toLowerCase()}@gmail.com`, access: 'Xem' }]);
    setSuggested(suggested.filter(s => s.id !== member.id));
    showNotification(`Đã thêm ${member.name} vào dự án!`);
  };

  const handleInvite = () => {
    if (!inviteEmail) return showNotification('Vui lòng nhập email!');
    showNotification(`Đã gửi lời mời tới ${inviteEmail}`);
    setShowInviteModal(false);
    setInviteEmail('');
  };

  const filteredSuggested = suggested.filter(s => {
    const matchSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchFilter = filter === 'Tất cả' || s.category === filter;
    return matchSearch && matchFilter;
  });

  return (
    <main className="collab-content" style={{ position: 'relative' }}>
      {/* Toast Notification */}
      {toast && (
        <div style={{ position: 'fixed', bottom: '20px', right: '20px', background: '#10B981', color: 'white', padding: '12px 24px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', zIndex: 1000, display: 'flex', alignItems: 'center', gap: '8px' }}>
          <CheckCircle2 size={18} /> {toast}
        </div>
      )}

      {/* Invite Modal */}
      {showInviteModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ background: 'white', padding: '24px', borderRadius: '12px', width: '400px', maxWidth: '90%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 'bold' }}>Mời thành viên</h3>
              <button onClick={() => setShowInviteModal(false)}><X size={20} className="text-gray-500" /></button>
            </div>
            <input 
              type="email" 
              placeholder="Nhập email người muốn mời..." 
              style={{ width: '100%', padding: '10px 12px', border: '1px solid #E2E8F0', borderRadius: '6px', marginBottom: '16px' }}
              value={inviteEmail}
              onChange={e => setInviteEmail(e.target.value)}
            />
            <button 
              onClick={handleInvite}
              style={{ width: '100%', padding: '10px', background: '#3B82F6', color: 'white', borderRadius: '6px', fontWeight: 'bold' }}
            >
              Gửi lời mời
            </button>
          </div>
        </div>
      )}

      <button className="collab-back-btn" onClick={() => navigate('/dashboard')}>
        <ArrowLeft size={16} /> Quay lại dự án
      </button>

      {/* Top Banner */}
      <div className="collab-banner">
        <div className="cb-bg" style={{backgroundImage: "url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200')"}}></div>
        <div className="cb-overlay"></div>
        <div className="cb-inner">
          <div className="cb-left">
            <img src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=300" alt="Project" className="cb-thumb" />
            <div className="cb-info">
              <span className="cb-status">Đang triển khai</span>
              <h1 className="cb-title">Nhà phố hiện đại – Quận 9</h1>
              <p className="cb-location"><MapPin size={14}/> Quận 9, TP. Hồ Chí Minh</p>
              
              <div className="cb-meta-row">
                <div className="cb-meta-item">
                  <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100" alt="KTS" className="cb-avatar" />
                  <div>
                    <p className="cbm-name">KTS. Nguyễn Minh Tuấn</p>
                    <p className="cbm-role">Kiến trúc sư phụ trách</p>
                  </div>
                </div>
                <div className="cb-meta-item">
                  <CalendarDays size={18} className="cbm-icon" />
                  <div>
                    <p className="cbm-label">Bắt đầu</p>
                    <p className="cbm-val">12/05/2025</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="cb-right">
            <div className="cb-slogan">
              <p>Cùng nhau xây dựng</p>
              <p>ngôi nhà mơ ước! <Home size={20}/></p>
            </div>
            <button className="cb-share-btn" onClick={() => showNotification('Đã sao chép liên kết chia sẻ!')}>
              <Share2 size={16}/> Chia sẻ
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="collab-tabs">
        {[
          { id: 'overview', icon: LayoutDashboard, label: 'Tổng quan' },
          { id: 'docs', icon: FileText, label: 'Bản vẽ & Tài liệu' },
          { id: 'chat', icon: MessageSquare, label: 'Trao đổi' },
          { id: 'finance', icon: DollarSign, label: 'Tài chính' },
          { id: 'tasks', icon: CalendarCheck, label: 'Công việc' },
          { id: 'collaboration', icon: Users, label: 'Cộng tác dự án' },
          { id: 'settings', icon: Settings, label: 'Cài đặt' },
        ].map(tab => (
          <button 
            key={tab.id}
            className={`collab-tab ${activeTab === tab.id ? 'active' : ''}`} 
            onClick={() => {
              setActiveTab(tab.id);
              if (tab.id !== 'collaboration') showNotification(`Đang chuyển sang tab ${tab.label}...`);
            }}
          >
            <tab.icon size={16} /> {tab.label}
          </button>
        ))}
      </div>

      <div className="collab-main-layout">
        {/* LEFT & MIDDLE COLUMNS WRAPPER */}
        <div className="cml-left-wrapper">
          
          <div className="cml-row-1">
            {/* Members List */}
            <div className="collab-box members-box">
              <div className="box-header-flex">
                <div>
                  <h3 className="box-title">Thành viên dự án</h3>
                  <p className="box-desc">Quản lý những người đang tham gia dự án của bạn</p>
                </div>
                <button className="btn-outline" onClick={() => setShowInviteModal(true)}>
                  <UserPlus size={14} /> Mời thành viên
                </button>
              </div>
              <div className="members-list">
                {members.map(m => (
                  <div className="member-item" key={m.id}>
                    <img src={m.avatar} alt={m.name} className="member-avatar" />
                    <div className="member-info">
                      <p className="member-name">{m.name} {m.isOwner && <Crown size={14} className="text-yellow-500" />}</p>
                      <p className="member-role">{m.role}</p>
                      <p className="member-email">{m.email}</p>
                    </div>
                    <select 
                      className={`member-access ${m.access === 'Quản trị' ? 'admin' : m.access === 'Chỉnh sửa' ? 'edit' : m.access === 'Bình luận' ? 'comment' : 'view'}`}
                      value={m.access}
                      onChange={(e) => {
                        const newMembers = members.map(x => x.id === m.id ? { ...x, access: e.target.value } : x);
                        setMembers(newMembers);
                        showNotification(`Đã đổi quyền của ${m.name} thành ${e.target.value}`);
                      }}
                      style={{ border: 'none', background: 'transparent', outline: 'none', cursor: 'pointer', appearance: 'none', paddingRight: '10px' }}
                      disabled={m.isOwner}
                    >
                      <option value="Quản trị">Quản trị</option>
                      <option value="Chỉnh sửa">Chỉnh sửa</option>
                      <option value="Bình luận">Bình luận</option>
                      <option value="Xem">Xem</option>
                    </select>
                    <button className="member-more" onClick={() => showNotification(`Tuỳ chọn cho ${m.name}`)}><MoreVertical size={16}/></button>
                  </div>
                ))}
              </div>
            </div>

            {/* Access Rights Matrix */}
            <div className="collab-box rights-box">
              <div className="box-header-flex">
                <div>
                  <h3 className="box-title">Phân quyền truy cập</h3>
                  <p className="box-desc">Tùy chỉnh quyền cho từng thành viên</p>
                </div>
              </div>
              
              <div className="rights-matrix">
                <div className="rm-header">
                  <div></div>
                  <span>Xem</span>
                  <span>Bình luận</span>
                  <span>Chỉnh sửa</span>
                  <span>Quản trị</span>
                </div>
                
                <div className="rm-row">
                  <div className="rm-info">
                    <div className="rm-icon-wrap blue"><Eye size={16}/></div>
                    <div>
                      <p className="rm-title">Xem</p>
                      <p className="rm-desc">Xem thông tin, bản vẽ, tài liệu dự án</p>
                    </div>
                  </div>
                  <input type="checkbox" checked readOnly />
                  <input type="checkbox" disabled />
                  <input type="checkbox" disabled />
                  <input type="checkbox" disabled />
                </div>
                
                <div className="rm-row">
                  <div className="rm-info">
                    <div className="rm-icon-wrap orange"><MessageSquare size={16}/></div>
                    <div>
                      <p className="rm-title">Bình luận</p>
                      <p className="rm-desc">Thảo luận, để lại ý kiến</p>
                    </div>
                  </div>
                  <input type="checkbox" checked readOnly />
                  <input type="checkbox" checked readOnly />
                  <input type="checkbox" disabled />
                  <input type="checkbox" disabled />
                </div>

                <div className="rm-row">
                  <div className="rm-info">
                    <div className="rm-icon-wrap green"><Edit3 size={16}/></div>
                    <div>
                      <p className="rm-title">Chỉnh sửa</p>
                      <p className="rm-desc">Chỉnh sửa nội dung, tài liệu</p>
                    </div>
                  </div>
                  <input type="checkbox" checked readOnly />
                  <input type="checkbox" checked readOnly />
                  <input type="checkbox" checked readOnly />
                  <input type="checkbox" disabled />
                </div>
              </div>
              
              <div className="rm-footer">
                <button className="btn-primary" onClick={() => showNotification('Đã lưu cấu hình phân quyền!')}>Lưu thay đổi</button>
              </div>
            </div>
          </div>

          {/* Add Member Section */}
          <div className="collab-box add-member-box">
            <h3 className="box-title mb-4">Thêm thành viên</h3>
            <div className="am-header-flex">
              <div className="am-filters">
                {['Tất cả', 'Gia đình', 'Kiến trúc sư', 'Nhà thầu'].map(f => (
                  <button 
                    key={f}
                    className={`am-filter ${filter === f ? 'active' : ''}`} 
                    onClick={() => setFilter(f)}
                  >
                    {f}
                  </button>
                ))}
              </div>
              <div className="am-search-area">
                <div className="am-search-box">
                  <Search size={14} className="text-gray-400" />
                  <input 
                    type="text" 
                    placeholder="Tìm kiếm người..." 
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                  />
                </div>
                <button className="btn-outline" onClick={() => setShowInviteModal(true)}><UserPlus size={14}/> Chọn từ danh bạ</button>
              </div>
            </div>

            <div className="am-suggested-grid">
              {filteredSuggested.length > 0 ? filteredSuggested.map(sm => (
                <div className="am-card" key={sm.id}>
                  <img src={sm.avatar} alt={sm.name} className="am-card-avatar" />
                  <div className="am-card-info">
                    <p className="am-card-name">{sm.name}</p>
                    <p className="am-card-role">{sm.role}</p>
                  </div>
                  <button className="am-card-add-btn" onClick={() => handleAddMember(sm)}>Thêm</button>
                </div>
              )) : (
                <p style={{ color: '#64748B', gridColumn: '1 / -1', textAlign: 'center', padding: '20px' }}>Không tìm thấy kết quả nào.</p>
              )}
            </div>
          </div>

          {/* Bottom Promo Banner */}
          <div className="collab-bottom-banner">
            <div className="cbb-icon-wrap"><Users size={24}/></div>
            <div className="cbb-text">
              <h4>Cùng nhau biến kế hoạch thành hiện thực</h4>
              <p>Chia sẻ dự án với người thân, bạn bè và các chuyên gia để nhận được nhiều ý tưởng và hỗ trợ tốt nhất.</p>
            </div>
            <div className="cbb-right-bg" style={{backgroundImage: "url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=400')"}}></div>
            <button className="cbb-btn" onClick={() => setShowInviteModal(true)}>Mời thành viên ngay <ArrowRight size={16}/></button>
          </div>

        </div>

        {/* RIGHT COLUMN */}
        <div className="cml-right-wrapper">
          
          {/* Recent Activity */}
          <div className="collab-box">
            <div className="box-header-flex">
              <h3 className="box-title">Hoạt động gần đây</h3>
              <button className="box-link-blue" onClick={() => showNotification('Đang mở trang hoạt động...')}>Xem tất cả <ArrowRight size={14}/></button>
            </div>
            <div className="activity-list">
              {activities.map(act => (
                <div className="activity-item" key={act.id}>
                  <img src={act.avatar} alt={act.name} className="activity-avatar" />
                  <div className="activity-info">
                    <p className="activity-text"><strong>{act.name}</strong> {act.text}</p>
                    <p className="activity-time">{act.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Info */}
          <div className="collab-box">
            <h3 className="box-title mb-4">Thông tin dự án nhanh</h3>
            <div className="qi-list">
              <div className="qi-item">
                <div className="qi-label"><Users size={16}/> Tổng thành viên</div>
                <div className="qi-val">{members.length} người</div>
              </div>
              <div className="qi-item">
                <div className="qi-label"><Crown size={16}/> Vai trò của bạn</div>
                <div className="qi-val">Chủ sở hữu</div>
              </div>
              <div className="qi-item">
                <div className="qi-label"><CalendarDays size={16}/> Ngày tạo dự án</div>
                <div className="qi-val">12/05/2025</div>
              </div>
            </div>
          </div>

          {/* Promo Card */}
          <div className="promo-card">
            <div className="promo-icon"><Home size={20} className="text-blue-600"/></div>
            <h4 className="promo-title">Cùng nhau làm nên<br/>ngôi nhà trong mơ!</h4>
            <p className="promo-desc">Mời thêm người thân, bạn bè để cùng theo dõi và đóng góp cho dự án.</p>
            <button className="promo-btn" onClick={() => setShowInviteModal(true)}>Mời ngay <ArrowRight size={14}/></button>
            <img src="https://cdni.iconscout.com/illustration/premium/thumb/teamwork-illustration-download-in-svg-png-gif-file-formats--business-team-success-pack-illustrations-4819777.png" alt="Promo" className="promo-img" />
          </div>

        </div>
      </div>
    </main>
  );
};

export default CollaborationContent;
