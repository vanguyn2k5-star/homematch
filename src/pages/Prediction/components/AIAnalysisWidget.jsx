import React, { useState, useCallback, useRef } from 'react';
import { Brain, Send, Sparkles, StopCircle, ChevronDown, ChevronUp, RotateCcw, TrendingUp, MapPin, Building2 } from 'lucide-react';
import { streamChat, checkOllamaStatus, getBestModel } from '../../../services/ollamaService';
import { analyzeRequest, buildAiGroundingContext } from '../../../services/aiService';
import { usePrediction } from '../../../context/PredictionContext';

const LOCATION_NAMES = {
  hcm: 'TP. Hồ Chí Minh',
  hanoi: 'Hà Nội',
  danang: 'Đà Nẵng',
};

const AIAnalysisWidget = () => {
  const { locationId, currentData } = usePrediction();
  const locationName = LOCATION_NAMES[locationId] || locationId;
  const [isExpanded, setIsExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const [analysis, setAnalysis] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [aiAvailable, setAiAvailable] = useState(null);
  const [thinkingText, setThinkingText] = useState('');

  const abortRef = useRef(null);

  const checkAndAnalyze = useCallback(async (prompt) => {
    const status = await checkOllamaStatus();
    setAiAvailable(status.available);

    const model = status.available ? await getBestModel() : null;

    setIsStreaming(true);
    setAnalysis('');
    setThinkingText('');
    abortRef.current = new AbortController();

    const fullPrompt = locationName
      ? `${prompt}\n\nBối cảnh: Người dùng đang xem dữ liệu bất động sản khu vực ${locationName}.`
      : prompt;

    let fullText = '';
    try {
      await streamChat({
        messages: [{ role: 'user', content: fullPrompt }],
        model,
        context: buildAiGroundingContext({
          profile: { intent: 'PREDICT_AREA', location: locationName },
          recommendations: {},
          pageContext: {
            page: 'prediction',
            locationId,
            predictionData: currentData,
          },
        }),
        signal: abortRef.current.signal,
        onToken: (token, accumulated) => {
          fullText = accumulated;
          setAnalysis(accumulated);
        },
        onThinking: (thinking) => {
          setThinkingText(thinking);
        },
        onComplete: (finalText) => {
          setAnalysis(finalText || fullText);
          setIsStreaming(false);
          setThinkingText('');
        },
        onError: () => {
          setAnalysis('❌ Có lỗi xảy ra khi phân tích. Vui lòng thử lại.');
          setIsStreaming(false);
        },
      });
    } catch {
      setIsStreaming(false);
    }
  }, [locationName]);

  const handleQuickAnalysis = (type) => {
    const prompts = {
      trend: `Phân tích xu hướng giá bất động sản tại ${locationName || 'Việt Nam'} trong 1-3 năm tới. Cho biết: 1) Xu hướng tăng/giảm, 2) Lý do, 3) Lời khuyên đầu tư.`,
      potential: `Đánh giá tiềm năng đầu tư bất động sản tại ${locationName || 'Việt Nam'}. Xem xét: 1) Hạ tầng giao thông, 2) Quy hoạch, 3) Dân cư, 4) Giá trị tương lai.`,
      compare: `So sánh giá bất động sản các quận/khu vực tại ${locationName || 'TP.HCM'} và cho biết khu vực nào đáng đầu tư nhất hiện tại với ngân sách 2-5 tỷ.`,
    };
    checkAndAnalyze(prompts[type]);
  };

  const handleCustomQuery = () => {
    if (!query.trim()) return;
    checkAndAnalyze(query.trim());
    setQuery('');
  };

  return (
    <div className="ai-analysis-widget" style={{
      background: 'linear-gradient(135deg, #0F172A, #1E293B)',
      borderRadius: '16px',
      overflow: 'hidden',
      border: '1px solid rgba(255,255,255,0.05)',
    }}>
      {/* Header - Always visible */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '20px 24px',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: 'white',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <Brain size={22} color="white" />
          </div>
          <div style={{ textAlign: 'left' }}>
            <div style={{ fontSize: '15px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
              AI Phân tích thị trường
              <span style={{
                fontSize: '10px',
                padding: '2px 8px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)',
                fontWeight: 600,
              }}>
                <Sparkles size={10} style={{ marginRight: '3px' }} />
                Qwen3
              </span>
            </div>
            <div style={{ fontSize: '12px', color: '#94A3B8', marginTop: '2px' }}>
              Hỏi AI bất cứ điều gì về thị trường bất động sản
            </div>
          </div>
        </div>
        {isExpanded ? <ChevronUp size={18} color="#94A3B8" /> : <ChevronDown size={18} color="#94A3B8" />}
      </button>

      {/* Expanded Content */}
      {isExpanded && (
        <div style={{ padding: '0 24px 24px' }}>
          {/* Quick Analysis Buttons */}
          <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
            <button
              onClick={() => handleQuickAnalysis('trend')}
              disabled={isStreaming}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 16px',
                borderRadius: '10px',
                border: '1px solid rgba(59, 130, 246, 0.3)',
                background: 'rgba(59, 130, 246, 0.1)',
                color: '#60A5FA',
                fontSize: '12px',
                fontWeight: 600,
                cursor: isStreaming ? 'not-allowed' : 'pointer',
                opacity: isStreaming ? 0.5 : 1,
                transition: 'all 0.2s',
              }}
            >
              <TrendingUp size={14} /> Xu hướng giá
            </button>
            <button
              onClick={() => handleQuickAnalysis('potential')}
              disabled={isStreaming}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 16px',
                borderRadius: '10px',
                border: '1px solid rgba(16, 185, 129, 0.3)',
                background: 'rgba(16, 185, 129, 0.1)',
                color: '#34D399',
                fontSize: '12px',
                fontWeight: 600,
                cursor: isStreaming ? 'not-allowed' : 'pointer',
                opacity: isStreaming ? 0.5 : 1,
                transition: 'all 0.2s',
              }}
            >
              <MapPin size={14} /> Tiềm năng khu vực
            </button>
            <button
              onClick={() => handleQuickAnalysis('compare')}
              disabled={isStreaming}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 16px',
                borderRadius: '10px',
                border: '1px solid rgba(245, 158, 11, 0.3)',
                background: 'rgba(245, 158, 11, 0.1)',
                color: '#FBBF24',
                fontSize: '12px',
                fontWeight: 600,
                cursor: isStreaming ? 'not-allowed' : 'pointer',
                opacity: isStreaming ? 0.5 : 1,
                transition: 'all 0.2s',
              }}
            >
              <Building2 size={14} /> So sánh khu vực
            </button>
          </div>

          {/* Custom Query Input */}
          <div style={{
            display: 'flex',
            gap: '8px',
            marginBottom: '16px',
          }}>
            <input
              type="text"
              placeholder="Hỏi AI về thị trường bất động sản..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleCustomQuery()}
              disabled={isStreaming}
              style={{
                flex: 1,
                padding: '10px 16px',
                borderRadius: '10px',
                border: '1px solid rgba(255,255,255,0.1)',
                background: 'rgba(255,255,255,0.05)',
                color: 'white',
                fontSize: '13px',
                outline: 'none',
              }}
            />
            {isStreaming ? (
              <button
                onClick={() => abortRef.current?.abort()}
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  border: 'none',
                  background: 'linear-gradient(135deg, #EF4444, #DC2626)',
                  color: 'white',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <StopCircle size={18} />
              </button>
            ) : (
              <button
                onClick={handleCustomQuery}
                disabled={!query.trim()}
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  border: 'none',
                  background: 'linear-gradient(135deg, #3B82F6, #2563EB)',
                  color: 'white',
                  cursor: query.trim() ? 'pointer' : 'not-allowed',
                  opacity: query.trim() ? 1 : 0.5,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Send size={16} />
              </button>
            )}
          </div>

          {/* Thinking indicator */}
          {isStreaming && thinkingText && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 12px',
              background: 'rgba(139, 92, 246, 0.1)',
              borderRadius: '8px',
              marginBottom: '12px',
              fontSize: '11px',
              color: '#A78BFA',
            }}>
              <Brain size={12} style={{ animation: 'think-pulse 1.5s ease-in-out infinite' }} />
              AI đang suy nghĩ...
            </div>
          )}

          {/* Analysis Result */}
          {analysis && (
            <div style={{
              background: 'rgba(255,255,255,0.03)',
              borderRadius: '12px',
              padding: '16px 20px',
              border: '1px solid rgba(255,255,255,0.06)',
              maxHeight: '400px',
              overflowY: 'auto',
            }}>
              <div style={{
                fontSize: '13px',
                lineHeight: 1.8,
                color: '#CBD5E1',
                whiteSpace: 'pre-line',
                wordBreak: 'break-word',
              }}>
                {analysis}
                {isStreaming && <span className="streaming-cursor" style={{ color: '#3B82F6' }}>▊</span>}
              </div>

              {!isStreaming && analysis && (
                <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', gap: '8px' }}>
                  <button
                    onClick={() => { setAnalysis(''); }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '6px 12px',
                      borderRadius: '8px',
                      border: '1px solid rgba(255,255,255,0.1)',
                      background: 'transparent',
                      color: '#94A3B8',
                      fontSize: '11px',
                      cursor: 'pointer',
                    }}
                  >
                    <RotateCcw size={12} /> Hỏi lại
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AIAnalysisWidget;
