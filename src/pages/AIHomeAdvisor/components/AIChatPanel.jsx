import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  RefreshCw, Send, MapPin, Home, Wallet, Maximize2, Users, BedDouble, Bath, 
  Palette, Brain, Zap, StopCircle, ChevronDown, ChevronUp, Sparkles, 
  PenTool, Calculator, Building2, Compass, RotateCcw, Copy, Check,
  ArrowUp, CornerDownLeft, X, Lightbulb
} from 'lucide-react';
import { useAIAdvisor } from '../context/AIAdvisorContext';

const formatBudget = (b) => {
  if (!b) return 'Chưa xác định';
  if (b >= 1e9) return `${(b/1e9).toFixed(1)} tỷ VNĐ`;
  return `${(b/1e6).toFixed(0)} triệu VNĐ`;
};

const ThinkingIndicator = ({ thinkingText }) => {
  if (!thinkingText) return null;
  return (
    <div className="ai-thinking-container">
      <div className="ai-thinking-toggle">
        <Brain size={14} className="thinking-icon" />
        <span>{thinkingText}</span>
      </div>
    </div>
  );
};

const StreamingCursor = () => (
  <span className="streaming-cursor" aria-label="AI đang soạn"><i /><i /><i /></span>
);

const AIChatPanel = () => {
  const {
    messages, profile, isAnalyzing, isStreaming, thinkingText, aiStatus,
    sendMessage, stopStreaming, resetChat, retryLastMessage, activeProposal
  } = useAIAdvisor();

  const navigate = useNavigate();
  const [inputValue, setInputValue] = useState('');
  const [copiedId, setCopiedId] = useState(null);
  const chatEndRef = useRef(null);
  const chatBodyRef = useRef(null);
  const textareaRef = useRef(null);

  const promptSuggestions = activeProposal ? [
    { icon: '💰', text: 'Tối ưu ngân sách tiết kiệm', prompt: 'Hãy đề xuất phương án tối ưu ngân sách tiết kiệm hơn cho phương án này.' },
    { icon: '📐', text: 'Thêm 1 phòng làm việc', prompt: 'Điều chỉnh phương án để có thêm 1 phòng làm việc yên tĩnh.' },
    { icon: '🌿', text: 'Bố trí thêm sân vườn', prompt: 'Gợi ý giải pháp bố trí thêm khoảng sân vườn xanh thoáng mát.' },
    { icon: '🏛️', text: 'Đổi sang Tân cổ điển', prompt: 'Chuyển đổi phong cách thiết kế sang Tân cổ điển sang trọng.' }
  ] : [
    { icon: '🏠', text: 'Xây nhà 3 tầng 4 người', prompt: 'Tôi muốn xây nhà 3 tầng cho gia đình 4 người, ngân sách khoảng 2 tỷ.' },
    { icon: '💰', text: 'Dự toán chi phí 80m²', prompt: 'Dự toán chi phí xây dựng trọn gói cho nhà phố 80m² 3 tầng.' },
    { icon: '🎋', text: 'Phong cách Japandi tối giản', prompt: 'Tư vấn phương án thiết kế nhà phong cách Japandi tối giản, hiện đại.' },
    { icon: '🔍', text: 'Tìm nhà dưới 3 tỷ', prompt: 'Tìm kiếm nhà phù hợp với ngân sách dưới 3 tỷ tại TP.HCM.' }
  ];

  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTo({ top: chatBodyRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [messages, isAnalyzing, isStreaming, thinkingText]);

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 120) + 'px';
    }
  };

  const handleSend = (customText = null) => {
    const text = typeof customText === 'string' ? customText : inputValue;
    if (text?.trim() && !isAnalyzing) {
      sendMessage(text.trim());
      setInputValue('');
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { 
      e.preventDefault(); 
      handleSend(); 
    }
  };

  const handleCopy = (id, text) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    });
  };

  const intentLabels = {
    'BUILD_HOUSE': 'Xây nhà', 'BUY_HOUSE': 'Mua nhà', 'BUY_LAND': 'Mua đất',
    'DESIGN_HOME': 'Thiết kế', 'FIND_ARCHITECT': 'Tìm KTS', 'ESTIMATE_COST': 'Dự toán'
  };

  const styleLabels = {
    'modern': 'Hiện đại', 'Modern': 'Hiện đại', 'minimal': 'Minimalist', 'Minimalist': 'Minimalist',
    'classic': 'Tân cổ điển', 'Classic': 'Tân cổ điển', 'japandi': 'Japandi', 'Japandi': 'Japandi', 
    'indochine': 'Indochine', 'Indochine': 'Indochine'
  };

  // Format text with bold and links
  const renderFormattedText = (text) => {
    if (!text) return null;
    return text.split('\n').map((line, li) => {
      const isBullet = /^[-*•]\s/.test(line.trim());
      const cleanLine = isBullet ? line.trim().substring(2) : line;
      
      const parts = [];
      let remaining = cleanLine;
      let k = 0;

      while (remaining.length > 0) {
        const linkMatch = remaining.match(/\[([^\]]*)\]\((\/[^\s)]+)\)/);
        const boldMatch = remaining.match(/\*\*(.*?)\*\*/);

        let first = null, type = null;
        if (linkMatch && boldMatch) {
          first = linkMatch.index < boldMatch.index ? linkMatch : boldMatch;
          type = linkMatch.index < boldMatch.index ? 'link' : 'bold';
        } else if (linkMatch) { first = linkMatch; type = 'link'; }
        else if (boldMatch) { first = boldMatch; type = 'bold'; }

        if (!first) { parts.push(<span key={k++}>{remaining}</span>); break; }
        if (first.index > 0) parts.push(<span key={k++}>{remaining.substring(0, first.index)}</span>);

        if (type === 'link') {
          parts.push(
            <a key={k++} href={first[2]} className="chat-internal-link" onClick={(e) => { e.preventDefault(); navigate(first[2]); }}>
              {first[1]}
            </a>
          );
        } else {
          parts.push(<strong key={k++}>{first[1]}</strong>);
        }
        remaining = remaining.substring(first.index + first[0].length);
      }

      return (
        <div key={li} style={{ marginBottom: line.trim() === '' ? '8px' : '3px', paddingLeft: isBullet ? '16px' : '0' }}>
          {isBullet && <span style={{ marginRight: '6px' }}>•</span>}
          {parts}
        </div>
      );
    });
  };

  const renderMessage = (msg) => {
    if (msg.sender === 'user') {
      return (
        <div key={msg.id} className="chat-message" style={{ flexDirection: 'row-reverse', marginTop: '12px' }}>
          <div className="chat-bubble user">{msg.text}</div>
        </div>
      );
    }

    return (
      <div key={msg.id} style={{ marginTop: '12px' }}>
        <div className="chat-message">
          <div className="chat-avatar">
            <img 
              src="/images/support-robot.png" 
              alt="HomeMatch AI" 
              onError={(e) => { e.target.onerror = null; e.target.src = 'https://cdn-icons-png.flaticon.com/512/4712/4712027.png'; }} 
            />
            {msg.isAIPowered && <div className="ai-powered-indicator"><Sparkles size={10} /></div>}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className={`chat-bubble ai ${msg.isError ? 'error-bubble' : ''}`} style={{ whiteSpace: 'pre-line' }}>
              {msg.text ? renderFormattedText(msg.text) : (
                msg.isStreaming && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span className="ai-widget-streaming-icon"><i /><i /><i /></span>
                    <span style={{ fontSize: '13px', color: '#64748B' }}>Đang soạn phương án...</span>
                  </div>
                )
              )}
              {msg.isStreaming && msg.text && <StreamingCursor />}
            </div>
            <div className="chat-time" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              {msg.timestamp}
              {msg.isAIPowered && !msg.isStreaming && <span className="ai-badge-small"><Zap size={10} /> AI</span>}
              {msg.sender === 'ai' && msg.text && !msg.isStreaming && (
                <button className="msg-action-btn" onClick={() => handleCopy(msg.id, msg.text)}>
                  {copiedId === msg.id ? <><Check size={11} color="#10B981" /> Đã sao chép</> : <><Copy size={11} /> Sao chép</>}
                </button>
              )}
              {msg.isError && (
                <button className="msg-action-btn retry" onClick={retryLastMessage}>
                  <RotateCcw size={11} /> Thử lại
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Profile summary items
  const profileItems = [
    profile.intent && { icon: <Home size={13} />, text: intentLabels[profile.intent] || profile.intent },
    profile.location && { icon: <MapPin size={13} />, text: profile.location },
    profile.bedrooms > 0 && { icon: <BedDouble size={13} />, text: `${profile.bedrooms} PN` },
    profile.bathrooms > 0 && { icon: <Bath size={13} />, text: `${profile.bathrooms} WC` },
    profile.budget > 0 && { icon: <Wallet size={13} />, text: formatBudget(profile.budget) },
    profile.area > 0 && { icon: <Maximize2 size={13} />, text: `${profile.area}m²` },
    profile.floors > 0 && { icon: <Building2 size={13} />, text: `${profile.floors} tầng` },
    profile.style && { icon: <Palette size={13} />, text: styleLabels[profile.style] || profile.style },
    profile.familySize && { icon: <Users size={13} />, text: `${profile.familySize} người` },
  ].filter(Boolean);

  return (
    <div className="advisor-step-card advisor-chat-panel">
      {/* Header */}
      <div className="chat-panel-header">
        <div className="chat-panel-header-left">
          <div className="robot-avatar-header">
            <img 
              src="/images/support-robot.png" 
              alt="HomeMatch AI" 
              onError={(e) => { e.target.onerror = null; e.target.src = 'https://cdn-icons-png.flaticon.com/512/4712/4712027.png'; }} 
            />
          </div>
          <h3>AI Home Advisor</h3>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div className={`ai-status-badge ${aiStatus.available ? 'online' : 'offline'}`}>
            <div className={`ai-status-dot ${aiStatus.available ? 'online' : 'offline'}`} />
            <span>{aiStatus.available ? 'AI Sẵn sàng' : 'Cơ bản'}</span>
          </div>
          <button className="refresh-btn" onClick={resetChat}><RefreshCw size={14} /> Mới</button>
        </div>
      </div>

      {/* Profile Summary Bar */}
      {profileItems.length > 0 && (
        <div className="profile-summary-bar">
          {profileItems.map((item, i) => (
            <div key={i} className="profile-tag">{item.icon} {item.text}</div>
          ))}
        </div>
      )}

      {/* Messages */}
      <div ref={chatBodyRef} className="chat-panel-body">
        {messages.map(msg => renderMessage(msg))}

        {isStreaming && thinkingText && (
          <div style={{ marginTop: '8px', paddingLeft: '48px' }}>
            <ThinkingIndicator thinkingText={thinkingText} />
          </div>
        )}

        {isAnalyzing && !isStreaming && (
          <div className="chat-message" style={{ marginTop: '12px' }}>
            <div className="chat-avatar">
              <img 
                src="/images/support-robot.png" 
                alt="HomeMatch AI" 
                onError={(e) => { e.target.onerror = null; e.target.src = 'https://cdn-icons-png.flaticon.com/512/4712/4712027.png'; }} 
              />
            </div>
            <div className="chat-bubble ai" style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 20px' }}>
              <div style={{ display: 'flex', gap: '6px' }}>
                <span className="typing-dot d1" />
                <span className="typing-dot d2" />
                <span className="typing-dot d3" />
              </div>
              <span className="analyzing-label">AI đang phân tích nhu cầu...</span>
            </div>
          </div>
        )}

        {/* Quick Suggestions */}
        {!isAnalyzing && messages.length <= 2 && (
          <div className="quick-suggestions">
            <button className="quick-suggestion-btn" onClick={() => sendMessage('Tôi muốn xây nhà 3 tầng cho gia đình 4 người, ngân sách 2 tỷ')}>
              <Building2 size={14} /> Tạo phương án nhà
            </button>
            <button className="quick-suggestion-btn" onClick={() => sendMessage('Tìm nhà phù hợp dưới 5 tỷ ở TP.HCM')}>
              <Compass size={14} /> Tìm nhà phù hợp
            </button>
            <button className="quick-suggestion-btn" onClick={() => sendMessage('Dự toán chi phí xây nhà 100m² 3 tầng phong cách hiện đại')}>
              <Calculator size={14} /> Ước tính chi phí
            </button>
            <button className="quick-suggestion-btn" onClick={() => sendMessage('Tư vấn thiết kế nhà phố 5x20m phong cách Japandi')}>
              <PenTool size={14} /> Tư vấn thiết kế
            </button>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Quick Prompt Suggestions */}
      <div className="input-prompt-chips">
        {promptSuggestions.map((item, idx) => (
          <button
            key={idx}
            type="button"
            className="prompt-chip"
            onClick={() => handleSend(item.prompt)}
            disabled={isAnalyzing}
          >
            <span className="chip-icon">{item.icon}</span>
            <span className="chip-text">{item.text}</span>
          </button>
        ))}
      </div>

      {/* Main Premium Input Card */}
      <div className={`advisor-input-card ${inputValue.trim() ? 'has-text' : ''} ${isAnalyzing ? 'is-analyzing' : ''}`}>
        <div className="input-card-main">
          <textarea
            ref={textareaRef}
            rows={1}
            placeholder={activeProposal 
              ? "Yêu cầu chỉnh sửa: Ví dụ 'Thêm phòng ngủ ở tầng 2' hoặc 'giảm bớt chi phí'..." 
              : "Mô tả nhu cầu nhà ở hoặc hỏi bất kỳ điều gì (vị trí, ngân sách, số phòng)..."}
            value={inputValue}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            disabled={isAnalyzing && !isStreaming}
            className="input-card-textarea"
          />
        </div>

        <div className="input-card-toolbar">
          <div className="toolbar-left">
            <div className="ai-model-badge">
              <Sparkles size={12} className="ai-badge-sparkle" />
              <span>Qwen3 AI</span>
            </div>
            {inputValue.trim() && (
              <button 
                type="button" 
                className="toolbar-btn clear-btn"
                onClick={() => {
                  setInputValue('');
                  if (textareaRef.current) textareaRef.current.style.height = 'auto';
                }}
                title="Xóa nội dung"
              >
                <X size={12} /> Xóa
              </button>
            )}
          </div>

          <div className="toolbar-right">
            <span className="shortcut-hint">
              <CornerDownLeft size={10} /> Enter gửi
            </span>

            {isStreaming ? (
              <button 
                type="button" 
                className="chat-action-btn stop-action" 
                onClick={stopStreaming} 
                title="Dừng phản hồi"
              >
                <StopCircle size={15} />
                <span>Dừng</span>
              </button>
            ) : (
              <button 
                type="button" 
                className={`chat-action-btn send-action ${inputValue.trim() && !isAnalyzing ? 'active' : ''}`}
                onClick={() => handleSend()} 
                disabled={!inputValue.trim() || isAnalyzing}
                title="Gửi tin nhắn"
              >
                <ArrowUp size={16} strokeWidth={2.5} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIChatPanel;
