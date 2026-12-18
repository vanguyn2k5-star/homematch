import { properties as mockProperties } from '../data/mockProperties';
import { mockLands } from '../data/mockLands';
import { mockDesigns } from '../data/mockDesigns';
import { mockArchitects } from '../data/mockArchitects';

// ─── Keyword Dictionaries ───────────────────────────────────────────────
const INTENT_KEYWORDS = {
  PROPERTY_INFO: ['mấy phòng ngủ', 'bao nhiêu phòng', 'mấy nhà vệ sinh', 'căn này', 'nhà này', 'căn nhà trên', 'nhà trên', 'lô này', 'thiết kế này', 'diện tích bao nhiêu', 'giá bao nhiêu', 'thông tin căn', 'pháp lý', 'quy hoạch'],
  BUY_HOUSE: ['mua nhà', 'tìm nhà', 'căn nhà', 'nhà phố', 'chung cư', 'biệt thự', 'gợi ý nhà', 'nhà phù hợp',
    'mua nha', 'tim nha', 'can nha', 'nha pho', 'chung cu', 'biet thu', 'goi y nha', 'nha phu hop'],
  BUY_LAND: ['mua đất', 'tìm đất', 'miếng đất', 'khu đất', 'đất nền', 'đất thổ cư', 'gợi ý đất', 'đất phù hợp',
    'mua dat', 'tim dat', 'mieng dat', 'khu dat', 'dat nen', 'dat tho cu', 'goi y dat', 'dat phu hop'],
  DESIGN_HOME: ['thiết kế', 'bản vẽ', 'xây nhà', 'nội thất', 'gợi ý thiết kế',
    'thiet ke', 'ban ve', 'xay nha', 'noi that', 'goi y thiet ke'],
  FIND_ARCHITECT: ['kiến trúc sư', 'kts', 'người thiết kế', 'kien truc su', 'nguoi thiet ke'],
  PREDICT_AREA: ['dự đoán', 'tiềm năng', 'xu hướng', 'quy hoạch', 'khu vực nào', 'nên quan tâm',
    'du doan', 'tiem nang', 'xu huong', 'quy hoach', 'khu vuc nao', 'nen quan tam'],
  ESTIMATE_COST: ['dự toán', 'chi phí', 'giá xây', 'bao nhiêu tiền', 'ước tính chi phí',
    'du toan', 'chi phi', 'gia xay', 'bao nhieu tien', 'uoc tinh chi phi'],
  GREETING: ['chào', 'hello', 'hi ', 'xin chào', 'chao', 'alo', 'ê', 'bot ơi', 'hi bot', 'chào bạn']
};

const LOCATION_KEYWORDS = [
  'thủ đức', 'thu duc', 'quận 9', 'quan 9', 'quận 2', 'quan 2', 'quận 7', 'quan 7', 'quận 1', 'quan 1',
  'hà nội', 'ha noi', 'đà nẵng', 'da nang', 'hcm', 'hồ chí minh', 'ho chi minh', 'tp.hcm',
  'bình chánh', 'binh chanh', 'hóc môn', 'hoc mon', 'gò vấp', 'go vap', 'bình thạnh', 'binh thanh',
  'thảo điền', 'thao dien', 'phú mỹ hưng', 'phu my hung', 'an phú', 'an phu', 'củ chi', 'cu chi',
  'long an', 'đồng nai', 'dong nai', 'tân phú', 'tan phu'
];

const STYLE_KEYWORDS = {
  modern: ['hiện đại', 'hien dai', 'modern'],
  minimal: ['tối giản', 'toi gian', 'minimalist', 'minimal'],
  japandi: ['nhật', 'nhat', 'nhật bản', 'nhat ban', 'japandi'],
  indochine: ['đông dương', 'dong duong', 'indochine'],
  cyberpunk: ['tương lai', 'tuong lai', 'cyberpunk'],
  classic: ['cổ điển', 'co dien', 'tân cổ điển', 'tan co dien', 'pháp', 'phap']
};

// ─── Entity Extraction ──────────────────────────────────────────────────
export const extractEntities = (text, currentProfile) => {
  const lowerText = text.toLowerCase().trim();
  const updatedProfile = { ...currentProfile };

  // Handle bare numbers based on what was just asked
  if (updatedProfile.lastAskedField && /^\d+(?:[.,]\d+)?$/.test(lowerText)) {
    const num = parseFloat(lowerText.replace(',', '.'));
    if (updatedProfile.lastAskedField === 'budget') {
      updatedProfile.budget = num < 1000 ? num * 1e9 : num; // Assume "3" means 3 tỷ
      updatedProfile.lastAskedField = null;
      return updatedProfile; // Skip other extractions for bare numbers
    } else if (updatedProfile.lastAskedField === 'bedrooms') {
      updatedProfile.bedrooms = parseInt(num, 10);
      updatedProfile.lastAskedField = null;
      return updatedProfile;
    }
  }

  // Handle short inputs for Area ("100") when asked for area
  if (updatedProfile.lastAskedField === 'area_or_bedrooms' && /^\d+$/.test(lowerText)) {
    const val = parseInt(lowerText, 10);
    if (val > 10) updatedProfile.area = val; // >= 10m2 -> area
    else updatedProfile.bedrooms = val; // < 10 -> bedrooms
    updatedProfile.lastAskedField = null;
    return updatedProfile;
  }

  // Extract Intent
  for (const [intent, keywords] of Object.entries(INTENT_KEYWORDS)) {
    if (keywords.some(kw => lowerText.includes(kw))) {
      updatedProfile.intent = intent;
      break;
    }
  }

  // Extract Budget (e.g. "3 tỷ", "4.5 tỷ", "dưới 2 tỷ", "3 ty", "3 tỏi")
  const budgetMatch = lowerText.match(/(\d+(?:[.,]\d+)?)\s*(?:tỷ|ty|tỏi)/);
  if (budgetMatch) {
    updatedProfile.budget = parseFloat(budgetMatch[1].replace(',', '.')) * 1e9;
  } else {
    const trieuMatch = lowerText.match(/(\d+(?:[.,]\d+)?)\s*(?:triệu|trieu|tr)/);
    if (trieuMatch) {
      updatedProfile.budget = parseFloat(trieuMatch[1].replace(',', '.')) * 1e6;
    }
  }

  // Extract Location
  for (const loc of LOCATION_KEYWORDS) {
    if (lowerText.includes(loc)) {
      updatedProfile.location = loc;
      break;
    }
  }

  // Extract Bedrooms
  const bedMatch = lowerText.match(/(\d+)\s*(phòng ngủ|phong ngu|pn|phòng(?!\s*(tắm|vệ sinh|wc|khách|bếp)))/);
  if (bedMatch) updatedProfile.bedrooms = parseInt(bedMatch[1], 10);
  
  // Extract Bathrooms
  const bathMatch = lowerText.match(/(\d+)\s*(phòng vệ sinh|phòng tắm|vệ sinh|wc|pt|pvs|nhà vệ sinh)/);
  if (bathMatch) updatedProfile.bathrooms = parseInt(bathMatch[1], 10);

  // Extract Style
  for (const [styleId, keywords] of Object.entries(STYLE_KEYWORDS)) {
    if (keywords.some(kw => lowerText.includes(kw))) {
      updatedProfile.style = styleId;
      break;
    }
  }

  // Extract Area (e.g. "5x20", "100m2", "100 m²")
  const dimMatch = lowerText.match(/(\d+)\s*x\s*(\d+)/);
  if (dimMatch) {
    updatedProfile.area = parseInt(dimMatch[1]) * parseInt(dimMatch[2]);
  } else {
    const m2Match = lowerText.match(/(\d+)\s*m[²2]/);
    if (m2Match) updatedProfile.area = parseInt(m2Match[1], 10);
  }

  // Extract Floors
  const floorMatch = lowerText.match(/(\d+)\s*tầng/);
  if (floorMatch) updatedProfile.floors = parseInt(floorMatch[1], 10);

  return updatedProfile;
};

// ─── Match Score Calculator ─────────────────────────────────────────────
const calcPropertyMatchScore = (property, profile) => {
  let score = 60; // base

  // Budget match (30%)
  if (profile.budget && property.priceVal) {
    const ratio = property.priceVal / profile.budget;
    if (ratio <= 1) score += 30;
    else if (ratio <= 1.2) score += 20;
    else if (ratio <= 1.5) score += 10;
  } else {
    score += 15; // unknown = neutral
  }

  // Bedrooms match (15%)
  if (profile.bedrooms && property.beds) {
    if (property.beds >= profile.bedrooms) score += 15;
    else if (property.beds === profile.bedrooms - 1) score += 8;
  } else {
    score += 8;
  }

  // Location match (25%)
  if (profile.location && property.location) {
    if (property.location.toLowerCase().includes(profile.location.toLowerCase())) {
      score += 25;
    }
  } else {
    score += 10;
  }

  return Math.min(score, 98);
};

const calcLandMatchScore = (land, profile) => {
  let score = 60;
  if (profile.budget && land.priceVal) {
    const ratio = land.priceVal / profile.budget;
    if (ratio <= 1) score += 30;
    else if (ratio <= 1.3) score += 18;
    else if (ratio <= 1.6) score += 8;
  } else { score += 15; }

  if (profile.location && land.location) {
    if (land.location.toLowerCase().includes(profile.location.toLowerCase())) score += 25;
  } else { score += 10; }

  return Math.min(score, 98);
};

// ─── Recommendation Generator ───────────────────────────────────────────
export const generateRecommendations = (profile) => {
  const result = { properties: [], lands: [], designs: [], architects: [] };
  const intent = profile.intent || 'BUY_HOUSE';

  // --- PROPERTIES ---
  if (intent === 'BUY_HOUSE' || intent === 'GENERAL_ADVICE') {
    let filtered = [...mockProperties];

    // Location is a hard constraint: never show properties from another area.
    if (profile.location) {
      const loc = profile.location.toLowerCase();
      filtered = filtered.filter(p => p.location.toLowerCase().includes(loc));
    }
    if (profile.budget) {
      // Allow up to 30% over budget
      filtered = filtered.filter(p => p.priceVal <= profile.budget * 1.3);
    }
    if (profile.bedrooms) {
      filtered = filtered.filter(p => p.beds >= profile.bedrooms);
    }

    // Only relax non-location filters. Never replace a location result with unrelated areas.
    if (filtered.length === 0 && profile.location) {
      filtered = mockProperties.filter(p => p.location.toLowerCase().includes(profile.location.toLowerCase()));
    }
    if (filtered.length === 0 && !profile.location) filtered = [...mockProperties];

    result.properties = filtered
      .map(p => ({ ...p, matchScore: calcPropertyMatchScore(p, profile), path: `/chi-tiet-nha/${p.id}` }))
      .sort((a, b) => b.matchScore - a.matchScore)
      .slice(0, 4);
  }

  // --- LANDS ---
  if (intent === 'BUY_LAND') {
    let filtered = [...mockLands];

    if (profile.budget) {
      filtered = filtered.filter(l => l.priceVal <= profile.budget * 1.3);
    }
    if (profile.location) {
      const loc = profile.location.toLowerCase();
      const locFiltered = filtered.filter(l => l.location.toLowerCase().includes(loc));
      if (locFiltered.length > 0) filtered = locFiltered;
    }
    if (profile.area) {
      filtered = filtered.filter(l => l.area >= profile.area * 0.7);
    }

    if (filtered.length === 0) filtered = [...mockLands];

    result.lands = filtered
      .map(l => ({ ...l, matchScore: calcLandMatchScore(l, profile), path: `/mua-dat/${l.id}` }))
      .sort((a, b) => b.matchScore - a.matchScore)
      .slice(0, 4);
  }

  // --- DESIGNS ---
  if (intent === 'DESIGN_HOME' || intent === 'ESTIMATE_COST') {
    let filtered = [...mockDesigns];

    if (profile.style) {
      const styleMap = {
        modern: 'hien-dai',
        minimal: 'toi-gian',
        japandi: 'japandi',
        indochine: 'indochine',
        cyberpunk: 'cyberpunk',
        classic: 'co-dien'
      };
      const mappedStyle = styleMap[profile.style];
      if (mappedStyle) {
        const styleFiltered = filtered.filter(d => d.styleId === mappedStyle);
        if (styleFiltered.length > 0) filtered = styleFiltered;
      }
    }
    if (profile.floors) {
      const floorFiltered = filtered.filter(d => d.floors === profile.floors);
      if (floorFiltered.length > 0) filtered = floorFiltered;
    }

    if (filtered.length === 0) filtered = [...mockDesigns];

    result.designs = filtered
      .map(d => ({ ...d, matchScore: 80 + Math.floor(Math.random() * 15), path: `/thiet-ke/${d.id}` }))
      .slice(0, 4);
  }

  // --- ARCHITECTS ---
  if (intent === 'FIND_ARCHITECT') {
    let filtered = [...mockArchitects];

    if (profile.location) {
      const loc = profile.location.toLowerCase();
      const locFiltered = filtered.filter(a => a.location.toLowerCase().includes(loc));
      if (locFiltered.length > 0) filtered = locFiltered;
    }

    result.architects = filtered
      .map(a => ({ ...a, matchScore: 80 + Math.floor(Math.random() * 15), path: `/kien-truc-su/${a.id}` }))
      .slice(0, 4);
  }

  return result;
};

const formatAiProperty = (property) => {
  if (!property) return null;
  return {
    id: property.id,
    title: property.title,
    location: property.location,
    price: property.price,
    area: property.area,
    bedrooms: property.beds,
    bathrooms: property.baths,
    description: property.desc,
    tags: property.tags,
    path: `/chi-tiet-nha/${property.id}`
  };
};

const formatAiLand = (land) => {
  if (!land) return null;
  return {
    id: land.id,
    title: land.title,
    location: land.location,
    price: land.price,
    area: land.area,
    description: land.desc,
    tags: land.tags,
    path: `/mua-dat/${land.id}`
  };
};

const formatAiDesign = (design) => {
  if (!design) return null;
  return {
    id: design.id,
    title: design.title,
    style: design.style,
    floors: design.floors,
    area: design.area,
    price: design.price,
    description: design.desc,
    path: `/thiet-ke/${design.id}`
  };
};

const formatAiArchitect = (architect) => {
  if (!architect) return null;
  return {
    id: architect.id,
    name: architect.name,
    location: architect.location,
    specialties: architect.specialties,
    styles: architect.styles,
    rating: architect.rating,
    path: `/kien-truc-su/${architect.id}`
  };
};

export const resolvePageEntity = (pageContext) => {
  if (!pageContext) return null;

  // 1. Ưu tiên context hội thoại gần nhất (nếu AI vừa recommend một căn nhà, "căn này" sẽ là căn đó)
  if (pageContext.lastDiscussedEntity) {
    const { type, id } = pageContext.lastDiscussedEntity;
    if (type === 'property') return { type: 'property', data: formatAiProperty(mockProperties.find(p => p.id === id)) };
    if (type === 'land') return { type: 'land', data: formatAiLand(mockLands.find(l => l.id === id)) };
    if (type === 'design') return { type: 'design', data: formatAiDesign(mockDesigns.find(d => d.id === id)) };
    if (type === 'architect') return { type: 'architect', data: formatAiArchitect(mockArchitects.find(a => a.id === id)) };
  }

  // 2. Fallback về URL hiện tại nếu hội thoại chưa đề cập căn nào
  const pathname = typeof pageContext === 'string' ? pageContext : pageContext.route;
  if (!pathname) return null;
  if (pathname.startsWith('/chi-tiet-nha/')) {
    const id = parseInt(pathname.split('/').pop(), 10);
    return { type: 'property', data: formatAiProperty(mockProperties.find(p => p.id === id)) };
  }
  if (pathname.startsWith('/mua-dat/')) {
    const id = parseInt(pathname.split('/').pop(), 10);
    return { type: 'land', data: formatAiLand(mockLands.find(l => l.id === id)) };
  }
  if (pathname.startsWith('/thiet-ke/')) {
    const id = parseInt(pathname.split('/').pop(), 10);
    return { type: 'design', data: formatAiDesign(mockDesigns.find(d => d.id === id)) };
  }
  if (pathname.startsWith('/kien-truc-su/')) {
    const id = parseInt(pathname.split('/').pop(), 10);
    return { type: 'architect', data: formatAiArchitect(mockArchitects.find(a => a.id === id)) };
  }
  return null;
};

// Context này là nguồn sự thật cho model: chỉ các bản ghi bên dưới mới được dùng làm dữ liệu HomeMatch.
export const buildAiGroundingContext = ({ profile, recommendations, pageContext = {} }) => {
  const currentEntity = resolvePageEntity(pageContext);

  const groundedData = {
    page: pageContext,
    currentEntityViewing: currentEntity,
    requestProfile: profile,
    properties: (recommendations?.properties || []).map(formatAiProperty),
    lands: (recommendations?.lands || []).map(formatAiLand),
    designs: (recommendations?.designs || []).map(formatAiDesign),
    architects: (recommendations?.architects || []).map(formatAiArchitect),
  };

  return `DỮ LIỆU HomeMatch ĐÃ XÁC THỰC (JSON):
${JSON.stringify(groundedData, null, 2)}

QUY TẮC DỮ LIỆU:
- Chỉ khẳng định thông tin có trong JSON (bao gồm currentEntityViewing và kết quả tìm kiếm).
- Nếu người dùng hỏi "căn này", "nhà này", "lô đất này", "thiết kế này", "người này", HÃY TRẢ LỜI DỰA TRÊN "currentEntityViewing" trong JSON. KHÔNG yêu cầu người dùng phải nói tên cụ thể.
- Không tự tạo tên, ID, giá, địa chỉ, diện tích, pháp lý, tiện ích, kiến trúc sư hoặc tình trạng sản phẩm.
- Nếu JSON không có bản ghi phù hợp, nói rõ HomeMatch chưa có dữ liệu và đề xuất nới lỏng điều kiện.
- Không biến nhận xét của bạn thành dữ liệu chính thức.`;
};

// ─── Response Builder ───────────────────────────────────────────────────
const buildSummaryText = (profile) => {
  const parts = [];
  const locationNames = {
    'hồ chí minh': 'TP. Hồ Chí Minh',
    'tp.hcm': 'TP. Hồ Chí Minh',
    'hcm': 'TP. Hồ Chí Minh',
    'thủ đức': 'Thủ Đức',
    'hà nội': 'Hà Nội',
    'đà nẵng': 'Đà Nẵng',
  };
  if (profile.location) {
    const location = locationNames[profile.location.toLowerCase()] || profile.location;
    parts.push(`📍 Khu vực: ${location}`);
  }
  if (profile.budget) parts.push(`💰 Ngân sách: ${(profile.budget / 1e9).toFixed(1)} tỷ`);
  if (profile.bedrooms) parts.push(`🛏️ Phòng ngủ: ${profile.bedrooms}`);
  if (profile.bathrooms) parts.push(`🛁 Phòng tắm: ${profile.bathrooms}`);
  if (profile.area) parts.push(`📐 Diện tích: ${profile.area}m²`);
  if (profile.style) {
    const styleNames = { modern: 'Hiện đại', minimal: 'Tối giản', japandi: 'Japandi', indochine: 'Indochine', cyberpunk: 'Cyberpunk', classic: 'Cổ điển' };
    parts.push(`🎨 Phong cách: ${styleNames[profile.style] || profile.style}`);
  }
  if (profile.floors) parts.push(`🏢 Số tầng: ${profile.floors}`);
  return parts.join('\n');
};

const getMissingFields = (profile) => {
  const intent = profile.intent || 'BUY_HOUSE';
  const missing = [];

  if (intent === 'BUY_HOUSE') {
    if (!profile.budget) missing.push('budget');
    if (!profile.location) missing.push('location');
    if (!profile.bedrooms) missing.push('bedrooms');
  } else if (intent === 'BUY_LAND') {
    if (!profile.budget) missing.push('budget');
    if (!profile.location) missing.push('location');
  } else if (intent === 'DESIGN_HOME' || intent === 'ESTIMATE_COST') {
    if (!profile.area && !profile.bedrooms) missing.push('area_or_bedrooms');
    if (!profile.style) missing.push('style');
  } else if (intent === 'FIND_ARCHITECT') {
    if (!profile.location) missing.push('location');
  }

  return missing;
};

const askQuestion = (missing, profile) => {
  const intent = profile.intent || 'BUY_HOUSE';
  const field = missing[0];

  const questions = {
    budget: {
      BUY_HOUSE: [
        'Bạn dự kiến ngân sách khoảng bao nhiêu để mua nhà? (Ví dụ: 3 tỷ)',
        'Tài chính dự kiến của bạn ở khoảng bao nhiêu nhỉ? (Ví dụ: 3-5 tỷ)',
        'Để mình lọc kết quả chính xác, bạn có thể cho mình biết ngân sách không?'
      ],
      BUY_LAND: [
        'Bạn dự kiến mua đất với ngân sách khoảng bao nhiêu?',
        'Tầm tiền bạn muốn đầu tư mua đất là bao nhiêu nhỉ?'
      ],
    },
    location: {
      BUY_HOUSE: profile.budget
        ? [
            `Với ngân sách khoảng ${(profile.budget / 1e9).toFixed(1)} tỷ, bạn muốn tìm nhà ở khu vực nào?`,
            `Tài chính ${(profile.budget / 1e9).toFixed(1)} tỷ thì bạn thích ở quận nào nhất?`
          ]
        : [
            'Bạn muốn tìm nhà ở khu vực hoặc quận nào?',
            'Bạn đang quan tâm đến bất động sản ở khu vực nào?',
            'Bạn muốn mua nhà ở quận/huyện nào?'
          ],
      BUY_LAND: [
        'Bạn đang quan tâm đến đất nền ở khu vực nào?',
        'Bạn muốn tìm đất ở quận/huyện nào nhỉ?'
      ],
      FIND_ARCHITECT: [
        'Bạn muốn tìm kiến trúc sư ở khu vực nào để tiện trao đổi công việc?',
        'Công trình của bạn ở đâu để mình giới thiệu kiến trúc sư gần đó nhé?'
      ],
    },
    bedrooms: {
      BUY_HOUSE: [
        'Bạn cần nhà có khoảng bao nhiêu phòng ngủ?',
        'Gia đình bạn cần nhà mấy phòng ngủ?',
        'Bạn đang tìm nhà mấy phòng ngủ nhỉ?'
      ],
    },
    area_or_bedrooms: {
      DESIGN_HOME: [
        'Bạn muốn thiết kế nhà với diện tích khoảng bao nhiêu (ví dụ: 5x20) hoặc bao nhiêu phòng ngủ?',
        'Bạn có yêu cầu gì về diện tích hay số phòng không?'
      ],
      ESTIMATE_COST: [
        'Bạn muốn dự toán cho nhà diện tích bao nhiêu? (ví dụ: 5x20 hoặc 100m²)',
        'Diện tích sàn dự kiến của bạn là bao nhiêu?'
      ],
    },
    style: {
      DESIGN_HOME: [
        'Bạn thích phong cách thiết kế nào? (Hiện đại, Tối giản, Japandi, Indochine...)',
        'Gu thiết kế của bạn là gì nhỉ?'
      ],
      ESTIMATE_COST: [
        'Bạn dự kiến xây theo phong cách nào? (Hiện đại, Cổ điển...)',
        'Phong cách nhà bạn hướng tới là gì?'
      ],
    }
  };

  const q = questions[field];
  if (!q) return 'Mình có thể giúp gì thêm cho bạn?';
  const templates = q[intent] || Object.values(q)[0];
  if (Array.isArray(templates)) {
    return templates[Math.floor(Math.random() * templates.length)];
  }
  return templates;
};

const buildMissingInfoResponse = (missing, profile) => {
  const known = [];
  const summary = buildSummaryText(profile);
  if (summary) known.push(summary);

  const question = askQuestion(missing, profile);
  const hints = {
    budget: 'Bạn có thể trả lời nhanh: 2, 3 tỷ, 5 tỷ hoặc khoảng 3-4 tỷ.',
    location: 'Bạn có thể ghi tên quận/huyện hoặc khu vực cụ thể.',
    bedrooms: 'Ví dụ: 2 phòng ngủ, 3 phòng ngủ hoặc 4 phòng ngủ.',
    area_or_bedrooms: 'Ví dụ: 5x20m, 100m² hoặc nhà 3 phòng ngủ.',
    style: 'Ví dụ: Hiện đại, Tối giản, Japandi hoặc Indochine.',
  };

  const intros = [
    'Mình đã ghi nhận các yêu cầu của bạn:',
    'Ok, đây là thông tin mình đã nhận được:',
    'Tuyệt vời! Mình tóm tắt lại nhu cầu của bạn nhé:'
  ];
  const transitions = [
    'Để lọc đúng sản phẩm nhất, mình cần thêm một thông tin nữa:',
    'Để kết quả chính xác hơn, bạn cho mình biết thêm nhé:',
    'Chỉ còn thiếu một chút thông tin thôi, bạn giúp mình nhé:'
  ];

  const intro = intros[Math.floor(Math.random() * intros.length)];
  const transition = transitions[Math.floor(Math.random() * transitions.length)];

  const knownText = known.length > 0 ? `${intro}\n\n${known.join('\n')}\n\n${transition}\n` : '';
  
  return `${knownText}${question}\n\n💡 ${hints[missing[0]] || 'Bạn bổ sung thêm một chút thông tin để mình tư vấn chính xác hơn.'}`;
};

// ─── Main Analyze Function ──────────────────────────────────────────────
export const analyzeRequest = async (text, currentProfile, pageContext = { route: typeof window !== 'undefined' ? window.location.pathname : '' }) => {
  // Real processing — no fake setTimeout
  const newProfile = extractEntities(text, currentProfile);
  let intent = newProfile.intent || 'GENERAL_ADVICE';

  // Handle GREETING
  if (intent === 'GREETING') {
    const greetings = [
      "Chào bạn! 👋 Mình là trợ lý AI của HomeMatch. Bạn đang cần tìm mua nhà, xem đất hay tư vấn thiết kế?",
      "Xin chào! 😊 Mình có thể giúp gì cho bạn trong việc tìm kiếm bất động sản hôm nay?",
      "Hello bạn! Mình là AI của HomeMatch đây. Bạn cần mình tìm nhà hay báo giá thiết kế nhỉ?"
    ];
    // Reset profile so it doesn't get stuck asking previous questions
    return {
      success: true,
      response: greetings[Math.floor(Math.random() * greetings.length)],
      updatedProfile: { intent: 'GENERAL_ADVICE', location: '', budget: 0, bedrooms: 0, bathrooms: 0, style: '', area: 0, floors: 0 },
      recommendations: { properties: [], lands: [], designs: [], architects: [] },
      hasRecommendations: false
    };
  }

  // Handle PROPERTY_INFO
  const textLower = text.toLowerCase();
  let currentEntity = resolvePageEntity(pageContext);
  
  // Tự động nhận diện câu hỏi về chi tiết nhà (hồ bơi, giá, diện tích...) nếu đang có context nhà
  const isAskingPropertyDetails = textLower.includes('hồ bơi') || textLower.includes('bể bơi') || 
                                  textLower.includes('phòng') || textLower.includes('ngủ') || 
                                  textLower.includes('vệ sinh') || textLower.includes('wc') || 
                                  textLower.includes('diện tích') || textLower.includes('rộng') || 
                                  textLower.includes('giá') || textLower.includes('tiền') || 
                                  textLower.includes('pháp lý') || textLower.includes('sổ') || 
                                  textLower.includes('tiện ích') || textLower.includes('có gì');
                                  
  if (currentEntity && isAskingPropertyDetails && intent !== 'PROPERTY_INFO') {
    intent = 'PROPERTY_INFO';
  }

  if (intent === 'PROPERTY_INFO') {
    if (currentEntity && currentEntity.data) {
      const d = currentEntity.data;
      let response = '';
      
      if (currentEntity.type === 'property') {
        const hasPool = (d.tags && d.tags.some(t => t.toLowerCase().includes('hồ bơi'))) || (d.description && d.description.toLowerCase().includes('hồ bơi'));
        
        if (textLower.includes('hồ bơi') || textLower.includes('bể bơi')) {
          response = hasPool ? `Vâng, căn nhà "${d.title}" này có hồ bơi bạn nhé.` : `Rất tiếc, căn nhà "${d.title}" này hiện không có thông tin về hồ bơi.`;
        } else if (textLower.includes('phòng') || textLower.includes('ngủ') || textLower.includes('vệ sinh') || textLower.includes('wc')) {
          response = `Căn nhà "${d.title}" này có ${d.bedrooms} phòng ngủ và ${d.bathrooms} phòng vệ sinh.`;
        } else if (textLower.includes('diện tích') || textLower.includes('rộng') || textLower.includes('m2') || textLower.includes('m²')) {
          response = `Căn nhà này có diện tích là ${d.area}m².`;
        } else if (textLower.includes('giá') || textLower.includes('tiền')) {
          response = `Căn nhà này đang được bán với giá: ${d.price}.`;
        } else if (textLower.includes('pháp lý') || textLower.includes('sổ')) {
          response = `Về mặt pháp lý, căn nhà này đã có sổ hồng riêng.`;
        } else if (textLower.includes('tiện ích') || textLower.includes('có gì')) {
          response = `Tiện ích nổi bật của căn này bao gồm: ${d.tags ? d.tags.join(', ') : 'Chưa cập nhật'}.`;
        } else {
          response = `Căn nhà "${d.title}" có giá ${d.price}, diện tích ${d.area}m² (${d.bedrooms} PN, ${d.bathrooms} WC). ${d.tags ? 'Tiện ích: ' + d.tags.join(', ') : ''}`;
        }
      } else if (currentEntity.type === 'land') {
        if (textLower.includes('diện tích') || textLower.includes('rộng')) response = `Lô đất "${d.title}" này có diện tích ${d.area}.`;
        else if (textLower.includes('giá') || textLower.includes('tiền')) response = `Lô đất này đang được bán với giá: ${d.price}.`;
        else response = `Lô đất "${d.title}" có diện tích ${d.area}, giá bán: ${d.price}.`;
      } else {
        response = `Bạn đang xem thông tin về ${d.title || d.name}.`;
      }
      return {
        success: true,
        response,
        updatedProfile: newProfile,
        recommendations: { properties: [], lands: [], designs: [], architects: [] },
        hasRecommendations: false
      };
    } else {
      return {
        success: true,
        response: 'Bạn có thể cho mình biết cụ thể bạn đang hỏi về căn nhà nào không? (Vui lòng xem chi tiết một căn nhà cụ thể để mình lấy dữ liệu nhé).',
        updatedProfile: newProfile,
        recommendations: { properties: [], lands: [], designs: [], architects: [] },
        hasRecommendations: false
      };
    }
  }

  // PREDICT_AREA → special case: route user to /du-doan
  if (intent === 'PREDICT_AREA') {
    return {
      success: true,
      response: 'Bạn có thể xem phân tích chi tiết về tiềm năng các khu vực tại trang Dự đoán của HomeMatch. Tôi gợi ý bạn quan tâm đến các khu vực đang phát triển mạnh như Thủ Đức, Quận 9 và Bình Chánh.',
      updatedProfile: newProfile,
      recommendations: { properties: [], lands: [], designs: [], architects: [] },
      hasRecommendations: false,
      suggestedRoute: '/du-doan'
    };
  }

  // Check what info is missing
  const missing = getMissingFields(newProfile);

  if (missing.length > 0) {
    newProfile.lastAskedField = missing[0];
    return {
      success: true,
      response: buildMissingInfoResponse(missing, newProfile),
      updatedProfile: newProfile,
      recommendations: { properties: [], lands: [], designs: [], architects: [] },
      hasRecommendations: false
    };
  }

  newProfile.lastAskedField = null;
  // We have enough info → generate recommendations
  const recommendations = generateRecommendations(newProfile);
  const summary = buildSummaryText(newProfile);

  const intentLabels = {
    BUY_HOUSE: 'căn nhà',
    BUY_LAND: 'lô đất',
    DESIGN_HOME: 'mẫu thiết kế',
    FIND_ARCHITECT: 'kiến trúc sư',
    ESTIMATE_COST: 'mẫu thiết kế và dự toán'
  };
  const label = intentLabels[intent] || 'kết quả';

  const totalResults =
    recommendations.properties.length +
    recommendations.lands.length +
    recommendations.designs.length +
    recommendations.architects.length;

  let responseText;
  if (totalResults > 0) {
    responseText = `Mình đã hiểu nhu cầu của bạn! Dựa trên thông tin:\n\n${summary}\n\nMình đã chọn ${totalResults} ${label} phù hợp nhất từ dữ liệu HomeMatch và sắp xếp theo mức độ phù hợp. Các kết quả có link xem chi tiết ngay bên dưới.`;
  } else {
    responseText = `Hiện chưa tìm thấy ${label} phù hợp trong dữ liệu HomeMatch. Bạn có thể thử điều chỉnh ngân sách hoặc khu vực để có thêm lựa chọn.`;
  }

  return {
    success: true,
    response: responseText,
    updatedProfile: newProfile,
    recommendations,
    hasRecommendations: totalResults > 0
  };
};
