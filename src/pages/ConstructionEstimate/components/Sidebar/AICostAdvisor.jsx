import React, { useState, useRef, useCallback } from 'react';
import { Brain, Send, Sparkles, StopCircle, MessageCircle } from 'lucide-react';
import { streamChat, checkOllamaStatus, getBestModel } from '../../../../services/ollamaService';
import { analyzeRequest, buildAiGroundingContext } from '../../../../services/aiService';

const AICostAdvisor = ({ params, result }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const abortRef = useRef(null);
  const chatHistoryRef = useRef([]);

  const buildContext = () => {
    const parts = [];
    if (params) {
      const typeNames = { townhouse: 'Nhà phố', villa: 'Biệt thự', apartment: 'Căn hộ' };
      const styleNames = { modern: 'Hiện đại', classic: 'Cổ điển', minimal: 'Tối giản' };
      parts.push(`Loại nhà: ${typeNames[params.projectType] || params.projectType}`);
      parts.push(`Phong cách: ${styleNames[params.style] || params.style}`);
      parts.push(`Kích thước: ${params.width}x${params.depth}m`);
      parts.push(`Số tầng: ${params.floors}`);
    }
    if (result) {
      parts.push(`Tổng dự toán: ${(result.totalCost / 1e9).toFixed(2)} tỷ VNĐ`);
      if (result.costPerM2) parts.push(`Chi phí/m²: ${result.costPerM2.toLocaleString()} VNĐ`);
    }
    return parts.join('\n');
  };

  const handleSend = useCallback(async () => {
    if (!inputValue.trim() || isStreaming) return;

    const text = inputValue.trim();
    setInputValue('');

    setMessages(prev => [...prev, { id: Date.now(), sender: 'user', text }]);
    chatHistoryRef.current.push({ role: 'user', content: text });

    const status = await checkOllamaStatus();

    setIsStreaming(true);
    const model = await getBestModel();
    if (!model) {
      setIsStreaming(false);
      return;
    }
    const aiMsgId = Date.now() + 1;
    setMessages(prev => [...prev, { id: aiMsgId, sender: 'ai', text: '', isStreaming: true }]);

    abortRef.current = new AbortController();
    let fullText = '';

    try {
      await streamChat({
        messages: chatHistoryRef.current.slice(-6),
        model,
        context: buildAiGroundingContext({
          profile: {
            intent: 'ESTIMATE_COST',
            style: params?.style || 'modern',
            area: params?.width && params?.depth ? params.width * params.depth : 0,
            floors: params?.floors || 0,
          },
          recommendations: {},
          pageContext: { page: 'construction-estimate', estimate: buildContext() },
        }),
        signal: abortRef.current.signal,
        onToken: (token, accumulated) => {
          fullText = accumulated;
          setMessages(prev => prev.map(m => m.id === aiMsgId ? { ...m, text: accumulated } : m));
        },
        onComplete: (finalText) => {
          setMessages(prev => prev.map(m => m.id === aiMsgId ? { ...m, text: finalText || fullText, isStreaming: false } : m));
          chatHistoryRef.current.push({ role: 'assistant', content: finalText || fullText });
          setIsStreaming(false);
        },
        onError: () => {
          setMessages(prev => prev.map(m => m.id === aiMsgId ? { ...m, text: '❌ Lỗi. Thử lại.', isStreaming: false } : m));
          setIsStreaming(false);
        },
      });
    } catch {
      setIsStreaming(false);
    }
  }, [inputValue, isStreaming, params, result]);

  const quickQuestions = [
    'Làm sao tiết kiệm chi phí xây nhà?',
    'Nên chọn vật liệu nào cho tường?',
    'Chi phí nào có thể cắt giảm?',
  ];

  return (
    <div className="ce-block" style={{ padding: '0', overflow: 'hidden' }}>
      {/* Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '20px 24px',
          background: isExpanded ? 'linear-gradient(135deg, #0F172A, #1E293B)' : 'white',
          border: 'none',
          cursor: 'pointer',
          transition: 'all 0.3s',
        }}
      >
        <div style={{
          width: '36px', height: '36px', borderRadius: '10px',
          background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
        }}>
          <Brain size={18} color="white" />
        </div>
        <div style={{ textAlign: 'left', flex: 1 }}>
          <div style={{ fontSize: '14px', fontWeight: 700, color: isExpanded ? 'white' : '#0F172A', display: 'flex', alignItems: 'center', gap: '8px' }}>
            AI Tư vấn chi phí
            <span style={{
              fontSize: '9px', padding: '2px 6px', borderRadius: '8px',
              background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)',
              color: 'white', fontWeight: 600,
            }}>
              <Sparkles size={8} /> AI
            </span>
          </div>
          <div style={{ fontSize: '11px', color: isExpanded ? '#94A3B8' : '#6B7280', marginTop: '2px' }}>
            Hỏi AI về dự toán, vật liệu, tối ưu chi phí
          </div>
        </div>
        <MessageCircle size={16} color={isExpanded ? '#94A3B8' : '#6B7280'} />
      </button>

      {/* Chat Area */}
      {isExpanded && (
        <div style={{ background: '#0F172A' }}>
          {/* Messages */}
          <div style={{
            maxHeight: '280px', overflowY: 'auto', padding: '12px 20px',
            display: 'flex', flexDirection: 'column', gap: '10px',
          }}>
            {messages.length === 0 && (
              <div style={{ padding: '8px 0' }}>
                <div style={{ fontSize: '12px', color: '#94A3B8', marginBottom: '10px' }}>Gợi ý câu hỏi:</div>
                {quickQuestions.map((q, i) => (
                  <button
                    key={i}
                    onClick={() => setInputValue(q)}
                    style={{
                      display: 'block', width: '100%', textAlign: 'left',
                      padding: '8px 12px', marginBottom: '6px',
                      borderRadius: '8px', border: '1px solid rgba(255,255,255,0.08)',
                      background: 'rgba(255,255,255,0.03)',
                      color: '#CBD5E1', fontSize: '12px', cursor: 'pointer',
                      transition: 'all 0.2s',
                    }}
                    onMouseEnter={(e) => { e.target.style.background = 'rgba(59,130,246,0.1)'; e.target.style.borderColor = 'rgba(59,130,246,0.3)'; }}
                    onMouseLeave={(e) => { e.target.style.background = 'rgba(255,255,255,0.03)'; e.target.style.borderColor = 'rgba(255,255,255,0.08)'; }}
                  >
                    💡 {q}
                  </button>
                ))}
              </div>
            )}

            {messages.map(msg => (
              <div key={msg.id} style={{
                alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: '85%',
              }}>
                <div style={{
                  padding: '8px 14px',
                  borderRadius: msg.sender === 'user' ? '12px 12px 0 12px' : '12px 12px 12px 0',
                  background: msg.sender === 'user'
                    ? 'linear-gradient(135deg, #3B82F6, #2563EB)'
                    : 'rgba(255,255,255,0.06)',
                  color: msg.sender === 'user' ? 'white' : '#CBD5E1',
                  fontSize: '12px',
                  lineHeight: 1.6,
                  whiteSpace: 'pre-line',
                  wordBreak: 'break-word',
                }}>
                  {msg.text}
                  {msg.isStreaming && <span className="streaming-cursor" style={{ color: '#3B82F6' }}>▊</span>}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div style={{
            display: 'flex', gap: '8px', padding: '12px 20px 16px',
            borderTop: '1px solid rgba(255,255,255,0.05)',
          }}>
            <input
              type="text"
              placeholder="Hỏi AI về chi phí xây dựng..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              disabled={isStreaming}
              style={{
                flex: 1, padding: '9px 14px', borderRadius: '10px',
                border: '1px solid rgba(255,255,255,0.1)',
                background: 'rgba(255,255,255,0.05)',
                color: 'white', fontSize: '12px', outline: 'none',
              }}
            />
            {isStreaming ? (
              <button onClick={() => abortRef.current?.abort()} style={{
                width: '34px', height: '34px', borderRadius: '10px', border: 'none',
                background: '#EF4444', color: 'white', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <StopCircle size={14} />
              </button>
            ) : (
              <button onClick={handleSend} disabled={!inputValue.trim()} style={{
                width: '34px', height: '34px', borderRadius: '10px', border: 'none',
                background: inputValue.trim() ? 'linear-gradient(135deg, #3B82F6, #2563EB)' : 'rgba(255,255,255,0.1)',
                color: 'white', cursor: inputValue.trim() ? 'pointer' : 'not-allowed',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Send size={14} />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AICostAdvisor;
