import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useAppContext } from './AppContext';

const MessagesContext = createContext();

export const useMessagesContext = () => useContext(MessagesContext);

export const MessagesProvider = ({ children }) => {
  const { user } = useAppContext();
  const currentUserId = user?.id || 'user_1';

  const [conversations, setConversations] = useState(() => {
    const saved = localStorage.getItem('hm_conversations');
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 'conv_1',
        type: 'direct',
        participants: ['user_1', 'arch_nam'],
        participantDetails: {
          arch_nam: { name: 'KTS. Nguyễn Hoàng Nam', avatar: '/images/avatar/architect-nam.png', role: 'architect', verified: true, rating: 4.9, reviews: 156, experience: '8 năm kinh nghiệm', projectsCompleted: 189 }
        },
        title: 'KTS. Nguyễn Hoàng Nam',
        avatar: '/images/avatar/architect-nam.png',
        lastMessage: 'Dạ vâng, em sẽ gửi phương án 2...',
        lastMessageAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
        unreadCount: { user_1: 2, arch_nam: 0 },
        pinned: { user_1: true },
        muted: {},
        archived: {},
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        context: {
          type: 'design',
          entityId: '1',
          entityTitle: 'Nhà phố 3 tầng hiện đại',
          entityCode: 'HM240831015',
          entityImage: '/images/thiet-ke/design-1.jpg',
          progress: 60,
          deadline: '15/09/2024'
        }
      },
      {
        id: 'conv_2',
        type: 'direct',
        participants: ['user_1', 'arch_duc'],
        participantDetails: {
          arch_duc: { name: 'KTS. Trần Minh Đức', avatar: '/images/avatar/architect_duc.png', role: 'architect' }
        },
        title: 'KTS. Trần Minh Đức',
        avatar: '/images/avatar/architect_duc.png',
        lastMessage: 'Anh xem giúp em phần phối cảnh...',
        lastMessageAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
        unreadCount: { user_1: 0, arch_duc: 0 },
        pinned: {},
        muted: {},
        archived: {},
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'conv_3',
        type: 'group',
        participants: ['user_1', 'arch_nam', 'arch_duc'],
        participantDetails: {
          arch_nam: { name: 'KTS. Nguyễn Hoàng Nam' },
          arch_duc: { name: 'KTS. Trần Minh Đức' }
        },
        title: 'Nhóm: Nhà phố 3 tầng',
        avatar: null,
        lastMessage: 'Bạn: @KTS Nam bản vẽ mới nhất ạ',
        lastMessageAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
        unreadCount: { user_1: 5 },
        pinned: {},
        muted: {},
        archived: {},
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'conv_4',
        type: 'direct',
        participants: ['user_1', 'bot'],
        participantDetails: {
          bot: { name: 'Hỗ trợ HomeMatch', role: 'bot' }
        },
        title: 'Hỗ trợ HomeMatch',
        avatar: null,
        lastMessage: 'Cảm ơn bạn đã liên hệ với chúng tôi.',
        lastMessageAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
        unreadCount: { user_1: 1 },
        pinned: {},
        muted: {},
        archived: {},
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
    ];
  });

  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem('hm_messages');
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 'msg_1',
        conversationId: 'conv_1',
        senderId: 'arch_nam',
        type: 'text',
        content: 'Chào anh An, em gửi anh bản vẽ mặt bằng tầng 2 phương án 1 để anh tham khảo ạ.',
        status: 'seen',
        createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString()
      },
      {
        id: 'msg_2',
        conversationId: 'conv_1',
        senderId: 'arch_nam',
        type: 'file',
        content: 'MB_Tang_2_PA1.pdf',
        attachments: [{ id: 'att_1', type: 'pdf', name: 'MB_Tang_2_PA1.pdf', size: 2450000, url: '#' }],
        status: 'seen',
        createdAt: new Date(Date.now() - 1000 * 60 * 29).toISOString()
      },
      {
        id: 'msg_3',
        conversationId: 'conv_1',
        senderId: 'user_1',
        type: 'text',
        content: 'Cảm ơn Nam. Anh xem rồi, khá ổn.\nEm gửi thêm phương án 2 để anh so sánh nhé.',
        status: 'seen',
        createdAt: new Date(Date.now() - 1000 * 60 * 28).toISOString()
      },
      {
        id: 'msg_4',
        conversationId: 'conv_1',
        senderId: 'arch_nam',
        type: 'text',
        content: 'Dạ vâng, em gửi anh phương án 2 ngay đây ạ.',
        status: 'seen',
        createdAt: new Date(Date.now() - 1000 * 60 * 25).toISOString()
      },
      {
        id: 'msg_5',
        conversationId: 'conv_1',
        senderId: 'arch_nam',
        type: 'file',
        content: 'MB_Tang_2_PA2.pdf',
        attachments: [{ id: 'att_2', type: 'pdf', name: 'MB_Tang_2_PA2.pdf', size: 2620000, url: '#' }],
        status: 'seen',
        createdAt: new Date(Date.now() - 1000 * 60 * 24).toISOString()
      },
      {
        id: 'msg_6',
        conversationId: 'conv_1',
        senderId: 'arch_nam',
        type: 'image',
        content: '',
        attachments: [{ id: 'att_3', type: 'image', url: '/images/thiet-ke/floorplan/modern-024-1.jpg', name: 'modern-024-1.jpg' }],
        status: 'delivered',
        createdAt: new Date(Date.now() - 1000 * 60 * 23).toISOString()
      },
      {
        id: 'msg_7',
        conversationId: 'conv_1',
        senderId: 'user_1',
        type: 'text',
        content: 'Tuyệt vời! Anh thích phương án 2 hơn 👍\nem triển khai chi tiết giúp anh nhé.',
        status: 'sent',
        createdAt: new Date(Date.now() - 1000 * 60 * 5).toISOString()
      }
    ];
  });

  const [activeConversationId, setActiveConversationId] = useState(null);
  const [typingStatus, setTypingStatus] = useState({}); // { convId: { userId: boolean } }
  const [showDetails, setShowDetails] = useState(true);
  const toggleShowDetails = () => setShowDetails(prev => !prev);

  // Sync state across tabs
  useEffect(() => {
    localStorage.setItem('hm_conversations', JSON.stringify(conversations));
    localStorage.setItem('hm_messages', JSON.stringify(messages));
    
    // Dispatch a custom event for same-tab updates to decouple deeply nested components
    window.dispatchEvent(new Event('hm_chat_updated'));
  }, [conversations, messages]);

  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === 'hm_conversations') {
        setConversations(JSON.parse(e.newValue || '[]'));
      }
      if (e.key === 'hm_messages') {
        setMessages(JSON.parse(e.newValue || '[]'));
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const getUnreadCount = () => {
    return conversations.reduce((total, conv) => {
      return total + (conv.unreadCount?.[currentUserId] || 0);
    }, 0);
  };

  const markAsRead = (conversationId) => {
    setConversations(prev => prev.map(conv => {
      if (conv.id === conversationId && conv.unreadCount?.[currentUserId] > 0) {
        return {
          ...conv,
          unreadCount: { ...conv.unreadCount, [currentUserId]: 0 }
        };
      }
      return conv;
    }));

    setMessages(prev => prev.map(msg => {
      if (msg.conversationId === conversationId && msg.senderId !== currentUserId && msg.status !== 'seen') {
        return { ...msg, status: 'seen' };
      }
      return msg;
    }));
  };

  const sendMessage = async (conversationId, payload) => {
    const newMsg = {
      id: `msg_${Date.now()}_${Math.random().toString(36).substring(2,9)}`,
      conversationId,
      senderId: currentUserId,
      status: 'sending',
      createdAt: new Date().toISOString(),
      ...payload
    };

    // Optimistic update
    setMessages(prev => [...prev, newMsg]);

    // Update conversation lastMessage
    setConversations(prev => prev.map(conv => {
      if (conv.id === conversationId) {
        let snippet = payload.content;
        if (payload.type === 'image') snippet = '[Hình ảnh]';
        if (payload.type === 'file') snippet = '[Tệp tin]';
        return {
          ...conv,
          lastMessage: snippet,
          lastMessageAt: newMsg.createdAt,
          updatedAt: newMsg.createdAt
        };
      }
      return conv;
    }));

    // Simulate network delay and confirmation
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setMessages(prev => prev.map(m => m.id === newMsg.id ? { ...m, status: 'sent' } : m));
      
      // Simulate delivered after 1s
      setTimeout(() => {
        setMessages(prev => prev.map(m => m.id === newMsg.id ? { ...m, status: 'delivered' } : m));
      }, 1000);

    } catch (e) {
      setMessages(prev => prev.map(m => m.id === newMsg.id ? { ...m, status: 'failed' } : m));
    }
  };

  const togglePin = (conversationId) => {
    setConversations(prev => prev.map(conv => {
      if (conv.id === conversationId) {
        const isPinned = conv.pinned?.[currentUserId];
        return {
          ...conv,
          pinned: { ...conv.pinned, [currentUserId]: !isPinned }
        };
      }
      return conv;
    }));
  };
  
  const toggleMute = (conversationId) => {
    setConversations(prev => prev.map(conv => {
      if (conv.id === conversationId) {
        const isMuted = conv.muted?.[currentUserId];
        return {
          ...conv,
          muted: { ...conv.muted, [currentUserId]: !isMuted }
        };
      }
      return conv;
    }));
  };

  const deleteMessage = (messageId, forEveryone = false) => {
    if (forEveryone) {
      setMessages(prev => prev.map(m => m.id === messageId ? { ...m, deletedAt: new Date().toISOString(), content: 'Tin nhắn đã bị thu hồi', type: 'system' } : m));
    } else {
      setMessages(prev => prev.filter(m => m.id !== messageId));
    }
  };
  
  const reactToMessage = (messageId, reaction) => {
    setMessages(prev => prev.map(m => {
      if (m.id === messageId) {
        const reactions = m.reactions || {};
        if (reactions[currentUserId] === reaction) {
          delete reactions[currentUserId]; // toggle off
        } else {
          reactions[currentUserId] = reaction;
        }
        return { ...m, reactions };
      }
      return m;
    }));
  };

  const getActiveConversation = () => conversations.find(c => c.id === activeConversationId);
  const getActiveMessages = () => messages.filter(m => m.conversationId === activeConversationId);

  const value = {
    currentUserId,
    conversations,
    messages,
    activeConversationId,
    setActiveConversationId,
    sendMessage,
    markAsRead,
    togglePin,
    toggleMute,
    deleteMessage,
    reactToMessage,
    getUnreadCount,
    getActiveConversation,
    getActiveMessages,
    typingStatus,
    setTypingStatus,
    showDetails,
    setShowDetails,
    toggleShowDetails
  };

  return <MessagesContext.Provider value={value}>{children}</MessagesContext.Provider>;
};
