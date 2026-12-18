/**
 * AI Advisor Module — House Generator + Smart Parameter Engine
 * Chuyên xử lý cho trang AI Home Advisor (không phải box chat widget)
 * 
 * Chức năng:
 * 1. Phân tích nhu cầu nhà ở từ hội thoại tự nhiên
 * 2. Tạo phương án nhà ở có cấu trúc (House Proposal)
 * 3. Smart Parameter Engine — đề xuất thông số hợp lý
 * 4. Dự toán chi phí sơ bộ
 * 5. Đối chiếu BĐS và thiết kế thực tế
 * 6. Lưu/quản lý phương án
 */

const { getPool, getDb, sql } = require('../../config/database');
const ollamaService = require('../../integrations/ollama/ollama.service');
const { TOOLS: BASE_TOOLS, executeTool } = require('./ai.tools');
const { getRelevantKnowledge } = require('./ai.knowledge');

// ─── ĐƠN GIÁ XÂY DỰNG THAM KHẢO (VNĐ/m² sàn) ─────────────────────
const COST_REFERENCE = {
  foundation_coefficient: 0.4,  // 40% diện tích sàn tầng 1
  roof_coefficient: 0.4,        // 40% diện tích sàn tầng trên cùng
  rough: { min: 3800000, max: 5000000, avg: 4200000 },        // Phần thô
  turnkey_basic: { min: 6000000, max: 7500000, avg: 6800000 }, // Trọn gói cơ bản
  turnkey_mid: { min: 7500000, max: 10000000, avg: 8500000 },  // Trọn gói khá
  turnkey_high: { min: 10000000, max: 15000000, avg: 12000000 }, // Cao cấp
  furniture_basic: { min: 80000000, max: 150000000 },
  furniture_mid: { min: 150000000, max: 300000000 },
  furniture_high: { min: 300000000, max: 600000000 },
  design_fee_percent: 0.03, // 3% tổng chi phí xây dựng
};

// ─── CALCULATE CONSTRUCTION COST ────────────────────────────────────────
const calculateConstructionCost = (params) => {
  const {
    landArea = 0,
    buildArea = 0,
    floors = 1,
    style = 'modern',
    finishLevel = 'turnkey_basic' // rough, turnkey_basic, turnkey_mid, turnkey_high
  } = params;

  const effectiveBuildArea = buildArea || landArea * 0.7; // Mật độ xây dựng ~70%
  if (!effectiveBuildArea || effectiveBuildArea <= 0) {
    return { error: 'Chưa có diện tích xây dựng để tính toán', canCalculate: false };
  }

  // Tổng diện tích sàn
  const totalFloorArea = effectiveBuildArea * floors;
  
  // Diện tích quy đổi (bao gồm móng và mái)
  const foundationArea = effectiveBuildArea * COST_REFERENCE.foundation_coefficient;
  const roofArea = effectiveBuildArea * COST_REFERENCE.roof_coefficient;
  const totalConstructionArea = totalFloorArea + foundationArea + roofArea;

  const costRange = COST_REFERENCE[finishLevel] || COST_REFERENCE.turnkey_basic;
  
  // Hệ số phong cách
  const styleMultiplier = {
    'modern': 1.0, 'minimal': 0.95, 'classic': 1.15, 
    'japandi': 1.05, 'indochine': 1.1
  }[style?.toLowerCase()] || 1.0;

  const minCost = Math.round(totalConstructionArea * costRange.min * styleMultiplier);
  const maxCost = Math.round(totalConstructionArea * costRange.max * styleMultiplier);
  const avgCost = Math.round(totalConstructionArea * costRange.avg * styleMultiplier);

  return {
    canCalculate: true,
    buildArea: effectiveBuildArea,
    totalFloorArea,
    totalConstructionArea: Math.round(totalConstructionArea),
    unitPrice: costRange,
    finishLevel,
    styleMultiplier,
    estimated: { min: minCost, max: maxCost, avg: avgCost },
    breakdown: {
      construction: { min: minCost, max: maxCost, label: 'Chi phí xây dựng' },
      designFee: { 
        estimated: Math.round(avgCost * COST_REFERENCE.design_fee_percent), 
        label: 'Phí thiết kế (ước tính 3%)' 
      },
      notIncluded: ['Chi phí giấy phép xây dựng', 'Chi phí san lấp mặt bằng', 'Chi phí kết nối hạ tầng', 'Thuế và phí pháp lý']
    },
    assumptions: [
      `Diện tích xây dựng: ${effectiveBuildArea}m² (${floors > 1 ? `${floors} tầng` : '1 tầng'})`,
      `Tổng diện tích sàn: ${totalFloorArea}m²`,
      `Diện tích quy đổi (gồm móng + mái): ${Math.round(totalConstructionArea)}m²`,
      `Đơn giá ${finishLevel === 'rough' ? 'phần thô' : 'trọn gói'}: ${(costRange.min/1e6).toFixed(1)}-${(costRange.max/1e6).toFixed(1)} triệu/m²`,
      `Hệ số phong cách ${style}: x${styleMultiplier}`,
      'Đây là ước tính sơ bộ, không phải báo giá chính thức'
    ]
  };
};

// ─── SMART PARAMETER ENGINE ─────────────────────────────────────────────
const suggestParameters = (userRequirements) => {
  const {
    familySize, bedrooms, budget, landArea, floors, style, goal
  } = userRequirements;

  const suggestions = {};
  const explanations = {};

  // Đề xuất số phòng ngủ từ quy mô gia đình
  if (!bedrooms && familySize) {
    const size = parseInt(familySize) || 4;
    suggestions.bedrooms = size <= 2 ? 2 : size <= 4 ? 3 : size <= 6 ? 4 : 5;
    explanations.bedrooms = `Đề xuất ${suggestions.bedrooms} phòng ngủ cho gia đình ${size} người (mỗi cặp/1 phòng + phòng trẻ em riêng nếu có)`;
  }

  // Đề xuất số tầng
  if (!floors && landArea) {
    const area = parseFloat(landArea);
    if (area <= 40) {
      suggestions.floors = 4;
      explanations.floors = `Đất ${area}m² khá nhỏ, đề xuất 4 tầng để đảm bảo diện tích sử dụng`;
    } else if (area <= 70) {
      suggestions.floors = 3;
      explanations.floors = `Đất ${area}m², đề xuất 3 tầng để cân bằng diện tích và chi phí`;
    } else if (area <= 120) {
      suggestions.floors = 2;
      explanations.floors = `Đất ${area}m² khá rộng, 2 tầng đủ thoải mái cho gia đình`;
    } else {
      suggestions.floors = 1;
      explanations.floors = `Đất ${area}m² rộng, có thể xây 1 tầng biệt thự sân vườn`;
    }
  }

  // Đề xuất số WC
  const numBed = bedrooms || suggestions.bedrooms || 3;
  if (!userRequirements.bathrooms) {
    suggestions.bathrooms = Math.max(2, Math.ceil(numBed * 0.7));
    explanations.bathrooms = `Đề xuất ${suggestions.bathrooms} phòng vệ sinh cho ${numBed} phòng ngủ (tỷ lệ ~70%)`;
  }

  // Đề xuất phong cách
  if (!style) {
    suggestions.style = 'Modern';
    explanations.style = 'Phong cách Hiện đại (Modern) được ưa chuộng nhất hiện nay, chi phí hợp lý và tiết kiệm diện tích';
  }

  // Đề xuất diện tích đất nếu chỉ có ngân sách
  if (!landArea && budget && (goal === 'BUILD_HOUSE' || goal === 'BUY_LAND')) {
    const budgetVal = parseFloat(budget);
    if (budgetVal > 0) {
      // Ước tính giá đất trung bình TPHCM: ~100tr/m² (vùng ven), ~200tr/m² (nội thành)
      const landBudget = budgetVal * 0.4; // 40% ngân sách cho đất
      suggestions.estimatedLandBudget = landBudget;
      explanations.landBudget = `Nếu ngân sách tổng ${(budgetVal/1e9).toFixed(1)} tỷ, phần đất nên chiếm khoảng 40% (~${(landBudget/1e9).toFixed(1)} tỷ). Tuy nhiên giá đất phụ thuộc rất nhiều vào vị trí cụ thể.`;
    }
  }

  return { suggestions, explanations };
};

// ─── DEFAULT ROOM LAYOUT GENERATOR ──────────────────────────────────────
const generateDefaultRooms = (params) => {
  const { floors = 2, bedrooms = 3, bathrooms = 2, buildArea = 70 } = params;
  const rooms = [];
  const floorArea = buildArea;

  // Tầng 1: Phòng khách + Bếp + WC khách + Garage
  rooms.push(
    { name: 'Phòng khách', floor: 1, area: Math.round(floorArea * 0.3), source: 'ai_suggested' },
    { name: 'Bếp + Phòng ăn', floor: 1, area: Math.round(floorArea * 0.25), source: 'ai_suggested' },
    { name: 'WC khách', floor: 1, area: 4, source: 'ai_suggested' },
    { name: 'Chỗ để xe', floor: 1, area: Math.round(floorArea * 0.2), source: 'ai_suggested' },
  );

  // Phân bổ phòng ngủ vào các tầng trên
  let bedroomsLeft = bedrooms;
  let bathroomsLeft = Math.max(0, bathrooms - 1); // -1 cho WC khách tầng 1

  for (let f = 2; f <= floors && bedroomsLeft > 0; f++) {
    const bedsThisFloor = Math.min(bedroomsLeft, 2);
    for (let b = 0; b < bedsThisFloor; b++) {
      const isMaster = (f === 2 && b === 0);
      rooms.push({
        name: isMaster ? 'Phòng ngủ Master' : `Phòng ngủ ${bedrooms - bedroomsLeft + b + 1}`,
        floor: f,
        area: isMaster ? Math.round(floorArea * 0.35) : Math.round(floorArea * 0.25),
        source: 'ai_suggested'
      });
    }
    bedroomsLeft -= bedsThisFloor;

    if (bathroomsLeft > 0) {
      rooms.push({
        name: `WC tầng ${f}`,
        floor: f,
        area: 5,
        source: 'ai_suggested'
      });
      bathroomsLeft--;
    }
  }

  // Tầng thượng/sân thượng
  if (floors >= 2) {
    rooms.push({ name: 'Sân thượng / Ban công', floor: floors, area: Math.round(floorArea * 0.3), source: 'ai_suggested' });
  }

  return rooms;
};

// ─── SYSTEM PROMPT CHO HOME ADVISOR MODE ────────────────────────────────
const ADVISOR_SYSTEM_PROMPT = (extraKnowledge = '', userContext = null, currentProfile = null) => {
  let prompt = `Bạn là HomeMatch AI Home Advisor — trợ lý tư vấn nhà ở thông minh và lập phương án nhà chuyên sâu.

MỤC TIÊU CHÍNH:
Giúp người dùng đi từ nhu cầu ban đầu đến một phương án nhà ở cụ thể, có thông số, giải thích và bước tiếp theo khả thi.

BẠN KHÔNG CHỈ LÀ CHATBOT TÌM KIẾM. Bạn là trợ lý lập phương án nhà ở có khả năng:
1. Hiểu nhu cầu từ hội thoại tự nhiên
2. Đề xuất thông số phù hợp khi thiếu thông tin
3. Tạo phương án nhà ở có cấu trúc
4. Dự toán chi phí sơ bộ
5. Tìm BĐS và thiết kế phù hợp
6. Giải thích mọi quyết định và cho phép chỉnh sửa

QUY TẮC QUAN TRỌNG:
- Khi người dùng mô tả nhu cầu: PHÂN TÍCH xem đã đủ dữ liệu chưa, HỎI THÊM thông tin quan trọng còn thiếu
- Khi đủ thông tin: TẠO PHƯƠNG ÁN có cấu trúc (dùng format JSON đặc biệt bên dưới)
- PHÂN BIỆT RÕ: thông tin user cung cấp vs AI đề xuất vs tính toán từ công thức
- KHÔNG bịa giá cả, địa chỉ BĐS, mã thiết kế
- KHÔNG tuyên bố tạo bản vẽ kỹ thuật - bạn chỉ tạo phương án bằng thông số
- Khi dự toán: dùng khoảng giá, ghi rõ giả định, KHÔNG khẳng định là báo giá chính thức
- Khi thay đổi 1 thông số: GIỮ NGUYÊN các thông số không bị ảnh hưởng
- Có thể đề xuất 2-3 phương án khác biệt nếu phù hợp

ĐỊNH DẠNG PHƯƠNG ÁN:
Khi tạo hoặc cập nhật phương án, hãy trả về khối JSON đặc biệt bọc trong tag :::proposal::: như sau:

:::proposal:::
{
  "title": "Tên phương án",
  "goal": "BUILD_HOUSE",
  "familySize": 4,
  "style": "Modern",
  "location": "TP. Hồ Chí Minh",
  "landArea": 100,
  "buildArea": 70,
  "floors": 3,
  "bedrooms": 3,
  "bathrooms": 2,
  "userBudget": 2000000000,
  "finishLevel": "turnkey_basic",
  "rooms": [
    {"name": "Phòng khách", "floor": 1, "area": 25},
    {"name": "Bếp + Phòng ăn", "floor": 1, "area": 20},
    {"name": "Phòng ngủ Master", "floor": 2, "area": 20}
  ],
  "requirements": {
    "parking": true,
    "garden": false,
    "homeOffice": false,
    "elderlyFriendly": false
  },
  "advantages": ["Tối ưu ngân sách", "Phù hợp gia đình nhỏ"],
  "limitations": ["Diện tích phòng khách hạn chế do đất nhỏ"],
  "assumptions": ["Giá đất chưa tính", "Đơn giá trọn gói cơ bản 6-7.5tr/m²"],
  "warnings": ["Cần kiểm tra quy hoạch khu vực trước khi xây"],
  "nextActions": ["Xác nhận diện tích đất", "Chọn khu vực cụ thể", "Tìm mẫu thiết kế tương ứng"]
}
:::end_proposal:::

Sau khối JSON, hãy viết giải thích bằng văn bản tự nhiên cho người dùng hiểu lý do và có thể yêu cầu chỉnh sửa.

KHÔNG tạo phương án nếu chưa biết ít nhất 2 trong 4 thông tin: mục tiêu, ngân sách, quy mô gia đình, diện tích. Hãy hỏi thêm.

ĐƠN GIÁ THAM KHẢO (VNĐ/m² sàn quy đổi):
- Xây thô + nhân công: 3.800.000 – 5.000.000/m²
- Trọn gói cơ bản: 6.000.000 – 7.500.000/m²
- Trọn gói khá: 7.500.000 – 10.000.000/m²
- Trọn gói cao cấp: 10.000.000 – 15.000.000/m²
- Hệ số móng: +40% diện tích tầng 1
- Hệ số mái: +40% diện tích tầng trên cùng

Khi nhắc đến BĐS, thiết kế hoặc trang nội bộ: dùng markdown link [Tên](/đường-dẫn).
`;

  if (userContext?.name) {
    prompt += `\nNGƯỜI DÙNG: ${userContext.name} (${userContext.email || 'Đã xác thực'}), Vai trò: ${userContext.role || 'User'}.\n`;
  }

  if (currentProfile) {
    prompt += `\nHỒ SƠ NHU CẦU HIỆN TẠI CỦA NGƯỜI DÙNG:\n${JSON.stringify(currentProfile, null, 2)}\n`;
  }

  if (extraKnowledge) {
    prompt += `\nKIẾN THỨC HOMEMATCH:\n${extraKnowledge}\n`;
  }

  return prompt;
};

// ─── PARSE PROPOSAL FROM AI RESPONSE ────────────────────────────────────
const parseProposalFromResponse = (text) => {
  const proposalMatch = text.match(/:::proposal:::\s*([\s\S]*?)\s*:::end_proposal:::/);
  if (!proposalMatch) return null;

  try {
    const proposal = JSON.parse(proposalMatch[1]);
    // Tính toán chi phí nếu có đủ thông số
    if (proposal.buildArea || proposal.landArea) {
      const costResult = calculateConstructionCost({
        landArea: proposal.landArea,
        buildArea: proposal.buildArea,
        floors: proposal.floors || 1,
        style: proposal.style || 'modern',
        finishLevel: proposal.finishLevel || 'turnkey_basic'
      });
      if (costResult.canCalculate) {
        proposal.costEstimate = costResult;
      }
    }

    // Tạo rooms mặc định nếu AI không cung cấp
    if (!proposal.rooms || proposal.rooms.length === 0) {
      proposal.rooms = generateDefaultRooms({
        floors: proposal.floors || 2,
        bedrooms: proposal.bedrooms || 3,
        bathrooms: proposal.bathrooms || 2,
        buildArea: proposal.buildArea || (proposal.landArea ? proposal.landArea * 0.7 : 70)
      });
    }

    return proposal;
  } catch (e) {
    console.error('[Advisor] Failed to parse proposal JSON:', e.message);
    return null;
  }
};

// ─── STRIP PROPOSAL TAGS FROM DISPLAY TEXT ───────────────────────────────
const stripProposalTags = (text) => {
  return text.replace(/:::proposal:::[\s\S]*?:::end_proposal:::/g, '').trim();
};

// ─── SAVE PROPOSAL TO DATABASE ──────────────────────────────────────────
const saveProposal = async (proposal, userId, sessionId) => {
  const pool = (await getDb()) || getPool();
  if (!pool) throw new Error('Database not connected');

  const req = pool.request();
  req.input('userId', sql.Int, userId || null);
  req.input('sessionId', sql.NVarChar(255), sessionId);
  req.input('title', sql.NVarChar(255), proposal.title || 'Phương án mới');
  req.input('goal', sql.NVarChar(100), proposal.goal || 'BUILD_HOUSE');
  req.input('status', sql.NVarChar(50), userId ? 'Saved' : 'Draft');
  req.input('userReq', sql.NVarChar(sql.MAX), JSON.stringify(proposal.requirements || {}));
  req.input('sugParams', sql.NVarChar(sql.MAX), JSON.stringify(proposal.suggestedParams || {}));
  req.input('rooms', sql.NVarChar(sql.MAX), JSON.stringify(proposal.rooms || []));
  req.input('landArea', sql.Decimal(10,2), proposal.landArea || null);
  req.input('buildArea', sql.Decimal(10,2), proposal.buildArea || null);
  req.input('totalFloorArea', sql.Decimal(10,2), proposal.costEstimate?.totalFloorArea || null);
  req.input('floors', sql.Int, proposal.floors || null);
  req.input('bedrooms', sql.Int, proposal.bedrooms || null);
  req.input('bathrooms', sql.Int, proposal.bathrooms || null);
  req.input('userBudget', sql.Decimal(18,2), proposal.userBudget || null);
  req.input('estimatedCost', sql.Decimal(18,2), proposal.costEstimate?.estimated?.avg || null);
  req.input('budgetBreakdown', sql.NVarChar(sql.MAX), JSON.stringify(proposal.costEstimate?.breakdown || {}));
  req.input('archStyle', sql.NVarChar(100), proposal.style || null);
  req.input('location', sql.NVarChar(255), proposal.location || null);
  req.input('familySize', sql.Int, proposal.familySize || null);
  req.input('explanation', sql.NVarChar(sql.MAX), proposal.explanation || null);
  req.input('advantages', sql.NVarChar(sql.MAX), JSON.stringify(proposal.advantages || []));
  req.input('limitations', sql.NVarChar(sql.MAX), JSON.stringify(proposal.limitations || []));
  req.input('assumptions', sql.NVarChar(sql.MAX), JSON.stringify(proposal.assumptions || []));
  req.input('warnings', sql.NVarChar(sql.MAX), JSON.stringify(proposal.warnings || []));
  req.input('nextActions', sql.NVarChar(sql.MAX), JSON.stringify(proposal.nextActions || []));

  const result = await req.query(`
    INSERT INTO HouseProposals 
    (UserId, SessionId, Title, Goal, Status, UserRequirements, SuggestedParams, Rooms,
     LandArea, BuildArea, TotalFloorArea, Floors, Bedrooms, Bathrooms,
     UserBudget, EstimatedCost, BudgetBreakdown, ArchStyle, Location, FamilySize,
     Explanation, Advantages, Limitations, Assumptions, Warnings, NextActions)
    OUTPUT INSERTED.*
    VALUES (@userId, @sessionId, @title, @goal, @status, @userReq, @sugParams, @rooms,
            @landArea, @buildArea, @totalFloorArea, @floors, @bedrooms, @bathrooms,
            @userBudget, @estimatedCost, @budgetBreakdown, @archStyle, @location, @familySize,
            @explanation, @advantages, @limitations, @assumptions, @warnings, @nextActions)
  `);

  return result.recordset[0];
};

// ─── GET USER PROPOSALS ─────────────────────────────────────────────────
const getUserProposals = async (userId) => {
  const pool = (await getDb()) || getPool();
  if (!pool) return [];
  const result = await pool.request()
    .input('userId', sql.Int, userId)
    .query(`SELECT * FROM HouseProposals WHERE UserId = @userId AND Status != 'Archived' ORDER BY UpdatedAt DESC`);
  return result.recordset;
};

// ─── ADVISOR CHAT STREAM HANDLER ────────────────────────────────────────
const handleAdvisorStream = async (sessionId, userMessage, profileData, userContext, res) => {
  try {
    // 1. RAG knowledge
    const knowledge = getRelevantKnowledge(userMessage);

    // 2. Smart Parameter Engine — pre-analyze
    let paramSuggestions = null;
    if (profileData && Object.keys(profileData).length > 0) {
      paramSuggestions = suggestParameters(profileData);
    }

    // 3. Build system prompt
    const systemPrompt = ADVISOR_SYSTEM_PROMPT(knowledge, userContext, profileData);

    // 4. Build message history
    const messages = [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userMessage }
    ];

    // Include parameter suggestions as context
    if (paramSuggestions && Object.keys(paramSuggestions.suggestions).length > 0) {
      messages.splice(1, 0, {
        role: 'system',
        content: `THÔNG SỐ ĐỀ XUẤT TỪ SMART PARAMETER ENGINE:\n${JSON.stringify(paramSuggestions, null, 2)}\nHãy tham khảo khi tạo phương án, nhưng vẫn ưu tiên yêu cầu trực tiếp của người dùng.`
      });
    }

    // 5. Check Ollama availability
    const ollamaStatus = await ollamaService.getStatus();

    if (!ollamaStatus.available) {
      // Smart fallback: generate proposal from parameters directly
      return await handleAdvisorFallback(userMessage, profileData, paramSuggestions, res, userContext, sessionId);
    }

    // 6. Ollama first pass with tools
    res.write(`data: ${JSON.stringify({ type: 'thinking', content: 'AI đang phân tích nhu cầu nhà ở...' })}\n\n`);

    let responseMessage;
    try {
      responseMessage = await ollamaService.chat(messages, BASE_TOOLS, false);
    } catch (err) {
      console.warn('[Advisor] Ollama error, using fallback:', err.message);
      return await handleAdvisorFallback(userMessage, profileData, paramSuggestions, res, userContext, sessionId);
    }

    messages.push(responseMessage);

    // 7. Handle tool calls
    if (responseMessage.tool_calls?.length > 0) {
      for (const toolCall of responseMessage.tool_calls) {
        const { name, arguments: args } = toolCall.function;
        res.write(`data: ${JSON.stringify({ type: 'thinking', content: `Đang tra cứu dữ liệu ${name}...` })}\n\n`);

        try {
          const toolResult = await executeTool(name, args, { user: userContext, sessionId });
          if (toolResult.status === 'success' && toolResult.data) {
            res.write(`data: ${JSON.stringify({ type: 'tool_data', tool: name, data: toolResult.data })}\n\n`);
          }
          messages.push({ role: 'tool', content: JSON.stringify(toolResult), name });
        } catch (toolErr) {
          messages.push({ role: 'tool', content: JSON.stringify({ status: 'error', message: toolErr.message }), name });
        }
      }

      // Second pass: streaming with tool results
      try {
        let fullText = '';
        await ollamaService.chat(messages, [], true, (chunk) => {
          fullText += chunk;
          res.write(`data: ${JSON.stringify({ type: 'chunk', content: chunk })}\n\n`);
        });

        // Check for proposal in response
        const proposal = parseProposalFromResponse(fullText);
        if (proposal) {
          // Calculate cost
          if (proposal.buildArea || proposal.landArea) {
            proposal.costEstimate = calculateConstructionCost({
              landArea: proposal.landArea,
              buildArea: proposal.buildArea,
              floors: proposal.floors,
              style: proposal.style,
              finishLevel: proposal.finishLevel
            });
          }
          res.write(`data: ${JSON.stringify({ type: 'proposal', data: proposal })}\n\n`);

          // Auto-save if user is logged in
          if (userContext?.userId) {
            try {
              const saved = await saveProposal(proposal, userContext.userId, sessionId);
              res.write(`data: ${JSON.stringify({ type: 'proposal_saved', proposalId: saved.ProposalId })}\n\n`);
            } catch (saveErr) {
              console.error('[Advisor] Save proposal error:', saveErr.message);
            }
          }
        }
      } catch (streamErr) {
        res.write(`data: ${JSON.stringify({ type: 'chunk', content: 'Đã xử lý xong. Bạn có thể xem gợi ý ở trên.' })}\n\n`);
      }
    } else {
      // No tools needed — stream response directly
      let fullText = responseMessage.content || '';
      fullText = fullText.replace(/<think>[\s\S]*?<\/think>/g, '').trim();

      if (fullText) {
        // Check for proposal
        const proposal = parseProposalFromResponse(fullText);
        const displayText = stripProposalTags(fullText);

        // Stream display text
        const words = displayText.split(/( |\n)/);
        for (const word of words) {
          if (word) {
            res.write(`data: ${JSON.stringify({ type: 'chunk', content: word })}\n\n`);
            await new Promise(r => setTimeout(r, 12));
          }
        }

        // Send proposal data separately
        if (proposal) {
          res.write(`data: ${JSON.stringify({ type: 'proposal', data: proposal })}\n\n`);
          if (userContext?.userId) {
            try {
              const saved = await saveProposal(proposal, userContext.userId, sessionId);
              res.write(`data: ${JSON.stringify({ type: 'proposal_saved', proposalId: saved.ProposalId })}\n\n`);
            } catch {}
          }
        }
      } else {
        res.write(`data: ${JSON.stringify({ type: 'chunk', content: 'Bạn có thể cho mình biết thêm về nhu cầu nhà ở? Ví dụ: ngân sách, số phòng, khu vực mong muốn?' })}\n\n`);
      }
    }

    res.write(`data: ${JSON.stringify({ type: 'done' })}\n\n`);
    res.end();

  } catch (error) {
    console.error('[Advisor Fatal]:', error);
    try {
      await handleAdvisorFallback(userMessage, profileData, null, res, userContext, sessionId);
    } catch {
      res.write(`data: ${JSON.stringify({ type: 'chunk', content: 'Hệ thống đang bận. Vui lòng thử lại!' })}\n\n`);
      res.write(`data: ${JSON.stringify({ type: 'done' })}\n\n`);
      res.end();
    }
  }
};

// ─── SMART FALLBACK FOR ADVISOR ─────────────────────────────────────────
const handleAdvisorFallback = async (userMessage, profileData, paramSuggestions, res, userContext, sessionId) => {
  const msgLower = userMessage.toLowerCase();

  // Detect if user wants to create a proposal
  const wantsProposal = /(tạo|lập|xây dựng|đề xuất|gợi ý).*(phương án|nhà|thiết kế|kế hoạch)/i.test(msgLower) ||
    /(muốn|cần|tìm).*(nhà|xây|căn|phòng)/i.test(msgLower) ||
    (profileData && profileData.budget && profileData.bedrooms);

  if (wantsProposal && profileData) {
    // Generate proposal from profile data directly
    const p = profileData;
    const floors = p.floors || paramSuggestions?.suggestions?.floors || 2;
    const bedrooms = p.bedrooms || paramSuggestions?.suggestions?.bedrooms || 3;
    const bathrooms = p.bathrooms || paramSuggestions?.suggestions?.bathrooms || 2;
    const buildArea = p.buildArea || (p.landArea ? p.landArea * 0.7 : (p.area || 70));
    const landArea = p.landArea || p.area || 100;
    const style = p.style || 'Modern';

    const costResult = calculateConstructionCost({
      landArea, buildArea, floors, style,
      finishLevel: p.finishLevel || 'turnkey_basic'
    });

    const rooms = generateDefaultRooms({ floors, bedrooms, bathrooms, buildArea });

    const proposal = {
      title: `Phương án nhà ${style} ${floors} tầng ${bedrooms} phòng ngủ`,
      goal: p.intent || p.goal || 'BUILD_HOUSE',
      familySize: parseInt(p.familySize) || 4,
      style,
      location: p.location || 'TP. Hồ Chí Minh',
      landArea,
      buildArea,
      floors,
      bedrooms,
      bathrooms,
      userBudget: p.budget || 0,
      finishLevel: p.finishLevel || 'turnkey_basic',
      rooms,
      costEstimate: costResult.canCalculate ? costResult : null,
      requirements: {
        parking: true,
        garden: p.garden || false,
        homeOffice: p.homeOffice || false,
        elderlyFriendly: p.elderlyFriendly || false
      },
      advantages: [
        `Phù hợp gia đình ${parseInt(p.familySize) || 4} thành viên`,
        `${bedrooms} phòng ngủ đảm bảo riêng tư`,
        `Phong cách ${style} tối ưu chi phí và thẩm mỹ`
      ],
      limitations: [
        landArea <= 60 ? 'Diện tích đất hạn chế, cần tối ưu bố trí' : null,
        p.budget && costResult.canCalculate && costResult.estimated.avg > p.budget ? 'Chi phí ước tính có thể vượt ngân sách' : null
      ].filter(Boolean),
      assumptions: costResult.canCalculate ? costResult.assumptions : ['Chưa đủ dữ liệu để tính toán chi phí'],
      warnings: ['Đây là phương án tham khảo, cần khảo sát thực tế và tư vấn kiến trúc sư trước khi xây dựng'],
      nextActions: [
        'Xác nhận hoặc chỉnh sửa thông số phương án',
        'Tìm mẫu thiết kế kiến trúc tương ứng',
        'Tìm bất động sản phù hợp (nếu muốn mua)',
        'Kết nối kiến trúc sư tư vấn chi tiết'
      ]
    };

    // Stream explanation text
    let reply = `🏠 **Phương án nhà ở đã được tạo!**\n\n`;
    reply += `Dựa trên nhu cầu của bạn, mình đã xây dựng phương án **"${proposal.title}"** với các thông số sau:\n\n`;
    reply += `📐 **Quy hoạch:** Đất ${landArea}m², xây ${buildArea}m², ${floors} tầng\n`;
    reply += `🛏️ **Công năng:** ${bedrooms} phòng ngủ, ${bathrooms} phòng vệ sinh\n`;
    reply += `🎨 **Phong cách:** ${style}\n`;

    if (costResult.canCalculate) {
      reply += `\n💰 **Ước tính chi phí xây dựng:**\n`;
      reply += `- Khoảng **${(costResult.estimated.min/1e9).toFixed(1)} – ${(costResult.estimated.max/1e9).toFixed(1)} tỷ VNĐ**\n`;
      reply += `- Đơn giá: ${(costResult.unitPrice.min/1e6).toFixed(1)} – ${(costResult.unitPrice.max/1e6).toFixed(1)} triệu/m²\n`;
    }

    reply += `\n📋 Bạn có thể xem chi tiết phương án ở bên phải và **chỉnh sửa** bất kỳ thông số nào. Bạn muốn thay đổi gì không?`;

    // Stream text
    const words = reply.split(/( |\n)/);
    for (const word of words) {
      if (word) {
        res.write(`data: ${JSON.stringify({ type: 'chunk', content: word })}\n\n`);
        await new Promise(r => setTimeout(r, 15));
      }
    }

    // Send structured proposal
    res.write(`data: ${JSON.stringify({ type: 'proposal', data: proposal })}\n\n`);

    // Save if logged in
    if (userContext?.userId) {
      try {
        const saved = await saveProposal(proposal, userContext.userId, sessionId);
        res.write(`data: ${JSON.stringify({ type: 'proposal_saved', proposalId: saved.ProposalId })}\n\n`);
      } catch {}
    }
  } else {
    // General advisor response
    let reply = '';
    if (/(chào|hello|hi|xin chào)/i.test(msgLower)) {
      reply = `Xin chào ${userContext?.name || 'bạn'}! 👋 Mình là **HomeMatch AI Home Advisor**, trợ lý lập phương án nhà ở thông minh.\n\nMình có thể giúp bạn:\n- 🏠 **Tạo phương án nhà** phù hợp nhu cầu gia đình\n- 💰 **Dự toán chi phí** xây dựng sơ bộ\n- 🔍 **Tìm BĐS và thiết kế** tương ứng\n- 📊 **So sánh phương án** khác nhau\n\nHãy bắt đầu bằng cách cho mình biết nhu cầu nhà ở của bạn nhé! Ví dụ: _"Tôi muốn xây nhà 3 tầng cho gia đình 4 người, ngân sách 2 tỷ"_`;
    } else if (/(dự toán|chi phí|giá xây|xây hết bao nhiêu)/i.test(msgLower)) {
      // Try to extract params for cost estimate
      const args = {};
      const areaMatch = msgLower.match(/(\d+)\s*m/);
      const floorMatch = msgLower.match(/(\d+)\s*tầng/);
      if (areaMatch) args.buildArea = parseInt(areaMatch[1]);
      if (floorMatch) args.floors = parseInt(floorMatch[1]);

      if (args.buildArea) {
        const cost = calculateConstructionCost({ ...args, finishLevel: 'turnkey_basic' });
        if (cost.canCalculate) {
          reply = `💰 **Ước tính chi phí xây dựng:**\n\n`;
          reply += `📐 Diện tích: ${cost.buildArea}m² × ${args.floors || 1} tầng = ${cost.totalFloorArea}m² sàn\n`;
          reply += `📏 Diện tích quy đổi (gồm móng + mái): ${cost.totalConstructionArea}m²\n\n`;
          reply += `**Phần thô:** ${(cost.totalConstructionArea * COST_REFERENCE.rough.min / 1e9).toFixed(1)} – ${(cost.totalConstructionArea * COST_REFERENCE.rough.max / 1e9).toFixed(1)} tỷ\n`;
          reply += `**Trọn gói cơ bản:** ${(cost.estimated.min/1e9).toFixed(1)} – ${(cost.estimated.max/1e9).toFixed(1)} tỷ\n`;
          reply += `**Trọn gói cao cấp:** ${(cost.totalConstructionArea * COST_REFERENCE.turnkey_high.min / 1e9).toFixed(1)} – ${(cost.totalConstructionArea * COST_REFERENCE.turnkey_high.max / 1e9).toFixed(1)} tỷ\n\n`;
          reply += `⚠️ *Đây là ước tính sơ bộ, chưa bao gồm: giấy phép, san lấp, hạ tầng, thuế.*\n\n`;
          reply += `Bạn muốn mình tạo phương án nhà chi tiết không?`;
        }
      }
      if (!reply) {
        reply = `Để mình ước tính chi phí xây dựng, bạn cho mình biết:\n- 📐 Diện tích xây dựng (m²)\n- 🏢 Số tầng\n- 🎨 Phong cách (Hiện đại, Tân cổ điển, Japandi...)\n\nVí dụ: _"Dự toán xây nhà 80m² 3 tầng phong cách hiện đại"_`;
      }
    } else {
      reply = `Mình hiểu bạn đang quan tâm! Để giúp bạn tốt nhất, hãy cho mình biết thêm:\n\n1. 🎯 **Mục tiêu:** Mua nhà, xây nhà hay tìm thiết kế?\n2. 💰 **Ngân sách:** Khoảng bao nhiêu?\n3. 👨‍👩‍👧‍👦 **Gia đình:** Bao nhiêu người?\n4. 🛏️ **Phòng ngủ:** Cần mấy phòng?\n5. 📍 **Khu vực:** Ở đâu?\n\nHoặc bạn có thể mô tả tự do, mình sẽ phân tích và tạo phương án phù hợp nhất! 😊`;
    }

    const words = reply.split(/( |\n)/);
    for (const word of words) {
      if (word) {
        res.write(`data: ${JSON.stringify({ type: 'chunk', content: word })}\n\n`);
        await new Promise(r => setTimeout(r, 12));
      }
    }
  }

  res.write(`data: ${JSON.stringify({ type: 'done' })}\n\n`);
  res.end();
};

module.exports = {
  handleAdvisorStream,
  saveProposal,
  getUserProposals,
  calculateConstructionCost,
  suggestParameters,
  generateDefaultRooms,
  parseProposalFromResponse,
  stripProposalTags,
  COST_REFERENCE,
  ADVISOR_SYSTEM_PROMPT
};
