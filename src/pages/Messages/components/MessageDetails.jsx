import { 
  MoreVertical, Star, Briefcase, Clock, 
  FileText, File, CheckCircle2,
  Plus
} from 'lucide-react';
import { useMessagesContext } from '../../../context/MessagesContext';
import { useArchitects } from '../../../context/ArchitectsContext';
import './MessageDetails.css';

const MessageDetails = () => {
  const { getActiveConversation, getActiveMessages } = useMessagesContext();
  const { architects } = useArchitects();
  const conversation = getActiveConversation();
  const messages = getActiveMessages();

  if (!conversation) return <div className="msg-details-container" style={{background: '#f8fafc'}}></div>;

  // Find all file and image attachments in this conversation
  const sharedFiles = messages
    .filter(m => (m.type === 'file' || m.type === 'image') && m.attachments?.length > 0)
    .map(m => m.attachments[0])
    .sort((a, b) => new Date(b.createdAt || Date.now()) - new Date(a.createdAt || Date.now()));

  // We find the partner (the other participant)
  const partnerId = conversation.participants.find(id => id !== 'user_1');
  const partnerDetails = conversation.participantDetails?.[partnerId] || { name: conversation.title, avatar: conversation.avatar };

  // Find matching architect ID from global mock data if possible
  const matchedArchitect = architects?.find(a => a.name === partnerDetails.name);
  const architectTargetId = matchedArchitect ? matchedArchitect.id : 1;

  return (
    <div className="msg-details-container">
      <div className="msg-details-scroll">
        
        {/* Contact Info */}
        <div className="md-section">
          <div className="md-header">
            <h3>Thông tin liên hệ</h3>
            <button className="md-icon-btn"><MoreVertical size={16} /></button>
          </div>
          
          <div className="md-profile">
            <img src={partnerDetails.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(partnerDetails.name)}`} alt={partnerDetails.name} className="md-avatar" />
            <div className="md-profile-info">
              <h4 className="md-name">
                {partnerDetails.name}
                {partnerDetails.verified && <CheckCircle2 size={14} color="#3B82F6" className="verified-badge" />}
              </h4>
              {partnerDetails.rating && (
                <div className="md-rating">
                  <Star size={14} fill="#F59E0B" color="#F59E0B" />
                  <span>{partnerDetails.rating}</span>
                  <span className="md-text-light">({partnerDetails.reviews} đánh giá)</span>
                </div>
              )}
            </div>
          </div>

          {partnerDetails.experience && (
            <div className="md-stats">
              <div className="md-stat-item">
                <Briefcase size={14} className="md-stat-icon" />
                <span>{partnerDetails.projectsCompleted}+ dự án đã hoàn thành</span>
              </div>
              <div className="md-stat-item">
                <Clock size={14} className="md-stat-icon" />
                <span>{partnerDetails.experience}</span>
              </div>
            </div>
          )}

          <div className="md-actions">
            <button className="md-btn-outline" onClick={() => window.location.href = `/kien-truc-su/${architectTargetId}`}>Xem hồ sơ</button>
            <button className="md-btn-primary" onClick={() => window.location.href = '/yeu-cau-tu-van'}>Đặt lịch tư vấn</button>
          </div>
        </div>

        {/* Current Project Context */}
        {conversation.context && (
          <div className="md-section">
            <div className="md-header">
              <h3>Dự án đang trao đổi</h3>
            </div>
            
            <div className="md-project-card">
              <div className="md-pc-top">
                <img src={conversation.context.entityImage} alt="Project" className="md-pc-img" />
                <div className="md-pc-info">
                  <h5>{conversation.context.entityTitle}</h5>
                  <span>Mã dự án: {conversation.context.entityCode}</span>
                </div>
              </div>
              
              {conversation.context.progress !== undefined && (
                <div className="md-pc-progress">
                  <div className="md-pcp-text">
                    <span>Tiến độ</span>
                    <span>{conversation.context.progress}%</span>
                  </div>
                  <div className="md-pcp-bar">
                    <div className="md-pcp-fill" style={{ width: `${conversation.context.progress}%` }}></div>
                  </div>
                </div>
              )}

              {conversation.context.deadline && (
                <div className="md-pc-date">
                  <span>Ngày hoàn thành dự kiến</span>
                  <span className="md-text-dark">{conversation.context.deadline}</span>
                </div>
              )}

              <button 
                className="md-btn-outline w-100" 
                onClick={() => window.location.href = conversation.context.type === 'design' ? `/thiet-ke/${conversation.context.entityId}` : `/mua-nha/${conversation.context.entityId}`}
              >
                Xem chi tiết dự án
              </button>
            </div>
          </div>
        )}

        {/* Shared Files */}
        {sharedFiles.length > 0 && (
          <div className="md-section">
            <div className="md-header">
              <h3>Tệp tin chia sẻ</h3>
              <a href="#" onClick={(e) => e.preventDefault()} className="md-link">Xem tất cả</a>
            </div>
            
            <div className="md-files-list">
              {sharedFiles.slice(0, 5).map(file => (
                <div className="md-file-item" key={file.id}>
                  {file.type === 'image' ? (
                    <img src={file.url} alt={file.name} style={{width: 24, height: 24, borderRadius: 4, objectFit: 'cover'}} />
                  ) : (
                    <FileText size={16} color={file.name.endsWith('.pdf') ? "#EF4444" : "#3B82F6"} className="md-file-icon" />
                  )}
                  <span className="md-file-name" style={{flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', marginLeft: '8px'}}>{file.name}</span>
                  <span className="md-file-size">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quick Notes */}
        <div className="md-section">
          <div className="md-header">
            <h3>Ghi chú nhanh</h3>
          </div>
          <button className="md-btn-dashed" onClick={(e) => {
            const btn = e.currentTarget;
            btn.innerHTML = 'Đã thêm ghi chú ✓';
            btn.style.color = '#10B981';
            btn.style.borderColor = '#10B981';
            setTimeout(() => {
              btn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus"><path d="M5 12h14"/><path d="M12 5v14"/></svg> Thêm ghi chú';
              btn.style.color = '';
              btn.style.borderColor = '';
            }, 2000);
          }}>
            <Plus size={16} /> Thêm ghi chú
          </button>
        </div>

      </div>
    </div>
  );
};

export default MessageDetails;
