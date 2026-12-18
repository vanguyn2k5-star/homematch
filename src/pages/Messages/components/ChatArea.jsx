import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowLeft, Search, Phone, Video, Info, FileText, Download, 
  Paperclip, Image as ImageIcon, File, Smile, Mic, Calendar, Send, MoreHorizontal, CheckCircle2, Check,
  X, PhoneOff, MicOff, Video as VideoOn, VideoOff, Maximize, ChevronDown
} from 'lucide-react';
import { useMessagesContext } from '../../../context/MessagesContext';
import './ChatArea.css';

const ChatArea = () => {
  const { 
    currentUserId, 
    getActiveConversation, 
    getActiveMessages, 
    sendMessage, 
    markAsRead, 
    deleteMessage, 
    reactToMessage,
    showDetails,
    toggleShowDetails,
    setActiveConversationId
  } = useMessagesContext();

  const [inputText, setInputText] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [callState, setCallState] = useState(null); // null, 'calling', 'ongoing'
  const [callType, setCallType] = useState('audio'); // 'audio', 'video'
  const [callDuration, setCallDuration] = useState(0);
  const [isVideoMuted, setIsVideoMuted] = useState(false);
  const [isAudioMuted, setIsAudioMuted] = useState(false);
  const [showScrollBottomBtn, setShowScrollBottomBtn] = useState(false);
  
  const messagesEndRef = useRef(null);
  const chatHistoryRef = useRef(null);
  const fileInputRef = useRef(null);
  const imageInputRef = useRef(null);
  const callTimerRef = useRef(null);
  
  const conversation = getActiveConversation();
  const messages = getActiveMessages();

  // Scroll to bottom helper
  const scrollToBottom = (smooth = true) => {
    messagesEndRef.current?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto' });
  };

  // Scroll to bottom when conversation changes or new message arrives
  useEffect(() => {
    scrollToBottom(false);
  }, [conversation?.id]);

  useEffect(() => {
    scrollToBottom(true);
  }, [messages.length]);

  // Track scroll position to show/hide "scroll to bottom" button
  const handleHistoryScroll = () => {
    if (!chatHistoryRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = chatHistoryRef.current;
    const distanceFromBottom = scrollHeight - scrollTop - clientHeight;
    setShowScrollBottomBtn(distanceFromBottom > 180);
  };

  // Mark as read when messages change
  useEffect(() => {
    if (conversation) {
      markAsRead(conversation.id);
    }
  }, [conversation?.id, messages.length, markAsRead]);

  // Call timer logic
  useEffect(() => {
    if (callState === 'calling') {
      // Simulate answer after 3 seconds
      const t = setTimeout(() => {
        setCallState('ongoing');
      }, 3000);
      return () => clearTimeout(t);
    }
    
    if (callState === 'ongoing') {
      callTimerRef.current = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
      return () => clearInterval(callTimerRef.current);
    } else {
      setCallDuration(0);
    }
  }, [callState]);

  const handleStartCall = (type) => {
    setCallType(type);
    setCallState('calling');
    setIsVideoMuted(type === 'audio');
    setIsAudioMuted(false);
  };

  const handleEndCall = () => {
    setCallState(null);
    setCallDuration(0);
    sendMessage(conversation.id, {
      type: 'system',
      content: `Cuộc gọi ${callType === 'video' ? 'video' : 'thoại'} đã kết thúc (${formatTime(callDuration)})`
    });
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const handleSend = (e) => {
    if (e) e.preventDefault();
    if (!inputText.trim() || !conversation) return;

    sendMessage(conversation.id, {
      type: 'text',
      content: inputText.trim()
    });
    setInputText('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleFileUpload = (e, type) => {
    const file = e.target.files[0];
    if (!file || !conversation) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target.result;
      sendMessage(conversation.id, {
        type: type,
        content: file.name,
        attachments: [{
          id: `att_${Date.now()}`,
          type: type,
          name: file.name,
          size: file.size,
          url: base64
        }]
      });
    };
    reader.readAsDataURL(file);
    e.target.value = ''; // reset input
  };

  if (!conversation) {
    return (
      <div className="chat-area-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', color: '#64748B' }}>
        <MessageSquareIcon size={48} style={{ opacity: 0.2, marginBottom: '16px' }} />
        <p>Chọn một cuộc trò chuyện để bắt đầu</p>
      </div>
    );
  }

  const partnerDetails = conversation ? conversation.participantDetails?.[conversation.participants.find(id => id !== currentUserId)] : null;
  const targetAvatar = conversation?.avatar || partnerDetails?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(conversation?.title || 'U')}`;

  const filteredMessages = messages.filter(msg => {
    if (!showSearch || !searchQuery) return true;
    if (msg.type === 'text') return msg.content.toLowerCase().includes(searchQuery.toLowerCase());
    return false;
  });

  // Format date grouping
  const groupedMessages = [];
  let currentDate = null;

  filteredMessages.forEach(msg => {
    const msgDate = new Date(msg.createdAt).toDateString();
    if (msgDate !== currentDate) {
      currentDate = msgDate;
      const today = new Date().toDateString();
      const label = currentDate === today ? 'Hôm nay' : new Date(msg.createdAt).toLocaleDateString('vi-VN');
      groupedMessages.push({ type: 'divider', id: `div_${msgDate}`, label });
    }
    groupedMessages.push(msg);
  });

  const getStatusIcon = (status) => {
    switch (status) {
      case 'sending': return <span className="chat-msg-time" style={{opacity: 0.5}}>Đang gửi...</span>;
      case 'sent': return <span className="chat-msg-time"><Check size={12} style={{marginLeft: '4px'}} /></span>;
      case 'delivered': return <span className="chat-msg-time"><CheckCircle2 size={12} strokeWidth={1} style={{marginLeft: '4px'}} /></span>;
      case 'seen': return <span className="chat-msg-time"><CheckCircle2 size={12} color="#3B82F6" strokeWidth={2} style={{marginLeft: '4px'}} /></span>;
      case 'failed': return <span className="chat-msg-time" style={{color: 'red'}}>Lỗi</span>;
      default: return null;
    }
  };

  return (
    <div className="chat-area-container">
      {/* Hidden file inputs */}
      <input type="file" ref={fileInputRef} style={{ display: 'none' }} onChange={(e) => handleFileUpload(e, 'file')} />
      <input type="file" ref={imageInputRef} accept="image/*" style={{ display: 'none' }} onChange={(e) => handleFileUpload(e, 'image')} />

      {/* Header */}
      <div className="chat-header">
        <div className="chat-header-left">
          <button 
            className="chat-icon-btn d-lg-none" 
            onClick={() => setActiveConversationId(null)}
            title="Quay lại danh sách"
          >
            <ArrowLeft size={18} />
          </button>
          <div className="chat-header-user">
            <div className="msg-avatar-wrapper">
              {conversation.avatar ? (
                <img src={conversation.avatar} alt={conversation.title} className="msg-avatar" />
              ) : (
                <div className={`msg-icon-avatar ${conversation.type === 'group' ? 'group' : 'bot'}`} style={{width: '40px', height: '40px'}}>
                  {conversation.title.charAt(0)}
                </div>
              )}
            </div>
            <div className="chat-header-info">
              <h3>{conversation.title}</h3>
              <span className="chat-status online"><div className="status-dot"></div> Đang hoạt động</span>
            </div>
          </div>
        </div>
        <div className="chat-header-right">
          <button className={`chat-icon-btn ${showSearch ? 'active' : ''}`} onClick={() => setShowSearch(!showSearch)} title="Tìm kiếm"><Search size={18} /></button>
          <button className="chat-icon-btn" onClick={() => handleStartCall('audio')} title="Gọi thoại"><Phone size={18} /></button>
          <button className="chat-icon-btn" onClick={() => handleStartCall('video')} title="Gọi video"><Video size={18} /></button>
          <button 
            className={`chat-icon-btn ${showDetails ? 'active' : ''}`} 
            onClick={toggleShowDetails}
            title={showDetails ? 'Ẩn thông tin' : 'Hiện thông tin'}
          >
            <Info size={18} />
          </button>
        </div>
      </div>

      {/* Search Bar */}
      {showSearch && (
        <div className="chat-search-bar" style={{ padding: '10px 20px', background: '#F8FAFC', borderBottom: '1px solid #E2E8F0', display: 'flex', gap: '10px', alignItems: 'center' }}>
          <div style={{ flex: 1, background: '#fff', border: '1px solid #CBD5E1', borderRadius: '20px', padding: '6px 16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Search size={14} color="#64748B" />
            <input 
              type="text" 
              placeholder="Tìm kiếm trong cuộc trò chuyện..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ border: 'none', outline: 'none', background: 'transparent', flex: 1, fontSize: '13px' }}
              autoFocus
            />
            {searchQuery && <button onClick={() => setSearchQuery('')} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex' }}><X size={14} color="#64748B" /></button>}
          </div>
          <button onClick={() => setShowSearch(false)} style={{ background: 'none', border: 'none', color: '#64748B', fontSize: '13px', cursor: 'pointer', fontWeight: '500' }}>Đóng</button>
        </div>
      )}

      {/* Project Banner Context (if exists) */}
      {conversation.context && conversation.context.type === 'design' && (
        <div className="chat-project-banner">
          <img src={conversation.context.entityImage} alt="Project" className="cpb-img" />
          <div className="cpb-info">
            <h4>{conversation.context.entityTitle}</h4>
            <span>Mã dự án: {conversation.context.entityCode}</span>
          </div>
          <div className="cpb-progress-wrapper">
            <div className="cpb-progress-text">
              <span>Tiến độ dự án</span>
              <span>{conversation.context.progress}%</span>
            </div>
            <div className="cpb-progress-bar">
              <div className="cpb-progress-fill" style={{ width: `${conversation.context.progress}%` }}></div>
            </div>
          </div>
          <button className="cpb-btn">Xem dự án</button>
        </div>
      )}

      {/* Chat History */}
      <div className="chat-history-scroll" ref={chatHistoryRef} onScroll={handleHistoryScroll}>
        {groupedMessages.map(msg => {
          if (msg.type === 'divider') {
            return (
              <div key={msg.id} className="chat-divider">
                <span>{msg.label}</span>
              </div>
            );
          }
          
          if (msg.type === 'system') {
            return (
              <div key={msg.id} className="chat-divider">
                <span style={{background: 'transparent', color: '#94A3B8', fontStyle: 'italic'}}>{msg.content}</span>
              </div>
            );
          }

          const isMine = msg.senderId === currentUserId;
          const time = new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

          return (
            <div key={msg.id} className={`chat-message ${isMine ? 'sent' : 'received'}`}>
              {!isMine && conversation.avatar && (
                <img src={conversation.avatar} alt="Avatar" className="chat-msg-avatar" />
              )}
              {!isMine && !conversation.avatar && (
                <div className="chat-msg-avatar msg-icon-avatar group">{conversation.title.charAt(0)}</div>
              )}
              <div className="chat-msg-content">
                
                {msg.type === 'text' && (
                  <div className="chat-bubble">
                    <p style={{ whiteSpace: 'pre-wrap' }}>{msg.content}</p>
                  </div>
                )}

                {msg.type === 'file' && msg.attachments && msg.attachments[0] && (
                  <div className="chat-attachment-card" style={{marginTop: '4px'}}>
                    <div className={`cac-icon ${msg.attachments[0].name.endsWith('.pdf') ? 'pdf' : 'doc'}`}>
                      <FileText size={20} />
                      <span className="cac-badge">{msg.attachments[0].name.split('.').pop().toUpperCase()}</span>
                    </div>
                    <div className="cac-info">
                      <span className="cac-name">{msg.attachments[0].name}</span>
                      <span className="cac-size">{(msg.attachments[0].size / 1024 / 1024).toFixed(2)} MB</span>
                    </div>
                    <a href={msg.attachments[0].url} download={msg.attachments[0].name} className="cac-download"><Download size={16} /></a>
                  </div>
                )}

                {msg.type === 'image' && msg.attachments && msg.attachments[0] && (
                  <div className="chat-image-attachment">
                    <img src={msg.attachments[0].url} alt={msg.attachments[0].name} style={{maxWidth: '250px', borderRadius: '8px'}} />
                  </div>
                )}

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: isMine ? 'flex-end' : 'flex-start', gap: '4px', marginTop: '4px' }}>
                  <span className="chat-msg-time">{time}</span>
                  {isMine && getStatusIcon(msg.status)}
                </div>
                
                {/* Reactions */}
                {msg.reactions && Object.keys(msg.reactions).length > 0 && (
                  <div style={{ display: 'flex', gap: '2px', marginTop: '2px', justifyContent: isMine ? 'flex-end' : 'flex-start' }}>
                    {Object.entries(msg.reactions).map(([uid, r]) => (
                      <span key={uid} style={{ background: '#fff', borderRadius: '12px', padding: '2px 4px', fontSize: '12px', border: '1px solid #E2E8F0', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>{r}</span>
                    ))}
                  </div>
                )}
              </div>
              
              {/* Actions */}
              <div className="chat-msg-actions" style={{ display: 'flex', flexDirection: isMine ? 'row-reverse' : 'row', padding: '0 8px', opacity: 0.6 }}>
                 <button onClick={() => deleteMessage(msg.id)} title="Xóa" style={{background: 'none', border: 'none', color: '#94A3B8', cursor: 'pointer'}}><MoreHorizontal size={14} /></button>
                 <button onClick={() => reactToMessage(msg.id, '❤️')} title="Thích" style={{background: 'none', border: 'none', color: '#94A3B8', cursor: 'pointer'}}><Smile size={14} /></button>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Floating Scroll to Bottom Button */}
      {showScrollBottomBtn && (
        <button 
          className="chat-scroll-bottom-btn" 
          onClick={() => scrollToBottom(true)}
          title="Cuộn xuống tin nhắn mới nhất"
        >
          <ChevronDown size={16} />
          <span>Tin nhắn mới</span>
        </button>
      )}

      {/* Chat Input */}
      <div className="chat-input-container">
        <div className="chat-input-wrapper" style={{ alignItems: 'flex-end' }}>
          <textarea 
            placeholder="Nhập tin nhắn..." 
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
            style={{ 
              flex: 1, border: 'none', background: 'transparent', outline: 'none', 
              resize: 'none', minHeight: '40px', maxHeight: '120px', padding: '10px 0', 
              fontFamily: 'inherit', fontSize: '14px' 
            }}
            rows={1}
          />
          <div className="chat-input-tools" style={{ paddingBottom: '8px' }}>
            <button className="cit-btn" onClick={() => fileInputRef.current?.click()}><Paperclip size={18} /></button>
            <button className="cit-btn" onClick={() => imageInputRef.current?.click()}><ImageIcon size={18} /></button>
            <button className="cit-btn" onClick={() => fileInputRef.current?.click()}><File size={18} /></button>
            <button className="cit-btn" onClick={(e) => { e.preventDefault(); setInputText(prev => prev + '😊'); }}><Smile size={18} /></button>
            <button className="cit-send-btn" onClick={handleSend} disabled={!inputText.trim()} style={{ opacity: inputText.trim() ? 1 : 0.5 }}><Send size={16} /></button>
          </div>
        </div>
      </div>

      {/* Call Modal */}
      {callState && (
        <div className="chat-call-modal" style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: callType === 'video' ? '#0F172A' : 'rgba(255,255,255,0.95)', backdropFilter: 'blur(20px)', zIndex: 100, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transition: 'all 0.3s ease' }}>
          
          {callType === 'video' && (
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, overflow: 'hidden', opacity: isVideoMuted ? 0.2 : 0.6 }}>
              <img src={targetAvatar} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(10px)' }} />
            </div>
          )}

          <div style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
            
            <div style={{ position: 'relative' }}>
              <img src={targetAvatar} style={{ width: '120px', height: '120px', borderRadius: '50%', border: callType === 'video' ? '4px solid rgba(255,255,255,0.2)' : '4px solid #fff', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', objectFit: 'cover' }} />
              {callState === 'calling' && (
                <div style={{ position: 'absolute', top: '-10px', left: '-10px', right: '-10px', bottom: '-10px', border: '2px solid #3B82F6', borderRadius: '50%', animation: 'ping 2s cubic-bezier(0, 0, 0.2, 1) infinite' }}></div>
              )}
            </div>

            <div style={{ textAlign: 'center' }}>
              <h2 style={{ fontSize: '24px', fontWeight: '600', color: callType === 'video' ? '#fff' : '#0F172A', margin: '0 0 8px' }}>{conversation.title}</h2>
              <p style={{ fontSize: '15px', color: callType === 'video' ? 'rgba(255,255,255,0.7)' : '#64748B', margin: 0 }}>
                {callState === 'calling' ? 'Đang gọi...' : formatTime(callDuration)}
              </p>
            </div>

            <div style={{ display: 'flex', gap: '24px', marginTop: '40px' }}>
              <button 
                onClick={() => setIsAudioMuted(!isAudioMuted)} 
                style={{ width: '56px', height: '56px', borderRadius: '50%', border: 'none', background: isAudioMuted ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.2)', color: isAudioMuted ? '#0F172A' : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', backdropFilter: 'blur(10px)', transition: 'all 0.2s', boxShadow: isAudioMuted ? 'none' : 'inset 0 0 0 1px rgba(255,255,255,0.3)' }}
              >
                {isAudioMuted ? <MicOff size={24} /> : <Mic size={24} />}
              </button>
              
              <button 
                onClick={() => handleEndCall()} 
                style={{ width: '64px', height: '64px', borderRadius: '50%', border: 'none', background: '#EF4444', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 8px 20px rgba(239, 68, 68, 0.3)', transition: 'all 0.2s' }}
              >
                <PhoneOff size={28} />
              </button>
              
              <button 
                onClick={() => setIsVideoMuted(!isVideoMuted)} 
                style={{ width: '56px', height: '56px', borderRadius: '50%', border: 'none', background: isVideoMuted ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.2)', color: isVideoMuted ? '#0F172A' : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', backdropFilter: 'blur(10px)', transition: 'all 0.2s', boxShadow: isVideoMuted ? 'none' : 'inset 0 0 0 1px rgba(255,255,255,0.3)' }}
              >
                {isVideoMuted ? <VideoOff size={24} /> : <VideoOn size={24} />}
              </button>
            </div>
            
          </div>
          
          <style>{`
            @keyframes ping {
              75%, 100% {
                transform: scale(1.5);
                opacity: 0;
              }
            }
          `}</style>
        </div>
      )}
    </div>
  );
};

// SVG Icon Helper
const MessageSquareIcon = ({ size, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
  </svg>
);

export default ChatArea;
