const { handleChatStream } = require('./ai.orchestrator');
const { handleAdvisorStream, getUserProposals, calculateConstructionCost, saveProposal } = require('./ai.advisor');
const ollamaService = require('../../integrations/ollama/ollama.service');

// ─── Box Chat Widget: Stream ────────────────────────────────────────────
const streamChat = async (req, res, next) => {
  try {
    const { message, sessionId, contextData } = req.body;
    const actualSessionId = sessionId || req.ip || 'anonymous';
    
    if (!message || !message.trim()) {
      return res.status(400).json({ message: 'Vui lòng nhập tin nhắn' });
    }

    // Set headers for Server-Sent Events (SSE)
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders();

    // Authenticated user if available (from optional auth middleware)
    const userContext = req.user || null;

    // Call orchestrator
    await handleChatStream(actualSessionId, message.trim(), contextData || {}, userContext, res);
    
  } catch (error) {
    console.error('Controller Error in streamChat:', error);
    if (!res.headersSent) {
      next(error);
    } else {
      res.write(`data: ${JSON.stringify({ type: 'error', content: 'Lỗi máy chủ nội bộ' })}\n\n`);
      res.end();
    }
  }
};

// ─── AI Home Advisor: Stream ────────────────────────────────────────────
const streamAdvisor = async (req, res, next) => {
  try {
    const { message, sessionId, profile } = req.body;
    const actualSessionId = sessionId || req.ip || 'advisor-anon';
    
    if (!message || !message.trim()) {
      return res.status(400).json({ message: 'Vui lòng nhập tin nhắn' });
    }

    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders();

    const userContext = req.user || null;

    await handleAdvisorStream(actualSessionId, message.trim(), profile || {}, userContext, res);
    
  } catch (error) {
    console.error('Controller Error in streamAdvisor:', error);
    if (!res.headersSent) {
      next(error);
    } else {
      res.write(`data: ${JSON.stringify({ type: 'error', content: 'Lỗi máy chủ nội bộ' })}\n\n`);
      res.end();
    }
  }
};

// ─── AI Status ──────────────────────────────────────────────────────────
const getAiStatus = async (req, res) => {
  try {
    const status = await ollamaService.getStatus();
    res.json(status);
  } catch (error) {
    res.status(500).json({
      available: false,
      error: error.message
    });
  }
};

// ─── Cost Estimate ──────────────────────────────────────────────────────
const estimateCost = async (req, res) => {
  try {
    const { landArea, buildArea, floors, style, finishLevel } = req.body;
    const result = calculateConstructionCost({ landArea, buildArea, floors, style, finishLevel });
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ─── Get My Proposals ───────────────────────────────────────────────────
const getMyProposals = async (req, res) => {
  try {
    const currentUserId = req.user?.id || req.user?.userId || req.user?.UserId;
    if (!currentUserId) {
      return res.status(401).json({ message: 'Vui lòng đăng nhập' });
    }
    const proposals = await getUserProposals(currentUserId);
    res.json(proposals);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ─── Save Proposal ──────────────────────────────────────────────────────
const createProposal = async (req, res) => {
  try {
    const currentUserId = req.user?.id || req.user?.userId || req.user?.UserId;
    if (!currentUserId) {
      return res.status(401).json({ message: 'Vui lòng đăng nhập để lưu phương án' });
    }
    const proposal = req.body;
    const sessionId = req.body.sessionId || 'manual';
    const saved = await saveProposal(proposal, currentUserId, sessionId);
    res.json({ success: true, proposal: saved });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getAiAdminStats = async (req, res, next) => {
  try {
    if (req.user?.Role !== 'Admin') return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const { getDb } = require('../../config/database');
    const pool = await getDb();
    
    const countRes = await pool.request().query("SELECT COUNT(*) as total FROM AILogs");
    const todayRes = await pool.request().query("SELECT COUNT(*) as today FROM AILogs WHERE CAST(CreatedAt AS DATE) = CAST(GETDATE() AS DATE)");
    
    const logsRes = await pool.request().query(`
      SELECT TOP 20 l.*, u.FullName as UserName, u.Email as UserEmail
      FROM AILogs l
      LEFT JOIN Users u ON l.UserId = u.UserId
      ORDER BY l.CreatedAt DESC
    `);
    
    let ollamaStatus = { available: false, model: 'llama3' };
    try {
      ollamaStatus = await ollamaService.getStatus();
    } catch (e) {}

    res.json({
      status: 'success',
      data: {
        totalRequests: countRes.recordset[0].total,
        todayRequests: todayRes.recordset[0].today,
        ollamaStatus,
        recentLogs: logsRes.recordset
      }
    });
  } catch (error) { next(error); }
};

const getAiPredictionsAdmin = async (req, res, next) => {
  try {
    if (req.user?.Role !== 'Admin') return res.status(403).json({ status: 'error', message: 'Forbidden' });
    const { getDb } = require('../../config/database');
    const pool = await getDb();
    
    const proposalsRes = await pool.request().query(`
      SELECT p.*, u.FullName as CustomerName, u.Email, u.Phone
      FROM HouseProposals p
      LEFT JOIN Users u ON p.UserId = u.UserId
      ORDER BY p.CreatedAt DESC
    `);

    res.json({
      status: 'success',
      data: proposalsRes.recordset
    });
  } catch (error) { next(error); }
};

module.exports = {
  streamChat,
  streamAdvisor,
  getAiStatus,
  estimateCost,
  getMyProposals,
  createProposal,
  getAiAdminStats,
  getAiPredictionsAdmin
};

