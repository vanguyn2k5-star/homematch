import React, { useState, useEffect, useRef } from 'react';
import { Search, Send, User, MessageCircle } from 'lucide-react';
import { messageService } from '../../services/messageService';
import './AdminMessages.css';

const AdminMessages = () => {
  const [conversations, setConversations] = useState([]);
  const [activeConversation, setActiveConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const messagesEndRef = useRef(null);

  // User ID of the logged in Admin. We can mock it or get it from context.
  // The service uses backend token, so we just need to distinguish "sent by me" vs "received".
  // Since we don't have the current admin ID easily available here without decoding the token,
  // we will check if message.SenderId !== activeConversation.PartnerId to determine if it's sent by us.

  useEffect(() => {
    fetchConversations();
  }, []);

  useEffect(() => {
    if (activeConversation) {
      fetchMessages(activeConversation.PartnerId);
    }
  }, [activeConversation]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const fetchConversations = async () => {
    setLoading(true);
    try {
      const data = await messageService.getConversations();
      setConversations(data || []);
      if (data && data.length > 0 && !activeConversation) {
        setActiveConversation(data[0]);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchMessages = async (partnerId) => {
    try {
      const data = await messageService.getMessagesWithUser(partnerId);
      setMessages(data || []);
    } catch (error) {
      console.error(error);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !activeConversation) return;

    const content = newMessage;
    setNewMessage('');
    
    // Optimistic UI update
    const tempMessage = {
      MessageId: Date.now(),
      SenderId: -1, // representing me
      ReceiverId: activeConversation.PartnerId,
      Content: content,
      CreatedAt: new Date().toISOString()
    };
    setMessages(prev => [...prev, tempMessage]);

    try {
      await messageService.sendMessage(activeConversation.PartnerId, content);
      // Refresh to get actual DB record
      fetchMessages(activeConversation.PartnerId);
      fetchConversations(); // Update last message in sidebar
    } catch (error) {
      alert('Không thể gửi tin nhắn: ' + error.message);
    }
  };

  const formatTime = (dateString) => {
    const d = new Date(dateString);
    return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;
  };

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h1 className="admin-page-title">Quản lý Tin nhắn</h1>
        <p className="admin-page-desc">Tư vấn trực tiếp và hỗ trợ khách hàng, đối tác.</p>
      </div>

      <div className="admin-chat-container">
        {/* Sidebar */}
        <div className="admin-chat-sidebar">
          <div className="admin-chat-sidebar-header">
            <div className="admin-chat-search">
              <Search size={16} color="#94a3b8" />
              <input type="text" placeholder="Tìm kiếm liên hệ..." />
            </div>
          </div>
          <div className="admin-chat-list">
            {loading && conversations.length === 0 ? (
              <div className="p-4 text-center text-slate-400">Đang tải...</div>
            ) : conversations.length === 0 ? (
              <div className="p-4 text-center text-slate-400">Chưa có cuộc trò chuyện nào</div>
            ) : (
              conversations.map(conv => (
                <div 
                  key={conv.PartnerId} 
                  className={`admin-chat-contact ${activeConversation?.PartnerId === conv.PartnerId ? 'active' : ''}`}
                  onClick={() => setActiveConversation(conv)}
                >
                  <div className="chat-avatar">
                    {(conv.PartnerName || 'U').charAt(0).toUpperCase()}
                  </div>
                  <div className="chat-contact-info">
                    <div className="chat-contact-name">{conv.PartnerName || 'Khách hàng'}</div>
                    <div className="chat-contact-preview">{conv.LastMessage}</div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Main Chat Area */}
        {activeConversation ? (
          <div className="admin-chat-main">
            <div className="chat-main-header">
              <div className="chat-avatar" style={{ width: 40, height: 40, fontSize: 16 }}>
                {(activeConversation.PartnerName || 'U').charAt(0).toUpperCase()}
              </div>
              <h3>{activeConversation.PartnerName || 'Khách hàng'}</h3>
            </div>
            
            <div className="chat-main-body">
              {messages.map(msg => {
                const isSentByMe = msg.SenderId !== activeConversation.PartnerId;
                return (
                  <div key={msg.MessageId} className={`chat-message ${isSentByMe ? 'sent' : 'received'}`}>
                    {msg.Content}
                    <span className="chat-time" style={{ color: isSentByMe ? '#bae6fd' : '#94a3b8' }}>
                      {formatTime(msg.CreatedAt)}
                    </span>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            <form className="chat-main-footer" onSubmit={handleSendMessage}>
              <input 
                type="text" 
                className="chat-input" 
                placeholder="Nhập tin nhắn để trả lời..." 
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
              />
              <button 
                type="submit" 
                className="chat-send-btn" 
                disabled={!newMessage.trim()}
              >
                <Send size={20} />
              </button>
            </form>
          </div>
        ) : (
          <div className="chat-empty-state">
            <MessageCircle size={64} />
            <h2>Chào mừng đến với hệ thống tin nhắn</h2>
            <p>Chọn một cuộc hội thoại bên trái để bắt đầu hỗ trợ khách hàng.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminMessages;
