import React, { useState, useMemo } from 'react';
import { CheckSquare, Edit, Search, SlidersHorizontal, Users, Bot } from 'lucide-react';
import { useMessagesContext } from '../../../context/MessagesContext';
import './MessagesList.css';

const MessagesList = () => {
  const { conversations, currentUserId, activeConversationId, setActiveConversationId, markAsRead } = useMessagesContext();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredConversations = useMemo(() => {
    let list = [...conversations];
    
    // Sort by lastMessageAt descending
    list.sort((a, b) => new Date(b.lastMessageAt).getTime() - new Date(a.lastMessageAt).getTime());

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(c => c.title.toLowerCase().includes(q) || c.lastMessage?.toLowerCase().includes(q));
    }
    return list;
  }, [conversations, searchQuery]);

  const pinnedConversations = filteredConversations.filter(c => c.pinned?.[currentUserId]);
  const otherConversations = filteredConversations.filter(c => !c.pinned?.[currentUserId]);

  const handleSelect = (convId) => {
    setActiveConversationId(convId);
    markAsRead(convId);
  };

  const renderItem = (msg) => {
    const unread = msg.unreadCount?.[currentUserId] || 0;
    const isActive = msg.id === activeConversationId;
    
    let timeString = '';
    if (msg.lastMessageAt) {
      const date = new Date(msg.lastMessageAt);
      const today = new Date();
      if (date.toDateString() === today.toDateString()) {
        timeString = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      } else {
        timeString = date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' });
      }
    }

    return (
      <div 
        key={msg.id} 
        className={`msg-item ${isActive ? 'active' : ''}`}
        onClick={() => handleSelect(msg.id)}
      >
        <div className="msg-avatar-wrapper">
          {msg.avatar ? (
            <img src={msg.avatar} alt={msg.title} className="msg-avatar" />
          ) : (
            <div className={`msg-icon-avatar ${msg.type === 'bot' ? 'bot' : 'group'}`}>
              {msg.type === 'bot' ? <Bot size={18} /> : <Users size={18} />}
            </div>
          )}
          {msg.type !== 'bot' && <div className="msg-online-indicator"></div>}
        </div>
        <div className="msg-item-content">
          <div className="msg-item-top">
            <span className="msg-item-name" style={{ fontWeight: unread ? '600' : '500' }}>{msg.title}</span>
            <span className="msg-item-time" style={{ color: unread ? '#3B82F6' : '#94A3B8', fontWeight: unread ? '600' : '400' }}>{timeString}</span>
          </div>
          <div className="msg-item-bottom">
            <p className={`msg-item-snippet ${unread ? 'unread-text' : ''}`}>{msg.lastMessage}</p>
            {unread > 0 && <span className="msg-unread-badge">{unread}</span>}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="msg-list-container">
      {/* Header */}
      <div className="msg-list-header">
        <h2>Tin nhắn</h2>
        <div className="msg-list-actions">
          <button className="msg-icon-btn"><CheckSquare size={18} /></button>
          <button className="msg-icon-btn"><Edit size={18} /></button>
        </div>
      </div>

      {/* Search */}
      <div className="msg-search-box">
        <div className="msg-search-input-wrapper">
          <Search size={16} className="msg-search-icon" />
          <input 
            type="text" 
            placeholder="Tìm kiếm tin nhắn..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <button className="msg-filter-btn"><SlidersHorizontal size={18} /></button>
      </div>

      <div className="msg-list-scroll">
        {/* Pinned Messages */}
        {pinnedConversations.length > 0 && (
          <div className="msg-section">
            <h3 className="msg-section-title">Đã ghim</h3>
            <div className="msg-items">
              {pinnedConversations.map(renderItem)}
            </div>
          </div>
        )}

        {/* All Messages */}
        <div className="msg-section">
          <h3 className="msg-section-title">Tất cả tin nhắn</h3>
          <div className="msg-items">
            {otherConversations.length > 0 ? (
              otherConversations.map(renderItem)
            ) : (
              <div style={{ textAlign: 'center', padding: '20px', color: '#64748B', fontSize: '13px' }}>
                Không tìm thấy cuộc trò chuyện nào.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer Button */}
      <div className="msg-list-footer">
        <button className="msg-view-all-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); document.querySelector('.msg-list-scroll')?.scrollTo({top: 0, behavior: 'smooth'}); }}>Xem tất cả tin nhắn</button>
      </div>
    </div>
  );
};

export default MessagesList;
