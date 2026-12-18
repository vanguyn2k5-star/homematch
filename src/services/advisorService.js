// ─── AI Advisor Service ──────────────────────────────────────────────────
// Service riêng cho trang AI Home Advisor
// Endpoint: /api/v1/ai/advisor/*
// ─────────────────────────────────────────────────────────────────────────

const BACKEND_BASE_URL = 'http://localhost:5000/api/v1';

const getAuthHeaders = () => {
  const token = localStorage.getItem('token') || localStorage.getItem('access_token') || '';
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  return headers;
};

/**
 * Stream chat với AI Home Advisor (SSE)
 * Hỗ trợ thêm event: proposal, proposal_saved
 */
export const streamAdvisorChat = async ({
  message,
  profile,
  onToken,
  onThinking,
  onToolData,
  onProposal,
  onProposalSaved,
  onComplete,
  onError,
  signal,
}) => {
  try {
    let sessionId = localStorage.getItem('advisor_session_id');
    if (!sessionId) {
      sessionId = 'adv_' + Math.random().toString(36).substring(2, 10);
      localStorage.setItem('advisor_session_id', sessionId);
    }

    const response = await fetch(`${BACKEND_BASE_URL}/ai/advisor/stream`, {
      method: 'POST',
      headers: { ...getAuthHeaders(), 'Accept': 'text/event-stream' },
      body: JSON.stringify({ message, sessionId, profile: profile || {} }),
      signal,
    });

    if (!response.ok) {
      throw new Error(`Advisor stream returned ${response.status}`);
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let visibleResponse = '';
    let proposalData = null;
    let buffer = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const events = buffer.split('\n\n');
      buffer = events.pop() || '';

      for (const event of events) {
        try {
          const rawData = event.replace(/^data:\s*/, '').trim();
          if (!rawData) continue;
          const data = JSON.parse(rawData);

          switch (data.type) {
            case 'thinking':
              if (onThinking) onThinking(data.content);
              break;
            case 'tool_data':
              if (onToolData) onToolData(data.tool, data.data);
              break;
            case 'chunk':
              visibleResponse += data.content;
              if (onToken) onToken(data.content, visibleResponse);
              break;
            case 'proposal':
              proposalData = data.data;
              if (onProposal) onProposal(data.data);
              break;
            case 'proposal_saved':
              if (onProposalSaved) onProposalSaved(data.proposalId);
              break;
            case 'error':
              throw new Error(data.content || 'Lỗi AI Advisor');
            case 'done':
              if (onComplete) onComplete(visibleResponse, proposalData);
              break;
          }
        } catch (parseErr) {
          // Skip malformed chunk
        }
      }
    }

    return { text: visibleResponse, proposal: proposalData };

  } catch (error) {
    if (error.name === 'AbortError') return { text: '', proposal: null };
    console.error('[Advisor Service] Error:', error);
    if (onError) onError(error);
    throw error;
  }
};

/**
 * Reset phiên advisor
 */
export const resetAdvisorSession = () => {
  const newId = 'adv_' + Math.random().toString(36).substring(2, 10);
  localStorage.setItem('advisor_session_id', newId);
  return newId;
};

/**
 * Dự toán chi phí xây dựng
 */
export const estimateConstructionCost = async (params) => {
  try {
    const res = await fetch(`${BACKEND_BASE_URL}/ai/advisor/estimate`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(params),
    });
    return await res.json();
  } catch (err) {
    console.error('[Advisor] Cost estimate error:', err);
    return { canCalculate: false, error: err.message };
  }
};

/**
 * Lấy danh sách phương án đã lưu
 */
export const getMyProposals = async () => {
  try {
    const res = await fetch(`${BACKEND_BASE_URL}/ai/advisor/proposals`, {
      headers: getAuthHeaders(),
    });
    if (!res.ok) return [];
    return await res.json();
  } catch {
    return [];
  }
};

/**
 * Lưu phương án mới
 */
export const saveProposal = async (proposal) => {
  try {
    const sessionId = localStorage.getItem('advisor_session_id') || 'manual';
    const res = await fetch(`${BACKEND_BASE_URL}/ai/advisor/proposals`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ ...proposal, sessionId }),
    });
    return await res.json();
  } catch (err) {
    console.error('[Advisor] Save error:', err);
    return { success: false, error: err.message };
  }
};

export default {
  streamAdvisorChat,
  resetAdvisorSession,
  estimateConstructionCost,
  getMyProposals,
  saveProposal,
};
