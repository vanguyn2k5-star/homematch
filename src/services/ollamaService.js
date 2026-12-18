// ─── HomeMatch AI Service ────────────────────────────────────────────────
// Kết nối trực tiếp qua Backend AI Orchestrator
// Tuân thủ kiến trúc chuẩn: Box chat frontend -> Backend API -> Qwen3/Ollama -> SQL Server
// ─────────────────────────────────────────────────────────────────────────

export const PRIMARY_MODEL = 'qwen3:1.7b';
const BACKEND_BASE_URL = 'http://localhost:5000/api/v1';

/**
 * Kiểm tra trạng thái AI và Ollama qua Backend
 */
export const checkOllamaStatus = async () => {
  try {
    const response = await fetch(`${BACKEND_BASE_URL}/ai/status`, {
      method: 'GET',
      headers: { 'Accept': 'application/json' },
      signal: AbortSignal.timeout(4000)
    });

    if (!response.ok) {
      return { available: true, model: PRIMARY_MODEL, backendConnected: false };
    }

    const data = await response.json();
    return {
      available: true, // Backend orchestrator luôn sẵn sàng phục vụ
      serverRunning: data.serverRunning,
      hasConfiguredModel: data.hasConfiguredModel,
      model: data.activeModel || PRIMARY_MODEL,
      models: data.models || [],
      backendConnected: true
    };
  } catch (err) {
    console.warn('[AI Service] Backend status check error, fallback to ready mode:', err.message);
    return {
      available: true,
      model: PRIMARY_MODEL,
      models: [],
      backendConnected: false
    };
  }
};

export const getBestModel = async () => {
  const status = await checkOllamaStatus();
  return status.model || PRIMARY_MODEL;
};

/**
 * Gửi tin nhắn tới AI Backend và nhận streaming SSE response
 * @param {Object} options
 * @param {Array} options.messages - Lịch sử chat
 * @param {Function} options.onToken - Callback khi nhận token
 * @param {Function} options.onThinking - Callback khi AI đang suy nghĩ / tra cứu
 * @param {Function} options.onToolData - Callback khi nhận dữ liệu từ tool (bất động sản, thiết kế,...)
 * @param {Function} options.onComplete - Callback khi kết thúc phản hồi
 * @param {Function} options.onError - Callback khi xảy ra lỗi
 * @param {AbortSignal} options.signal - AbortSignal để dừng sinh câu trả lời
 * @param {Object} options.context - Ngữ cảnh trang hiện tại
 */
export const streamChat = async ({
  messages,
  onToken,
  onThinking,
  onToolData,
  onComplete,
  onError,
  signal,
  model,
  context,
}) => {
  try {
    const lastUserMessage = messages[messages.length - 1]?.content || '';
    
    // Quản lý sessionId trong localStorage để duy trì ngữ cảnh nhiều lượt
    let sessionId = localStorage.getItem('ai_session_id');
    if (!sessionId) {
      sessionId = 'hm_sess_' + Math.random().toString(36).substring(2, 10);
      localStorage.setItem('ai_session_id', sessionId);
    }

    // Lấy Auth Token nếu người dùng đã đăng nhập
    const authToken = localStorage.getItem('token') || localStorage.getItem('access_token') || '';
    const headers = {
      'Content-Type': 'application/json',
      'Accept': 'text/event-stream',
    };
    if (authToken) {
      headers['Authorization'] = `Bearer ${authToken}`;
    }

    // Tích hợp ngữ cảnh trang và lộ trình
    const contextPayload = {
      ...(typeof context === 'object' ? context : {}),
      route: window.location.pathname,
      timestamp: Date.now()
    };

    const response = await fetch(`${BACKEND_BASE_URL}/ai/stream`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        message: lastUserMessage,
        sessionId,
        contextData: contextPayload,
      }),
      signal,
    });

    if (!response.ok) {
      throw new Error(`Backend AI stream returned ${response.status}`);
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let visibleResponse = '';
    let buffer = '';
    let isCompleted = false;

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const events = buffer.split('\n\n');
      // Keep any trailing incomplete event in buffer
      buffer = events.pop() || '';

      for (const event of events) {
        try {
          const rawData = event.replace(/^data:\s*/, '').trim();
          if (!rawData) continue;
          const data = JSON.parse(rawData);

          if (data.type === 'thinking') {
            if (onThinking) onThinking(data.content);
          } else if (data.type === 'tool_data') {
            if (onToolData) onToolData(data.tool, data.data);
          } else if (data.type === 'chunk') {
            visibleResponse += data.content;
            if (onToken) onToken(data.content, visibleResponse);
          } else if (data.type === 'error') {
            throw new Error(data.content || 'Lỗi xử lý AI');
          } else if (data.type === 'done') {
            isCompleted = true;
            if (onComplete) onComplete(visibleResponse, { model: model || PRIMARY_MODEL });
          }
        } catch (parseErr) {
          // Skip malformed chunk
        }
      }
    }

    if (!isCompleted && onComplete && visibleResponse) {
      onComplete(visibleResponse, { model: model || PRIMARY_MODEL });
    }

    return visibleResponse;

  } catch (error) {
    if (error.name === 'AbortError') {
      console.log('[AI Chat] Request aborted by user.');
      return '';
    }
    console.error('[AI Chat] Stream error:', error);
    if (onError) onError(error);
    throw error;
  }
};

/**
 * Reset cuộc trò chuyện và tạo session mới
 */
export const resetAiSession = () => {
  const newSessionId = 'hm_sess_' + Math.random().toString(36).substring(2, 10);
  localStorage.setItem('ai_session_id', newSessionId);
  return newSessionId;
};

/**
 * Trích xuất Intent và Entities (Backward compatibility cho AIHomeAdvisor)
 */
export const extractIntentAndEntitiesWithAI = async (userMessage, chatHistory = [], currentProfile, pageContext) => {
  return null; // Fallback an toàn về Regex trong aiService
};

/**
 * Non-streaming chat (Backward compatibility)
 */
export const chatWithOllama = async (userMessage, chatHistory = [], model) => {
  try {
    const res = await fetch(`${BACKEND_BASE_URL}/ai/stream`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: userMessage,
        sessionId: 'static_' + Date.now()
      })
    });
    if (res.ok) {
      const text = await res.text();
      return { content: text, model: PRIMARY_MODEL };
    }
  } catch {}
  return { content: '', model: PRIMARY_MODEL };
};

/**
 * Phân tích AI ngữ cảnh (Backward compatibility)
 */
export const analyzeWithAI = async (prompt, context = {}) => {
  return chatWithOllama(prompt);
};

export default {
  PRIMARY_MODEL,
  checkOllamaStatus,
  getBestModel,
  streamChat,
  resetAiSession,
  extractIntentAndEntitiesWithAI,
  chatWithOllama,
  analyzeWithAI
};
