const config = require('../../config/env');

const OLLAMA_URL = config.ai.ollamaUrl;
const DEFAULT_MODEL = config.ai.ollamaModel;

const { spawn } = require('child_process');

let isAutoStarting = false;
const tryAutoStartOllama = () => {
  if (isAutoStarting) return;
  isAutoStarting = true;
  try {
    const proc = spawn('ollama', ['serve'], {
      detached: true,
      stdio: 'ignore',
      windowsHide: true,
      shell: true
    });
    proc.unref();
  } catch (err) {
    console.warn('[Ollama Service] Auto start ollama serve failed:', err.message);
  } finally {
    setTimeout(() => { isAutoStarting = false; }, 8000);
  }
};

/**
 * Check if Ollama is reachable and fetch available models
 */
/**
 * Check if Ollama is reachable and fetch available models
 */
const getStatus = async (allowRetry = true) => {
  try {
    const res = await fetch(`${OLLAMA_URL}/api/tags`, { signal: AbortSignal.timeout(3000) });
    if (!res.ok) return { available: false, models: [], model: null, url: OLLAMA_URL };
    const data = await res.json();
    const models = (data.models || []).map(m => m.name);
    
    // Check if DEFAULT_MODEL is available, or find an alternative qwen model
    let activeModel = null;
    let fallbackModel = null;
    if (models.includes(DEFAULT_MODEL)) {
      activeModel = DEFAULT_MODEL;
    } else {
      const qwen3 = models.find(m => m.toLowerCase().includes('qwen3'));
      const qwen25 = models.find(m => m.toLowerCase().includes('qwen2.5') || m.toLowerCase().includes('qwen2'));
      const anyQwen = models.find(m => m.toLowerCase().includes('qwen'));
      activeModel = qwen3 || anyQwen || (models.length > 0 ? models[0] : null);
      fallbackModel = qwen25 || null;
    }

    if (!fallbackModel) {
      fallbackModel = models.find(m => m !== activeModel && m.toLowerCase().includes('qwen')) || null;
    }

    const hasReadyModel = Boolean(activeModel && models.length > 0);

    return {
      serverRunning: true,
      available: hasReadyModel,
      hasConfiguredModel: models.includes(DEFAULT_MODEL),
      activeModel: activeModel || DEFAULT_MODEL,
      fallbackModel,
      models,
      url: OLLAMA_URL,
    };
  } catch (err) {
    if (allowRetry) {
      tryAutoStartOllama();
    }
    return {
      available: false,
      models: [],
      model: null,
      fallbackModel: null,
      url: OLLAMA_URL,
      error: err.message
    };
  }
};

const isAvailable = async () => {
  const status = await getStatus();
  return status.available;
};

/**
 * Perform a chat request to Ollama, supporting Tool Calling & Streaming
 * @param {Array} messages - Array of message objects { role, content }
 * @param {Array} tools - Array of tool definitions
 * @param {boolean} stream - Whether to stream the response
 * @param {Function} onChunk - Callback for streaming chunks (only used when stream=true)
 * @param {string} modelOverride - Optional model override
 * @param {Function} onThinking - Optional callback for thinking state/chunks
 */
const chat = async (messages, tools = [], stream = false, onChunk = null, modelOverride = null, onThinking = null) => {
  const status = await getStatus();
  const modelToUse = modelOverride || status.activeModel || DEFAULT_MODEL;

  const executeCall = async (modelName) => {
    const payload = {
      model: modelName,
      messages,
      stream,
      options: {
        temperature: 0.6,
        num_ctx: 8192,
        num_predict: 2048,
        top_k: 40,
        top_p: 0.9,
        repeat_penalty: 1.1,
      }
    };

    // Tool calling in Ollama
    if (tools && tools.length > 0 && !stream) {
      payload.tools = tools;
    }

    const controller = new AbortController();
    const callTimeoutMs = config.ai.timeoutMs || 90000;
    const timeout = setTimeout(() => controller.abort(), callTimeoutMs);

    const response = await fetch(`${OLLAMA_URL}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    clearTimeout(timeout);

    if (!response.ok) {
      const errTxt = await response.text();
      throw new Error(`Ollama API error: ${response.status} - ${errTxt}`);
    }

    if (!stream) {
      const data = await response.json();
      return data.message;
    }

    // Handle Streaming with robust think-tag state machine
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let accumulatedMessage = { role: 'assistant', content: '' };
    let isInsideThink = false;
    let thinkingBuffer = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunkStr = decoder.decode(value, { stream: true });
      const lines = chunkStr.split('\n').filter(l => l.trim() !== '');

      for (const line of lines) {
        try {
          const json = JSON.parse(line);
          const msg = json.message;
          
          if (msg) {
            // Check direct thinking field in newer Ollama builds
            if (msg.thinking) {
              thinkingBuffer += msg.thinking;
              if (onThinking && thinkingBuffer.length % 40 === 0) {
                onThinking('HomematchAI đang phân tích yêu cầu...');
              }
            }

            if (msg.content) {
              let chunkText = msg.content;

              // Handle start of think block
              if (chunkText.includes('<think>')) {
                isInsideThink = true;
                const parts = chunkText.split('<think>');
                chunkText = parts[0];
                if (onThinking) onThinking('HomematchAI đang phân tích yêu cầu...');
              }

              // Handle end of think block
              if (isInsideThink) {
                if (chunkText.includes('</think>')) {
                  isInsideThink = false;
                  chunkText = chunkText.split('</think>')[1] || '';
                } else {
                  thinkingBuffer += chunkText;
                  chunkText = ''; // Still thinking, ignore chunk for public display
                }
              }

              chunkText = chunkText.replace(/<\/?think>/g, '');

              if (chunkText) {
                accumulatedMessage.content += chunkText;
                if (onChunk) onChunk(chunkText);
              }
            }
          }
        } catch {
          // ignore parsing error on partial lines
        }
      }
    }

    // If accumulated response is completely empty (e.g. model exhausted tokens in thinking)
    if (!accumulatedMessage.content.trim() && status.fallbackModel && status.fallbackModel !== modelName) {
      console.warn(`[Ollama Service] Model ${modelName} returned empty content, retrying with fallback model ${status.fallbackModel}`);
      return await executeCall(status.fallbackModel);
    }

    return accumulatedMessage;
  };

  try {
    return await executeCall(modelToUse);
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new Error(`Ollama request timed out (${config.ai.timeoutMs / 1000}s)`);
    }
    // If primary failed and fallback exists, attempt one fallback call
    if (status.fallbackModel && status.fallbackModel !== modelToUse) {
      console.warn(`[Ollama Service] Primary model failed (${error.message}), falling back to ${status.fallbackModel}`);
      try {
        return await executeCall(status.fallbackModel);
      } catch (fallbackErr) {
        console.error('Ollama fallback chat also failed:', fallbackErr.message);
        throw fallbackErr;
      }
    }
    console.error('Ollama chat failed:', error.message);
    throw error;
  }
};

module.exports = {
  chat,
  isAvailable,
  getStatus,
  OLLAMA_MODEL: DEFAULT_MODEL,
  OLLAMA_URL,
};
