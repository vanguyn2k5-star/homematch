import React, { createContext, useContext, useState, useCallback, useRef } from 'react';
import { streamAdvisorChat, resetAdvisorSession } from '../../../services/advisorService';
import { checkOllamaStatus } from '../../../services/ollamaService';

const AIAdvisorContext = createContext();

export const AIAdvisorProvider = ({ children, initialContext }) => {
  // ─── Hội thoại ───────────────────────────────────────────────────────
  const [messages, setMessages] = useState([{
    id: 1, sender: 'ai', isAIPowered: true,
    text: `Xin chào! 👋 Mình là **HomeMatch AI Home Advisor** — trợ lý lập phương án nhà ở thông minh.\n\nMình có thể giúp bạn:\n🏠 **Tạo phương án nhà** phù hợp gia đình bạn\n💰 **Dự toán chi phí** xây dựng sơ bộ\n🔍 **Tìm BĐS và thiết kế** tương ứng\n📊 **So sánh** nhiều phương án\n\nHãy bắt đầu bằng cách mô tả nhu cầu nhà ở, ví dụ:\n_"Tôi muốn xây nhà 3 tầng cho gia đình 4 người, ngân sách khoảng 2 tỷ"_`,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }]);

  // ─── Hồ sơ nhu cầu (Home Profile) ────────────────────────────────────
  const [profile, setProfile] = useState({
    intent: 'BUILD_HOUSE',
    location: '',
    budget: 0,
    bedrooms: 0,
    bathrooms: 0,
    style: '',
    area: 0,
    landArea: 0,
    buildArea: 0,
    floors: 0,
    familySize: '',
    priorities: [],
    parking: false,
    garden: false,
    homeOffice: false,
    elderlyFriendly: false,
  });

  // ─── Phương án nhà ở (Proposals) ─────────────────────────────────────
  const [proposals, setProposals] = useState([]);
  const [activeProposal, setActiveProposal] = useState(null);

  // ─── UI State ────────────────────────────────────────────────────────
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [thinkingText, setThinkingText] = useState('');
  const [recommendations, setRecommendations] = useState(null);
  const [aiStatus, setAiStatus] = useState({ available: true, checked: false });

  const abortControllerRef = useRef(null);
  const chatHistoryRef = useRef([]);

  // ─── Dọn dẹp unmount khi chuyển trang ────────────────────────────────
  React.useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  // ─── Kiểm tra AI ────────────────────────────────────────────────────
  React.useEffect(() => {
    let isMounted = true;
    checkOllamaStatus().then(status => {
      if (isMounted) setAiStatus({ ...status, checked: true });
    }).catch(() => {
      if (isMounted) setAiStatus({ available: false, checked: true });
    });
    return () => { isMounted = false; };
  }, []);

  const handledInitialContextRef = useRef(false);
  // ─── Deep link: khi đến từ trang khác ────────────────────────────────
  React.useEffect(() => {
    if (initialContext && !handledInitialContextRef.current) {
      handledInitialContextRef.current = true;
      if (initialContext.propertyId) {
        handleSendMessage('Tôi muốn hỏi về căn nhà có mã: ' + initialContext.propertyId);
      } else if (initialContext.landId) {
        handleSendMessage('Tôi muốn hỏi về lô đất có mã: ' + initialContext.landId);
      } else if (initialContext.designId) {
        handleSendMessage('Tôi muốn hỏi về mẫu thiết kế có mã: ' + initialContext.designId);
      }
    }
  }, [initialContext]);

  // ─── Gửi tin nhắn ───────────────────────────────────────────────────
  const handleSendMessage = useCallback(async (text) => {
    if (!text?.trim() || isStreaming) return;

    const userMsg = {
      id: Date.now(), sender: 'user', text: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const aiMsgId = Date.now() + 1;
    setMessages(prev => [...prev, userMsg, {
      id: aiMsgId, sender: 'ai', text: '', isStreaming: true, isAIPowered: true,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }]);

    setIsAnalyzing(true);
    setIsStreaming(true);
    setThinkingText('');
    chatHistoryRef.current.push({ role: 'user', content: text.trim() });

    abortControllerRef.current = new AbortController();

    try {
      await streamAdvisorChat({
        message: text.trim(),
        profile,
        signal: abortControllerRef.current.signal,

        onThinking: (t) => setThinkingText(t),

        onToken: (token, accumulated) => {
          setMessages(prev => prev.map(msg =>
            msg.id === aiMsgId ? { ...msg, text: accumulated } : msg
          ));
        },

        onToolData: (tool, data) => {
          const recs = { properties: [], lands: [], designs: [], architects: [] };
          if (tool === 'search_properties') recs.properties = data;
          else if (tool === 'search_lands') recs.lands = data;
          else if (tool === 'search_designs') recs.designs = data;
          else if (tool === 'search_architects') recs.architects = data;

          const total = Object.values(recs).reduce((s, a) => s + a.length, 0);
          if (total > 0) setRecommendations(recs);
        },

        onProposal: (proposalData) => {
          setActiveProposal(proposalData);
          setProposals(prev => {
            const exists = prev.find(p => p.title === proposalData.title);
            if (exists) return prev.map(p => p.title === proposalData.title ? proposalData : p);
            return [...prev, proposalData];
          });

          // Cập nhật profile từ proposal
          setProfile(prev => ({
            ...prev,
            ...(proposalData.landArea && { landArea: proposalData.landArea }),
            ...(proposalData.buildArea && { buildArea: proposalData.buildArea }),
            ...(proposalData.floors && { floors: proposalData.floors }),
            ...(proposalData.bedrooms && { bedrooms: proposalData.bedrooms }),
            ...(proposalData.bathrooms && { bathrooms: proposalData.bathrooms }),
            ...(proposalData.style && { style: proposalData.style }),
            ...(proposalData.location && { location: proposalData.location }),
            ...(proposalData.userBudget && { budget: proposalData.userBudget }),
            ...(proposalData.familySize && { familySize: String(proposalData.familySize) }),
          }));
        },

        onProposalSaved: (proposalId) => {
          setActiveProposal(prev => prev ? { ...prev, proposalId } : prev);
        },

        onComplete: (finalText, proposalData) => {
          setMessages(prev => prev.map(msg =>
            msg.id === aiMsgId ? {
              ...msg,
              text: finalText || msg.text,
              isStreaming: false,
              proposal: proposalData || undefined,
            } : msg
          ));
          chatHistoryRef.current.push({ role: 'assistant', content: finalText });
          setIsStreaming(false);
          setIsAnalyzing(false);
          setThinkingText('');
        },

        onError: (err) => {
          console.error('[Advisor Error]:', err);
          setMessages(prev => prev.map(msg =>
            msg.id === aiMsgId ? {
              ...msg,
              text: 'Xin lỗi, đã xảy ra gián đoạn. Vui lòng thử lại.',
              isStreaming: false, isError: true
            } : msg
          ));
          setIsStreaming(false);
          setIsAnalyzing(false);
          setThinkingText('');
        }
      });
    } catch {
      setIsStreaming(false);
      setIsAnalyzing(false);
    }
  }, [profile, isStreaming]);

  // ─── Dừng stream ────────────────────────────────────────────────────
  const stopStreaming = useCallback(() => {
    if (abortControllerRef.current) abortControllerRef.current.abort();
    setIsStreaming(false);
    setIsAnalyzing(false);
    setMessages(prev => prev.map(msg => msg.isStreaming ? { ...msg, isStreaming: false } : msg));
  }, []);

  // ─── Reset chat ─────────────────────────────────────────────────────
  const resetChat = useCallback(() => {
    if (abortControllerRef.current) abortControllerRef.current.abort();
    resetAdvisorSession();
    chatHistoryRef.current = [];
    setMessages([{
      id: Date.now(), sender: 'ai', isAIPowered: true,
      text: 'Cuộc trò chuyện đã được làm mới! 🔄 Mình sẵn sàng giúp bạn lập phương án nhà ở mới.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }]);
    setRecommendations(null);
    setActiveProposal(null);
    setProposals([]);
    setIsStreaming(false);
    setThinkingText('');
  }, []);

  // ─── Thử lại ────────────────────────────────────────────────────────
  const retryLastMessage = useCallback(() => {
    const lastUser = [...messages].reverse().find(m => m.sender === 'user');
    if (lastUser) handleSendMessage(lastUser.text);
  }, [messages, handleSendMessage]);

  // ─── Cập nhật thông số phương án ────────────────────────────────────
  const updateProposalParam = useCallback((key, value) => {
    if (activeProposal) {
      const updated = { ...activeProposal, [key]: value };
      setActiveProposal(updated);
      setProposals(prev => prev.map(p => p.title === updated.title ? updated : p));
    }
  }, [activeProposal]);

  // ─── Yêu cầu AI tạo lại phương án ──────────────────────────────────
  const requestRefineProposal = useCallback((instruction) => {
    const msg = activeProposal 
      ? `Với phương án "${activeProposal.title}", hãy ${instruction}. Giữ nguyên các thông số không bị ảnh hưởng.`
      : instruction;
    handleSendMessage(msg);
  }, [activeProposal, handleSendMessage]);

  // ─── So sánh phương án ──────────────────────────────────────────────
  const compareProposals = useCallback((indexA, indexB) => {
    if (proposals[indexA] && proposals[indexB]) {
      const a = proposals[indexA];
      const b = proposals[indexB];
      handleSendMessage(`So sánh hai phương án: "${a.title}" và "${b.title}". Phân tích ưu nhược điểm từng phương án.`);
    }
  }, [proposals, handleSendMessage]);

  return (
    <AIAdvisorContext.Provider value={{
      // Chat
      messages, sendMessage: handleSendMessage, stopStreaming, resetChat, retryLastMessage,
      isAnalyzing, isStreaming, thinkingText, aiStatus,
      // Profile
      profile, setProfile,
      // Proposals
      proposals, activeProposal, setActiveProposal,
      updateProposalParam, requestRefineProposal, compareProposals,
      // Results
      recommendations,
    }}>
      {children}
    </AIAdvisorContext.Provider>
  );
};

export const useAIAdvisor = () => {
  const context = useContext(AIAdvisorContext);
  if (!context) throw new Error('useAIAdvisor must be used within AIAdvisorProvider');
  return context;
};
