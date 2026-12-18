// AI Chat Widget component - HomeMatch AI Qwen3/Backend Integration
// Enhanced with: Voice Input, Smart Suggestions, File Upload, Reactions, Slash Commands
import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  X, Send, Minimize2, Maximize2, Brain, Sparkles, StopCircle, RefreshCw, 
  Copy, Check, RotateCcw, Home, Palette, Calculator, MapPin, BedDouble, 
  Square, Heart, Settings, ChevronRight, Map, TrendingUp, Maximize, AlertCircle,
  Mic, MicOff, Paperclip, Image as ImageIcon, ThumbsUp, ThumbsDown, 
  Zap, Search, MessageSquare, FileText, Star, Volume2, VolumeX, Hash
} from 'lucide-react';
import { streamChat, checkOllamaStatus, resetAiSession, PRIMARY_MODEL } from '../../services/ollamaService';
import './AIChatWidget.css';
import './AIDashboard.css';

// ─── SLASH COMMANDS ────────────────────────────────────
const SLASH_COMMANDS = [
  { cmd: '/tìm nhà', icon: '🏠', label: 'Tìm kiếm nhà', prompt: 'Tìm nhà phù hợp với nhu cầu của tôi' },
  { cmd: '/tìm đất', icon: '🌍', label: 'Tìm kiếm đất', prompt: 'Tìm đất nền phù hợp, pháp lý rõ ràng' },
  { cmd: '/thiết kế', icon: '🎨', label: 'Gợi ý thiết kế', prompt: 'Gợi ý mẫu thiết kế nhà phù hợp' },
  { cmd: '/dự toán', icon: '💰', label: 'Dự toán chi phí', prompt: 'Dự toán chi phí xây nhà' },
  { cmd: '/kiến trúc sư', icon: '👷', label: 'Tìm kiến trúc sư', prompt: 'Tìm kiến trúc sư uy tín phù hợp' },
  { cmd: '/so sánh', icon: '⚖️', label: 'So sánh BĐS', prompt: 'So sánh bất động sản cho tôi' },
  { cmd: '/phong thủy', icon: '🧭', label: 'Tư vấn phong thủy', prompt: 'Tư vấn phong thủy cho ngôi nhà' },
  { cmd: '/thị trường', icon: '📊', label: 'Phân tích thị trường', prompt: 'Phân tích xu hướng thị trường bất động sản hiện tại' },
];

// ─── CONTEXT-AWARE SUGGESTIONS ────────────────────────
const getContextSuggestions = (pathname) => {
  if (pathname === '/' || pathname === '') {
    return [
      { text: 'Tìm nhà 3PN dưới 5 tỷ', icon: '🏠' },
      { text: 'Mẫu thiết kế hiện đại 2024', icon: '🎨' },
      { text: 'Khu vực tiềm năng đầu tư', icon: '📈' },
      { text: 'Dự toán xây nhà 3 tầng', icon: '💰' },
    ];
  }
  if (pathname.startsWith('/mua-nha') || pathname.startsWith('/chi-tiet-nha')) {
    return [
      { text: 'So sánh nhà này với nhà khác', icon: '⚖️' },
      { text: 'Đánh giá vị trí khu vực này', icon: '📍' },
      { text: 'Hỗ trợ thương lượng giá', icon: '💬' },
      { text: 'Phong thủy nhà hướng nào tốt?', icon: '🧭' },
    ];
  }
  if (pathname.startsWith('/mua-dat')) {
    return [
      { text: 'Kiểm tra pháp lý đất này', icon: '📋' },
      { text: 'Tiềm năng tăng giá khu vực', icon: '📊' },
      { text: 'Chi phí san lấp & xây dựng', icon: '🏗️' },
      { text: 'Quy hoạch khu vực này', icon: '🗺️' },
    ];
  }
  if (pathname.startsWith('/thiet-ke')) {
    return [
      { text: 'Tùy chỉnh thiết kế này', icon: '✏️' },
      { text: 'Chi phí xây dựng thiết kế này', icon: '💰' },
      { text: 'Phong cách tương tự', icon: '🎨' },
      { text: 'Tìm KTS phù hợp', icon: '👷' },
    ];
  }
  if (pathname.startsWith('/du-doan') || pathname.startsWith('/du-toan')) {
    return [
      { text: 'Dự đoán giá năm sau', icon: '🔮' },
      { text: 'Khu vực nào đang tăng nhanh?', icon: '🚀' },
      { text: 'Nên mua hay thuê?', icon: '🤔' },
      { text: 'Phân tích rủi ro đầu tư', icon: '⚠️' },
    ];
  }
  if (pathname.startsWith('/kien-truc-su')) {
    return [
      { text: 'KTS chuyên biệt thự', icon: '🏘️' },
      { text: 'Đánh giá portfolio KTS này', icon: '📁' },
      { text: 'Yêu cầu báo giá thiết kế', icon: '💵' },
      { text: 'So sánh KTS cho dự án', icon: '⚖️' },
    ];
  }
  return [
    { text: 'Hỗ trợ tôi tìm nhà', icon: '🏠' },
    { text: 'Tư vấn thiết kế kiến trúc', icon: '🎨' },
    { text: 'Dự toán xây dựng', icon: '💰' },
    { text: 'Phân tích thị trường', icon: '📊' },
  ];
};

const AIChatWidget = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [thinkingText, setThinkingText] = useState('');
  const [aiStatus, setAiStatus] = useState({ available: true, model: PRIMARY_MODEL });
  const [unreadCount, setUnreadCount] = useState(0);
  const [copiedId, setCopiedId] = useState(null);
  const [lastErrorPrompt, setLastErrorPrompt] = useState(null);
  
  // New feature states
  const [isListening, setIsListening] = useState(false);
  const [voiceTranscript, setVoiceTranscript] = useState('');
  const [showSlashMenu, setShowSlashMenu] = useState(false);
  const [slashFilter, setSlashFilter] = useState('');
  const [reactions, setReactions] = useState({});
  const [attachedFile, setAttachedFile] = useState(null);
  const [attachedPreview, setAttachedPreview] = useState(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);

  const chatEndRef = useRef(null);
  const abortControllerRef = useRef(null);
  const chatHistoryRef = useRef([]);
  const recognitionRef = useRef(null);
  const fileInputRef = useRef(null);
  const inputRef = useRef(null);

  // Context-aware suggestions
  const contextSuggestions = useMemo(
    () => getContextSuggestions(location.pathname),
    [location.pathname]
  );

  // Kiểm tra trạng thái AI qua backend khi mount
  useEffect(() => {
    const check = async () => {
      const status = await checkOllamaStatus();
      setAiStatus(status);
    };
    check();
    const interval = setInterval(check, 30000);
    return () => clearInterval(interval);
  }, []);

  // Khởi tạo lời chào mở đầu khi mở chat box lần đầu
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([{
        id: 1,
        sender: 'ai',
        text: `Xin chào! 👋 Tôi là **HomeMatch AI**, trợ lý tư vấn nhà ở và bất động sản thông minh.\n\nTôi có thể giúp bạn:\n- 🏠 **Tìm kiếm nhà, căn hộ:** lọc theo ngân sách, vị trí, số phòng ngủ\n- 🌍 **Tìm kiếm đất nền:** tra cứu diện tích, pháp lý sổ đỏ/hồng\n- 🎨 **Mẫu thiết kế kiến trúc:** gợi ý phong cách, dự toán chi phí\n- 💰 **Dự toán xây nhà:** bóc tách phần thô và hoàn thiện\n- 📋 **Quản lý đơn hàng & dự án cá nhân**\n\n💡 **Mẹo:** Gõ \`/\` để xem danh sách lệnh nhanh, hoặc bấm 🎤 để nói!\n\nBạn đang quan tâm đến khu vực hoặc nhu cầu nào?`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }]);
    }
  }, [isOpen, messages.length]);

  // ─── VOICE INPUT (Web Speech API) ────────────────────
  const initVoiceRecognition = useCallback(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return null;

    const recognition = new SpeechRecognition();
    recognition.lang = 'vi-VN';
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsListening(true);
      setVoiceTranscript('');
    };

    recognition.onresult = (event) => {
      let interim = '';
      let final = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          final += transcript;
        } else {
          interim += transcript;
        }
      }
      if (final) {
        setInputValue(prev => prev + final);
        setVoiceTranscript('');
      } else {
        setVoiceTranscript(interim);
      }
    };

    recognition.onend = () => {
      setIsListening(false);
      setVoiceTranscript('');
    };

    recognition.onerror = (event) => {
      console.warn('[Voice] Recognition error:', event.error);
      setIsListening(false);
      setVoiceTranscript('');
    };

    return recognition;
  }, []);

  const toggleVoice = useCallback(() => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    if (!recognitionRef.current) {
      recognitionRef.current = initVoiceRecognition();
    }

    if (recognitionRef.current) {
      try {
        recognitionRef.current.start();
      } catch (err) {
        console.warn('[Voice] Could not start:', err);
      }
    }
  }, [isListening, initVoiceRecognition]);

  // ─── TEXT-TO-SPEECH ──────────────────────────────────
  const speakText = useCallback((text) => {
    if (!window.speechSynthesis) return;
    
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const cleanText = text
      .replace(/\*\*(.*?)\*\*/g, '$1')
      .replace(/\[.*?\]\(.*?\)/g, '')
      .replace(/[#*_`~]/g, '')
      .replace(/\[NAVIGATE:[^\]]+\]/g, '')
      .trim();
    
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'vi-VN';
    utterance.rate = 1;
    utterance.pitch = 1;
    
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  }, [isSpeaking]);

  // ─── FILE UPLOAD ─────────────────────────────────────
  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    if (file.size > 10 * 1024 * 1024) {
      alert('File quá lớn! Tối đa 10MB.');
      return;
    }

    setAttachedFile(file);

    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (evt) => setAttachedPreview(evt.target.result);
      reader.readAsDataURL(file);
    } else {
      setAttachedPreview(null);
    }
  };

  const removeAttachment = () => {
    setAttachedFile(null);
    setAttachedPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  // ─── REACTIONS ───────────────────────────────────────
  const handleReaction = (msgId, type) => {
    setReactions(prev => {
      const current = prev[msgId];
      if (current === type) {
        const next = { ...prev };
        delete next[msgId];
        return next;
      }
      return { ...prev, [msgId]: type };
    });
  };

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isStreaming, thinkingText]);

  // Copy nội dung tin nhắn
  const handleCopyMessage = (id, text) => {
    if (!text) return;
    const cleanText = text.replace(/\[NAVIGATE:[^\]]+\]/g, '').trim();
    navigator.clipboard.writeText(cleanText).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    });
  };

  // Reset cuộc trò chuyện mới
  const handleReset = () => {
    if (abortControllerRef.current) abortControllerRef.current.abort();
    resetAiSession();
    chatHistoryRef.current = [];
    setLastErrorPrompt(null);
    setReactions({});
    setShowSuggestions(true);
    setMessages([{
      id: Date.now(),
      sender: 'ai',
      text: 'Cuộc trò chuyện đã được làm mới! 🔄 Tôi đã sẵn sàng, bạn cần tôi hỗ trợ tìm nhà, đất hoặc tư vấn thiết kế gì nào?\n\n💡 Gõ `/` để xem lệnh nhanh!',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }]);
    setIsStreaming(false);
    setThinkingText('');
  };

  // ─── SLASH COMMAND HANDLING ──────────────────────────
  const handleInputChange = (e) => {
    const val = e.target.value;
    setInputValue(val);

    if (val.startsWith('/')) {
      setShowSlashMenu(true);
      setSlashFilter(val.substring(1).toLowerCase());
    } else {
      setShowSlashMenu(false);
      setSlashFilter('');
    }
  };

  const selectSlashCommand = (cmd) => {
    setInputValue('');
    setShowSlashMenu(false);
    setSlashFilter('');
    handleSend(cmd.prompt);
  };

  const filteredSlashCommands = useMemo(() => {
    if (!slashFilter) return SLASH_COMMANDS;
    return SLASH_COMMANDS.filter(c => 
      c.cmd.toLowerCase().includes(slashFilter) || 
      c.label.toLowerCase().includes(slashFilter)
    );
  }, [slashFilter]);

  // Xử lý gửi tin nhắn
  const handleSend = useCallback(async (customText = null) => {
    const textToSend = typeof customText === 'string' ? customText.trim() : inputValue.trim();
    if (!textToSend || isStreaming) return;

    if (!customText) {
      setInputValue('');
    }
    setLastErrorPrompt(null);
    setShowSlashMenu(false);
    setShowSuggestions(false);

    // Prepare user message with optional attachment info
    let fullMessage = textToSend;
    if (attachedFile) {
      fullMessage = `[Đính kèm: ${attachedFile.name}] ${textToSend}`;
    }

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      attachment: attachedFile ? {
        name: attachedFile.name,
        type: attachedFile.type,
        preview: attachedPreview,
      } : null,
    };

    const aiMsgId = Date.now() + 1;
    const aiMsg = {
      id: aiMsgId,
      sender: 'ai',
      text: '',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isStreaming: true,
    };

    setMessages(prev => [...prev, userMsg, aiMsg]);
    chatHistoryRef.current.push({ role: 'user', content: fullMessage });

    // Clear attachment after sending
    removeAttachment();

    setIsStreaming(true);
    setThinkingText('');
    abortControllerRef.current = new AbortController();

    let fullText = '';

    try {
      await streamChat({
        messages: chatHistoryRef.current.slice(-10),
        signal: abortControllerRef.current.signal,
        context: {
          route: window.location.pathname,
          search: window.location.search
        },
        onToken: (token, accumulated) => {
          fullText = accumulated;
          let displayText = accumulated;
          const navMatch = accumulated.match(/\[NAVIGATE:([^\]]+)\]/);
          if (navMatch) {
            displayText = accumulated.replace(/\[NAVIGATE:[^\]]+\]/g, '').trim();
          }
          setMessages(prev => prev.map(msg =>
            msg.id === aiMsgId ? { ...msg, text: displayText } : msg
          ));
        },
        onThinking: (thinking) => {
          setThinkingText(thinking);
        },
        onToolData: (tool, data) => {
          const recs = { properties: [], lands: [], designs: [], architects: [] };
          if (tool === 'search_properties') recs.properties = data;
          else if (tool === 'search_lands') recs.lands = data;
          else if (tool === 'search_designs') recs.designs = data;
          else if (tool === 'search_architects') recs.architects = data;

          setMessages(prev => prev.map(msg =>
            msg.id === aiMsgId ? { ...msg, recommendations: recs, variant: 'recommendations' } : msg
          ));
        },
        onComplete: (finalText) => {
          let textToSave = finalText || fullText;
          let textToDisplay = textToSave;
          let navRoute = null;

          const navMatch = textToSave.match(/\[NAVIGATE:([^\]]+)\]/);
          if (navMatch) {
            navRoute = navMatch[1].trim();
            textToDisplay = textToSave.replace(/\[NAVIGATE:[^\]]+\]/g, '').trim();
          }

          setMessages(prev => prev.map(msg =>
            msg.id === aiMsgId ? { ...msg, text: textToDisplay, isStreaming: false } : msg
          ));
          chatHistoryRef.current.push({ role: 'assistant', content: textToDisplay });
          setIsStreaming(false);
          setThinkingText('');

          if (navRoute) {
            setTimeout(() => {
              navigate(navRoute);
            }, 1200);
          }
        },
        onError: (err) => {
          console.error('[AI Chat Widget Error]:', err);
          setLastErrorPrompt(textToSend);
          setMessages(prev => prev.map(msg =>
            msg.id === aiMsgId ? { 
              ...msg, 
              text: 'Xin lỗi bạn, đã xảy ra gián đoạn kết nối tới trợ lý AI. Vui lòng bấm "Thử lại" bên dưới.', 
              isStreaming: false, 
              isError: true 
            } : msg
          ));
          setIsStreaming(false);
          setThinkingText('');
        }
      });
    } catch {
      setIsStreaming(false);
      setThinkingText('');
    }
  }, [inputValue, isStreaming, navigate, attachedFile, attachedPreview]);

  const handleStop = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    setIsStreaming(false);
    setThinkingText('');
    setMessages(prev => prev.map(msg => msg.isStreaming ? { ...msg, isStreaming: false } : msg));
  };

  const handleRetry = () => {
    if (lastErrorPrompt) {
      handleSend(lastErrorPrompt);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (showSlashMenu && filteredSlashCommands.length > 0) {
        selectSlashCommand(filteredSlashCommands[0]);
      } else {
        handleSend();
      }
    }
    if (e.key === 'Escape') {
      setShowSlashMenu(false);
    }
  };

  const handleOpen = () => {
    setIsOpen(true);
    setIsMinimized(false);
    setUnreadCount(0);
  };

  const handleClose = () => {
    if (abortControllerRef.current) abortControllerRef.current.abort();
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    setIsOpen(false);
    setIsStreaming(false);
    setIsSpeaking(false);
  };

  // Render markdown text an toàn với React components cho link nội bộ
  const renderFormattedContent = (text) => {
    if (!text) return null;
    const cleanText = text.replace(/\[NAVIGATE:[^\]]+\]/g, '').trim();
    const lines = cleanText.split('\n');

    return lines.map((line, lineIdx) => {
      // Bullet list
      const isBullet = line.trim().startsWith('- ') || line.trim().startsWith('* ');
      const cleanLine = isBullet ? line.trim().substring(2) : line;

      // Match markdown links [Title](url), bold **text**, and inline code `text`
      const parts = [];
      let remaining = cleanLine;
      let keyCounter = 0;

      while (remaining.length > 0) {
        const linkMatch = remaining.match(/\[(.*?)\]\(((?:https?:\/\/|\/)[^\s)]+)\)/);
        const boldMatch = remaining.match(/\*\*(.*?)\*\*/);
        const codeMatch = remaining.match(/`([^`]+)`/);

        // Find which match comes first
        let firstMatch = null;
        let matchType = null;

        const candidates = [
          linkMatch && { match: linkMatch, type: 'link', index: linkMatch.index },
          boldMatch && { match: boldMatch, type: 'bold', index: boldMatch.index },
          codeMatch && { match: codeMatch, type: 'code', index: codeMatch.index },
        ].filter(Boolean);

        if (candidates.length > 0) {
          candidates.sort((a, b) => a.index - b.index);
          firstMatch = candidates[0].match;
          matchType = candidates[0].type;
        }

        if (!firstMatch) {
          parts.push(<span key={keyCounter++}>{remaining}</span>);
          break;
        }

        if (firstMatch.index > 0) {
          parts.push(<span key={keyCounter++}>{remaining.substring(0, firstMatch.index)}</span>);
        }

        if (matchType === 'link') {
          const [, title, rawUrl] = firstMatch;
          let targetUrl = rawUrl;
          if (targetUrl === '/du-toan' || targetUrl === '/du-toan/xay-nha') {
            targetUrl = '/du-doan/xay-nha';
          }
          const isInternal = targetUrl.startsWith('/');
          if (isInternal) {
            parts.push(
              <a 
                key={keyCounter++} 
                href={targetUrl}
                className="ai-chat-link"
                onClick={(e) => {
                  e.preventDefault();
                  navigate(targetUrl);
                  setIsMinimized(true);
                }}
              >
                {title}
              </a>
            );
          } else {
            parts.push(
              <a key={keyCounter++} href={targetUrl} target="_blank" rel="noopener noreferrer" className="ai-chat-link">
                {title}
              </a>
            );
          }
        } else if (matchType === 'bold') {
          parts.push(<strong key={keyCounter++}>{firstMatch[1]}</strong>);
        } else if (matchType === 'code') {
          parts.push(<code key={keyCounter++} className="ai-inline-code">{firstMatch[1]}</code>);
        }

        remaining = remaining.substring(firstMatch.index + firstMatch[0].length);
      }

      return (
        <div key={lineIdx} style={{ marginBottom: line.trim() === '' ? '8px' : '4px', paddingLeft: isBullet ? '16px' : '0' }}>
          {isBullet && <span style={{ marginRight: '6px' }}>•</span>}
          {parts}
        </div>
      );
    });
  };

  const renderRecommendations = (recommendations) => {
    if (!recommendations) return null;
    const items = [
      ...(recommendations.properties || []).slice(0, 4).map(item => ({ ...item, type: 'Nhà', path: item.url || `/chi-tiet-nha/${item.id}` })),
      ...(recommendations.lands || []).slice(0, 4).map(item => ({ ...item, type: 'Đất', path: item.url || `/mua-dat/${item.id}` })),
      ...(recommendations.designs || []).slice(0, 4).map(item => ({ ...item, type: 'Thiết kế', path: item.url || `/thiet-ke/${item.id}` })),
      ...(recommendations.architects || []).slice(0, 4).map(item => ({ ...item, type: 'KTS', path: item.url || `/kien-truc-su/${item.id}` })),
    ];
    if (items.length === 0) return null;

    const isSingle = items.length === 1;

    return (
      <div className="ai-widget-recommendations" style={{ marginTop: '12px' }}>
        <div className="ai-widget-recommendations-title" style={{ fontSize: '13px', fontWeight: 700, color: '#1F2937', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Sparkles size={14} color="#2563EB" />
          <span>{isSingle ? 'Thông tin sản phẩm liên quan:' : 'Gợi ý phù hợp từ hệ thống:'}</span>
        </div>
        <div className="ai-widget-property-cards" style={{ display: 'grid', gridTemplateColumns: isSingle ? '1fr' : 'repeat(auto-fill, minmax(220px, 1fr))', gap: '10px' }}>
          {items.map(item => (
            <div key={`${item.type}-${item.id}`} className="ai-widget-property-card" style={{ background: '#F9FAFB', border: '1px solid #E5E7EB', borderRadius: '10px', padding: '12px' }}>
              {/* Image preview */}
              {item.image && (
                <div className="ai-card-image-preview" style={{ marginBottom: '8px', borderRadius: '6px', overflow: 'hidden', maxHeight: isSingle ? '180px' : '110px' }}>
                  <img src={item.image} alt={item.title || item.name} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              )}
              <div className="ai-widget-property-card-content">
                <span style={{ fontSize: '11px', background: '#DBEAFE', color: '#1E40AF', padding: '2px 8px', borderRadius: '4px', fontWeight: 600 }}>{item.type}</span>
                <h4 style={{ fontSize: '13px', fontWeight: 700, margin: '8px 0 4px 0', color: '#111827', lineHeight: 1.3 }}>{item.title || item.name}</h4>
                {item.price && <div style={{ fontSize: '13px', color: '#DC2626', fontWeight: 700 }}>{item.price}</div>}
                {item.location && <div style={{ fontSize: '12px', color: '#6B7280', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '4px' }}><MapPin size={12} /> {item.location}</div>}

                <div style={{ display: 'flex', gap: '8px', fontSize: '11px', color: '#4B5563', marginTop: '6px' }}>
                  {item.bedrooms && <span><BedDouble size={12} /> {item.bedrooms} PN</span>}
                  {item.area && <span><Square size={12} /> {item.area}m²</span>}
                </div>
              </div>

              <div style={{ marginTop: '10px', display: 'flex', gap: '6px' }}>
                <a 
                  href={item.path} 
                  style={{ flex: 1, textAlign: 'center', background: '#2563EB', color: '#FFF', padding: '6px 10px', borderRadius: '6px', fontSize: '12px', fontWeight: 600, textDecoration: 'none', cursor: 'pointer' }}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(item.path);
                    setIsMinimized(true);
                  }}
                >
                  Xem chi tiết
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  if (location.pathname === '/ai-home-advisor' || location.pathname.startsWith('/admin')) {
    return null;
  }

  const hasVoiceSupport = !!(window.SpeechRecognition || window.webkitSpeechRecognition);

  return (
    <>
      {/* Floating Trigger Button */}
      {!isOpen && (
        <button className="ai-widget-trigger" onClick={handleOpen} title="Mở trợ lý HomeMatch AI">
          <div className="ai-widget-trigger-inner" style={{ padding: 0, overflow: 'hidden' }}>
            <img 
              src="/images/support-robot.png" 
              alt="AI" 
              style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.15)' }} 
              onError={(e) => { e.target.onerror = null; e.target.src = 'https://cdn-icons-png.flaticon.com/512/4712/4712027.png'; }}
            />
          </div>
          {unreadCount > 0 && (
            <span className="ai-widget-badge">{unreadCount}</span>
          )}
          <div className="ai-widget-pulse" />
        </button>
      )}

      {/* Chat Dashboard Window */}
      {isOpen && (
        <div className={`ai-dashboard-overlay-light ${isMinimized ? 'compact' : ''}`} onClick={(e) => { if (e.target === e.currentTarget && !isMinimized) handleClose(); }}>
          <div className={`ai-dashboard-container-light ${isMinimized ? 'compact' : ''}`}>

            {/* Main Chat Box */}
            <div className="ai-chat-main-light">
              {/* Header */}
              <div className="ai-chat-header-light">
                <div className="header-left">
                  <div className="robot-avatar">
                    <img src="/images/support-robot.png" alt="AI" onError={(e) => { e.target.onerror = null; e.target.src = 'https://cdn-icons-png.flaticon.com/512/4712/4712027.png'; }} />
                  </div>
                  <div className="header-titles">
                    <h3>
                      <span className="logo-home">HOME</span>
                      <span className="logo-match">MATCH</span>
                      <span className="logo-ai"> AI</span>
                    </h3>
                    <p>Trợ lý bất động sản & Thiết kế thông minh (Qwen2.5 + SQL Server)</p>
                  </div>
                </div>
                <div className="header-right">
                  <div className="status-badge" title="Kết nối trực tiếp qua Backend AI Orchestrator">
                    <span className="dot online"></span>
                    <span>Sẵn sàng</span>
                    <span className="model-name">{aiStatus.model || 'Qwen2.5'} • HomeMatch</span>
                  </div>
                  <div className="header-actions">
                    <button onClick={handleReset} title="Làm mới cuộc trò chuyện (New Chat)"><RefreshCw size={16} /></button>
                    <button onClick={() => setIsMinimized(!isMinimized)} title={isMinimized ? "Mở rộng" : "Thu nhỏ"}>
                      {isMinimized ? <Maximize2 size={16} /> : <Minimize2 size={16} />}
                    </button>
                    <button onClick={handleClose} title="Đóng box chat" className="close-btn"><X size={16} /></button>
                  </div>
                </div>
              </div>

              {/* Messages Area */}
              <div className="ai-chat-messages-light">
                {messages.map(msg => (
                  <div key={msg.id} className={`ai-widget-msg ${msg.sender}`}>
                    {msg.sender === 'ai' && (
                      <div className="msg-avatar-robot">
                        <img src="/images/support-robot.png" alt="AI" onError={(e) => { e.target.onerror = null; e.target.src = 'https://cdn-icons-png.flaticon.com/512/4712/4712027.png'; }} />
                      </div>
                    )}
                    <div className="msg-content-wrapper" style={{ maxWidth: '85%' }}>
                      {/* User attachment preview */}
                      {msg.attachment && msg.attachment.preview && (
                        <div className="msg-attachment-preview">
                          <img src={msg.attachment.preview} alt={msg.attachment.name} />
                          <span className="msg-attachment-name">{msg.attachment.name}</span>
                        </div>
                      )}
                      {msg.attachment && !msg.attachment.preview && (
                        <div className="msg-attachment-file">
                          <FileText size={14} />
                          <span>{msg.attachment.name}</span>
                        </div>
                      )}

                      <div className={`ai-chat-bubble-light ${msg.sender} ${msg.isError ? 'error-bubble' : ''}`}>
                        {msg.text ? (
                          renderFormattedContent(msg.text)
                        ) : msg.isStreaming && (
                          <div className="ai-widget-streaming-state">
                            <span className="ai-widget-streaming-icon"><i /><i /><i /></span>
                            <span>Đang soạn câu trả lời...</span>
                          </div>
                        )}
                        {msg.isStreaming && msg.text && <span className="streaming-cursor"><i /><i /><i /></span>}
                        
                        {/* Recommendations cards if any */}
                        {msg.recommendations && renderRecommendations(msg.recommendations)}
                      </div>

                      {/* Message Meta & Action Bar */}
                      <div className="msg-meta" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
                        <span className="ai-widget-time">{msg.timestamp}</span>
                        
                        {msg.sender === 'ai' && msg.text && !msg.isStreaming && (
                          <>
                            {/* Copy button */}
                            <button
                              onClick={() => handleCopyMessage(msg.id, msg.text)}
                              className="msg-action-btn"
                              title="Sao chép nội dung"
                            >
                              {copiedId === msg.id ? <Check size={12} color="#10B981" /> : <Copy size={12} />}
                              {copiedId === msg.id ? <span style={{ color: '#10B981' }}>Đã sao chép</span> : <span>Sao chép</span>}
                            </button>

                            {/* Text-to-Speech button */}
                            <button
                              onClick={() => speakText(msg.text)}
                              className="msg-action-btn"
                              title={isSpeaking ? "Dừng đọc" : "Đọc to"}
                            >
                              {isSpeaking ? <VolumeX size={12} /> : <Volume2 size={12} />}
                            </button>

                            {/* Reaction buttons */}
                            <div className="msg-reactions">
                              <button
                                onClick={() => handleReaction(msg.id, 'up')}
                                className={`reaction-btn ${reactions[msg.id] === 'up' ? 'active-up' : ''}`}
                                title="Hữu ích"
                              >
                                <ThumbsUp size={12} />
                              </button>
                              <button
                                onClick={() => handleReaction(msg.id, 'down')}
                                className={`reaction-btn ${reactions[msg.id] === 'down' ? 'active-down' : ''}`}
                                title="Không hữu ích"
                              >
                                <ThumbsDown size={12} />
                              </button>
                            </div>
                          </>
                        )}

                        {msg.isError && (
                          <button
                            onClick={handleRetry}
                            className="msg-retry-btn"
                          >
                            <RotateCcw size={11} /> Thử lại
                          </button>
                        )}
                        {msg.sender === 'user' && <span className="msg-check">✓✓</span>}
                      </div>
                    </div>
                  </div>
                ))}

                {/* Context-Aware Suggestions */}
                {showSuggestions && messages.length <= 1 && (
                  <div className="ai-context-suggestions">
                    <div className="suggestions-label">
                      <Sparkles size={14} />
                      <span>Gợi ý cho bạn</span>
                    </div>
                    <div className="suggestions-grid">
                      {contextSuggestions.map((s, i) => (
                        <button
                          key={i}
                          className="suggestion-chip"
                          onClick={() => handleSend(s.text)}
                        >
                          <span className="suggestion-icon">{s.icon}</span>
                          <span className="suggestion-text">{s.text}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Thinking Indicator */}
                {isStreaming && thinkingText && (
                  <div className="ai-thinking-indicator">
                    <Brain size={16} className="thinking-icon" />
                    <span>{thinkingText}</span>
                  </div>
                )}

                {/* Voice Listening Indicator */}
                {isListening && (
                  <div className="ai-voice-indicator">
                    <div className="voice-wave">
                      <span /><span /><span /><span /><span />
                    </div>
                    <span className="voice-text">
                      {voiceTranscript || 'Đang lắng nghe...'}
                    </span>
                  </div>
                )}

                <div ref={chatEndRef} />
              </div>

              {/* Slash Command Menu */}
              {showSlashMenu && (
                <div className="slash-command-menu">
                  <div className="slash-menu-header">
                    <Hash size={14} />
                    <span>Lệnh nhanh</span>
                  </div>
                  {filteredSlashCommands.map((cmd) => (
                    <button
                      key={cmd.cmd}
                      className="slash-command-item"
                      onClick={() => selectSlashCommand(cmd)}
                    >
                      <span className="slash-cmd-icon">{cmd.icon}</span>
                      <div className="slash-cmd-info">
                        <span className="slash-cmd-name">{cmd.cmd}</span>
                        <span className="slash-cmd-desc">{cmd.label}</span>
                      </div>
                    </button>
                  ))}
                  {filteredSlashCommands.length === 0 && (
                    <div className="slash-no-results">Không tìm thấy lệnh phù hợp</div>
                  )}
                </div>
              )}

              {/* Attachment Preview */}
              {attachedFile && (
                <div className="attachment-preview-bar">
                  {attachedPreview ? (
                    <img src={attachedPreview} alt={attachedFile.name} className="attachment-thumb" />
                  ) : (
                    <FileText size={16} />
                  )}
                  <span className="attachment-name">{attachedFile.name}</span>
                  <button onClick={removeAttachment} className="attachment-remove" title="Xóa tệp đính kèm">
                    <X size={14} />
                  </button>
                </div>
              )}

              {/* Input Area */}
              <div className="ai-chat-input-container-light">
                <div className="input-pill">
                  {/* File Upload */}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*,.pdf,.doc,.docx"
                    style={{ display: 'none' }}
                    onChange={handleFileSelect}
                  />
                  <button
                    className="tool-btn"
                    onClick={() => fileInputRef.current?.click()}
                    title="Đính kèm tệp hoặc ảnh"
                    disabled={isStreaming}
                  >
                    <Paperclip size={18} />
                  </button>

                  <textarea
                    ref={inputRef}
                    rows={1}
                    value={inputValue}
                    onChange={handleInputChange}
                    onKeyDown={handleKeyDown}
                    placeholder="Hỏi bất kỳ điều gì... Gõ / để xem lệnh nhanh"
                    disabled={isStreaming}
                    style={{ resize: 'none', minHeight: '24px', maxHeight: '100px', border: 'none', outline: 'none', width: '100%', background: 'transparent', fontFamily: 'inherit', fontSize: '14px', lineHeight: '1.4' }}
                  />

                  <div className="input-actions-right" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    {/* Voice Input */}
                    {hasVoiceSupport && (
                      <button
                        className={`tool-btn voice-btn ${isListening ? 'listening' : ''}`}
                        onClick={toggleVoice}
                        title={isListening ? "Dừng ghi âm" : "Nhập bằng giọng nói (Tiếng Việt)"}
                        disabled={isStreaming}
                      >
                        {isListening ? <MicOff size={18} /> : <Mic size={18} />}
                      </button>
                    )}

                    {isStreaming ? (
                      <button
                        className="send-btn stop-btn"
                        onClick={handleStop}
                        title="Dừng tạo phản hồi"
                        style={{ background: '#EF4444', color: '#FFF' }}
                      >
                        <StopCircle size={16} />
                      </button>
                    ) : (
                      <button
                        className="send-btn"
                        onClick={() => handleSend()}
                        disabled={!inputValue.trim() && !attachedFile}
                        title="Gửi câu hỏi (Enter)"
                      >
                        <Send size={16} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Sidebar - Gợi ý chức năng & Quick Actions */}
            {!isMinimized && (
              <div className="ai-sidebar-right-light">
                <div className="sidebar-header">
                  <h2>Tư vấn theo nhu cầu</h2>
                  <p>Chọn chức năng để bắt đầu nhanh</p>
                </div>

                <div className="action-cards-list">
                  <div className="action-card card-blue" onClick={() => handleSend('Tìm nhà phố 3 phòng ngủ dưới 6 tỷ')}>
                    <div className="icon-wrapper"><Home size={20} /></div>
                    <div className="card-text">
                      <h4>Tư vấn mua nhà</h4>
                      <p>Tìm nhà dưới 6 tỷ, 3 phòng ngủ</p>
                    </div>
                    <ChevronRight size={16} className="arrow" />
                  </div>

                  <div className="action-card card-green" onClick={() => handleSend('Tìm đất nền giá tốt')}>
                    <div className="icon-wrapper"><Map size={20} /></div>
                    <div className="card-text">
                      <h4>Tư vấn mua đất</h4>
                      <p>Tra cứu đất thổ cư, đất nền giá tốt</p>
                    </div>
                    <ChevronRight size={16} className="arrow" />
                  </div>

                  <div className="action-card card-purple" onClick={() => handleSend('Gợi ý mẫu thiết kế phong cách hiện đại')}>
                    <div className="icon-wrapper"><Palette size={20} /></div>
                    <div className="card-text">
                      <h4>Mẫu thiết kế kiến trúc</h4>
                      <p>Gợi ý mẫu nhà Modern, Japandi, Indochine</p>
                    </div>
                    <ChevronRight size={16} className="arrow" />
                  </div>

                  <div className="action-card card-orange" onClick={() => handleSend('Dự toán chi phí xây nhà 3 tầng 100m2')}>
                    <div className="icon-wrapper"><Calculator size={20} /></div>
                    <div className="card-text">
                      <h4>Dự toán chi phí xây nhà</h4>
                      <p>Ước tính phần thô và trọn gói m²</p>
                    </div>
                    <ChevronRight size={16} className="arrow" />
                  </div>

                  <div className="action-card card-lightblue" onClick={() => handleSend('Danh sách kiến trúc sư uy tín')}>
                    <div className="icon-wrapper"><TrendingUp size={20} /></div>
                    <div className="card-text">
                      <h4>Kết nối Kiến trúc sư</h4>
                      <p>Xem danh bạ và portfolio KTS</p>
                    </div>
                    <ChevronRight size={16} className="arrow" />
                  </div>
                </div>

                {/* Slash Commands Quick Reference */}
                <div className="quick-access-section">
                  <h3>⚡ Lệnh nhanh</h3>
                  <div className="slash-commands-preview">
                    {SLASH_COMMANDS.slice(0, 4).map(cmd => (
                      <button
                        key={cmd.cmd}
                        className="slash-preview-tag"
                        onClick={() => handleSend(cmd.prompt)}
                      >
                        <span>{cmd.icon}</span>
                        <span>{cmd.cmd}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="quick-access-section">
                  <h3>Truy cập nhanh</h3>
                  <div className="quick-tags">
                    <button onClick={() => handleSend('Tìm nhà Quận 7')}>Nhà Quận 7</button>
                    <button onClick={() => handleSend('Mẫu biệt thự sân vườn')}>Biệt thự vườn</button>
                    <button onClick={() => handleSend('Đất Củ Chi giá rẻ')}>Đất Củ Chi</button>
                    <button onClick={() => handleSend('Thiết kế phong cách Indochine')}>Indochine</button>
                    <button onClick={() => handleSend('Hướng dẫn lưu thiết kế vào yêu thích')}>Cách lưu yêu thích</button>
                    <button onClick={() => handleSend('My Journey dùng để làm gì?')}>My Journey</button>
                  </div>
                </div>

                <div className="promo-banner-light">
                  <div className="promo-overlay"></div>
                  <div className="promo-content">
                    <div className="promo-icon">
                      <img src="/images/support-robot.png" alt="AI" />
                    </div>
                    <h4>Tìm ngôi nhà mơ ước cùng <strong>HomeMatch AI</strong></h4>
                    <button className="promo-arrow-btn" onClick={() => handleSend('Tư vấn tìm nhà theo nhu cầu của tôi')}>
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      )}
    </>
  );
};

export default AIChatWidget;
