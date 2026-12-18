const propertiesService = require('../properties/properties.service');
const designsService = require('../designs/designs.service');
const landsService = require('../lands/lands.service');
const architectsService = require('../architects/architects.service');
const ordersService = require('../orders/orders.service');
const consultationsService = require('../consultations/consultations.service');
const projectsService = require('../projects/projects.service');
const areasService = require('../areas/areas.service');
const { getRelevantKnowledge, HOMEMATCH_ROUTES } = require('./ai.knowledge');

// Tool definitions for Qwen3 / Ollama function calling
const TOOLS = [
  {
    type: 'function',
    function: {
      name: 'search_properties',
      description: 'Tìm kiếm nhà bán, căn hộ, biệt thự theo từ khóa (khu vực/quận), loại nhà, mức giá, số phòng ngủ.',
      parameters: {
        type: 'object',
        properties: {
          search: { type: 'string', description: 'Từ khóa vị trí/quận/tên đường (vd: Thủ Đức, Quận 7, Him Lam)' },
          type: { type: 'string', description: 'Loại hình (House, Villa, Apartment)' },
          minPrice: { type: 'number', description: 'Giá tối thiểu (VNĐ)' },
          maxPrice: { type: 'number', description: 'Giá tối đa (VNĐ)' },
          bedrooms: { type: 'number', description: 'Số phòng ngủ' }
        }
      }
    }
  },
  {
    type: 'function',
    function: {
      name: 'get_property_details',
      description: 'Lấy chi tiết một căn nhà cụ thể khi biết ID.',
      parameters: {
        type: 'object',
        properties: {
          id: { type: 'number', description: 'Mã số ID của bất động sản' }
        },
        required: ['id']
      }
    }
  },
  {
    type: 'function',
    function: {
      name: 'search_lands',
      description: 'Tìm kiếm đất nền, đất thổ cư, lô đất theo khu vực và khoảng giá.',
      parameters: {
        type: 'object',
        properties: {
          search: { type: 'string', description: 'Khu vực đất (vd: Củ Chi, Long An, Thủ Đức)' },
          minPrice: { type: 'number', description: 'Giá đất tối thiểu (VNĐ)' },
          maxPrice: { type: 'number', description: 'Giá đất tối đa (VNĐ)' }
        }
      }
    }
  },
  {
    type: 'function',
    function: {
      name: 'get_land_details',
      description: 'Lấy chi tiết một lô đất cụ thể khi biết ID.',
      parameters: {
        type: 'object',
        properties: {
          id: { type: 'number', description: 'Mã số ID của lô đất' }
        },
        required: ['id']
      }
    }
  },
  {
    type: 'function',
    function: {
      name: 'search_designs',
      description: 'Tìm kiếm mẫu thiết kế kiến trúc, bản vẽ nhà theo từ khóa hoặc phong cách (Modern, Classic, Minimalist, Japandi, Indochine).',
      parameters: {
        type: 'object',
        properties: {
          search: { type: 'string', description: 'Từ khóa tìm kiếm thiết kế' },
          style: { type: 'string', description: 'Phong cách (Modern, Classic, Minimalist, Japandi, Indochine)' }
        }
      }
    }
  },
  {
    type: 'function',
    function: {
      name: 'get_design_details',
      description: 'Lấy chi tiết một mẫu thiết kế kiến trúc cụ thể khi biết ID.',
      parameters: {
        type: 'object',
        properties: {
          id: { type: 'number', description: 'ID của mẫu thiết kế' }
        },
        required: ['id']
      }
    }
  },
  {
    type: 'function',
    function: {
      name: 'search_architects',
      description: 'Tìm kiếm danh sách kiến trúc sư uy tín trên HomeMatch.',
      parameters: {
        type: 'object',
        properties: {
          search: { type: 'string', description: 'Tên hoặc từ khóa tìm kiếm kiến trúc sư' }
        }
      }
    }
  },
  {
    type: 'function',
    function: {
      name: 'search_areas',
      description: 'Tra cứu thông tin, mặt bằng giá trung bình và tiềm năng của khu vực.',
      parameters: {
        type: 'object',
        properties: {
          query: { type: 'string', description: 'Tên quận/huyện/khu vực cần tra cứu' }
        },
        required: ['query']
      }
    }
  },
  {
    type: 'function',
    function: {
      name: 'get_user_orders',
      description: 'Tra cứu danh sách đơn mua dịch vụ/bản vẽ của người dùng đang đăng nhập.',
      parameters: {
        type: 'object',
        properties: {}
      }
    }
  },
  {
    type: 'function',
    function: {
      name: 'get_user_consultations',
      description: 'Tra cứu các yêu cầu tư vấn đã gửi của người dùng đang đăng nhập.',
      parameters: {
        type: 'object',
        properties: {}
      }
    }
  },
  {
    type: 'function',
    function: {
      name: 'get_user_projects',
      description: 'Tra cứu các dự án xây dựng cá nhân của người dùng đang đăng nhập.',
      parameters: {
        type: 'object',
        properties: {}
      }
    }
  },
  {
    type: 'function',
    function: {
      name: 'get_followed_architects',
      description: 'Tra cứu danh sách kiến trúc sư mà người dùng đang theo dõi.',
      parameters: {
        type: 'object',
        properties: {}
      }
    }
  },
  {
    type: 'function',
    function: {
      name: 'get_website_guide',
      description: 'Tra cứu hướng dẫn sử dụng các trang, chức năng, quy trình từng bước trên website HomeMatch.',
      parameters: {
        type: 'object',
        properties: {
          topic: { type: 'string', description: 'Chủ đề hoặc câu hỏi về cách sử dụng website' }
        },
        required: ['topic']
      }
    }
  }
];

const formatVND = (num) => {
  if (!num) return 'Liên hệ';
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(num);
};

// Tool executors
const executeTool = async (name, args = {}, reqContext = {}) => {
  const user = reqContext.user;
  const userId = user?.id || user?.userId || user?.UserId || null;

  try {
    switch (name) {
      case 'search_properties': {
        const searchQuery = (args.search || '').trim();
        const maxPriceNum = args.maxPrice ? Number(args.maxPrice) : null;
        const minPriceNum = args.minPrice ? Number(args.minPrice) : null;

        const props = await propertiesService.queryProperties({
          search: searchQuery,
          type: args.type || null,
          minPrice: minPriceNum,
          maxPrice: maxPriceNum,
        }, { page: 1, limit: 15 });

        let list = props.data || [];

        // Strict post-filtering guarantees 100% price compliance
        if (maxPriceNum && maxPriceNum > 0) {
          list = list.filter(p => p.Price && Number(p.Price) <= maxPriceNum);
        }
        if (minPriceNum && minPriceNum > 0) {
          list = list.filter(p => p.Price && Number(p.Price) >= minPriceNum);
        }

        if (args.bedrooms && Number(args.bedrooms) > 0) {
          list = list.filter(p => p.Bedrooms && Number(p.Bedrooms) >= Number(args.bedrooms));
        }

        // Nếu người dùng hỏi đúng tên một căn nhà cụ thể -> chỉ trả về đúng 1 căn đó
        let isSingle = false;
        if (searchQuery && list.length > 0) {
          const sLower = searchQuery.toLowerCase();
          const exactMatch = list.find(p => p.Title && p.Title.toLowerCase().includes(sLower));
          if (exactMatch && (list.length === 1 || sLower.length >= 8)) {
            list = [exactMatch];
            isSingle = true;
          }
        }

        return { 
          status: 'success', 
          total: list.length,
          isSingleProduct: isSingle,
          data: list.slice(0, isSingle ? 1 : 4).map(p => ({
            id: p.PropertyId,
            title: p.Title,
            price: formatVND(p.Price),
            rawPrice: p.Price,
            area: p.Area,
            bedrooms: p.Bedrooms || 0,
            bathrooms: p.Bathrooms || 0,
            location: p.City || p.Address || 'Hồ Chí Minh',
            status: p.Status || 'Active',
            legalStatus: p.LegalStatus || 'Sổ hồng riêng',
            image: p.Image || null,
            url: `/chi-tiet-nha/${p.PropertyId}`
          }))
        };
      }
        
      case 'get_property_details': {
        if (!args.id) return { status: 'error', message: 'Thiếu mã ID bất động sản' };
        const prop = await propertiesService.getPropertyById(args.id);
        if (!prop) return { status: 'error', message: 'Không tìm thấy căn nhà này' };
        return {
          status: 'success',
          isSingleProduct: true,
          data: {
            id: prop.PropertyId,
            title: prop.Title,
            description: prop.Description,
            price: formatVND(prop.Price),
            rawPrice: prop.Price,
            area: prop.Area,
            bedrooms: prop.Bedrooms,
            bathrooms: prop.Bathrooms,
            address: prop.Address,
            city: prop.City,
            status: prop.Status,
            legalStatus: prop.LegalStatus || 'Sổ hồng riêng',
            image: prop.Image || (prop.images && prop.images[0]) || null,
            url: `/chi-tiet-nha/${prop.PropertyId}`
          }
        };
      }

      case 'search_designs': {
        const styleMapping = {
          'modern': 'Hiện đại',
          'hiện đại': 'Hiện đại',
          'hien dai': 'Hiện đại',
          'classic': 'Tân cổ điển',
          'neo-classical': 'Tân cổ điển',
          'tân cổ điển': 'Tân cổ điển',
          'tan co dien': 'Tân cổ điển',
          'japandi': 'Japandi',
          'indochine': 'Đông Dương',
          'đông dương': 'Đông Dương',
          'tropical': 'Nhiệt đới',
          'nhiệt đới': 'Nhiệt đới',
          'minimalist': 'Tối giản',
          'tối giản': 'Tối giản',
          'wabi sabi': 'Wabi Sabi',
          'cyberpunk': 'Cyberpunk'
        };
        const mappedStyle = (args.style && styleMapping[args.style.toLowerCase()]) || args.style || null;

        const allDesigns = await designsService.queryDesigns({
          style: mappedStyle
        });
        
        let filteredDesigns = allDesigns || [];
        const searchQuery = (args.search || '').trim();
        let isSingle = false;

        if (searchQuery) {
          const s = searchQuery.toLowerCase();
          filteredDesigns = filteredDesigns.filter(d => 
            (d.Title && d.Title.toLowerCase().includes(s)) ||
            (d.Style && d.Style.toLowerCase().includes(s))
          );
          if (filteredDesigns.length > 0 && s.length >= 8) {
            filteredDesigns = [filteredDesigns[0]];
            isSingle = true;
          }
        }

        return {
          status: 'success',
          total: filteredDesigns.length,
          isSingleProduct: isSingle,
          data: filteredDesigns.slice(0, isSingle ? 1 : 4).map(d => ({
            id: d.DesignId,
            title: d.Title,
            style: d.Style,
            price: formatVND(d.EstimatedCost),
            image: d.ThumbnailUrl || null,
            url: `/thiet-ke/${d.DesignId}`
          }))
        };
      }

      case 'get_design_details': {
        if (!args.id) return { status: 'error', message: 'Thiếu mã ID thiết kế' };
        const design = await designsService.getDesignById(args.id);
        if (!design) return { status: 'error', message: 'Không tìm thấy mẫu thiết kế này' };
        return {
          status: 'success',
          isSingleProduct: true,
          data: {
            id: design.DesignId,
            title: design.Title,
            description: design.Description,
            style: design.Style,
            estimatedCost: formatVND(design.EstimatedCost),
            image: design.ThumbnailUrl || null,
            url: `/thiet-ke/${design.DesignId}`
          }
        };
      }

      case 'search_lands': {
        const allLands = await landsService.getAllLands();
        let filteredLands = allLands || [];
        const searchQuery = (args.search || '').trim();
        let isSingle = false;
        
        if (searchQuery) {
          const s = searchQuery.toLowerCase();
          filteredLands = filteredLands.filter(l => 
            (l.Title && l.Title.toLowerCase().includes(s)) || 
            (l.City && l.City.toLowerCase().includes(s))
          );
          if (filteredLands.length > 0 && s.length >= 8) {
            filteredLands = [filteredLands[0]];
            isSingle = true;
          }
        }
        if (args.minPrice) {
          filteredLands = filteredLands.filter(l => l.Price >= args.minPrice);
        }
        if (args.maxPrice) {
          filteredLands = filteredLands.filter(l => l.Price <= args.maxPrice);
        }

        return {
          status: 'success',
          total: filteredLands.length,
          isSingleProduct: isSingle,
          data: filteredLands.slice(0, isSingle ? 1 : 4).map(l => ({
            id: l.LandId,
            title: l.Title,
            price: formatVND(l.Price),
            area: l.Area,
            location: l.City,
            image: l.ThumbnailUrl || null,
            url: `/mua-dat/${l.LandId}`
          }))
        };
      }

      case 'get_land_details': {
        if (!args.id) return { status: 'error', message: 'Thiếu mã ID lô đất' };
        const land = await landsService.getLandById(args.id);
        if (!land) return { status: 'error', message: 'Không tìm thấy lô đất' };
        return {
          status: 'success',
          data: {
            id: land.LandId,
            title: land.Title,
            price: formatVND(land.Price),
            area: land.Area,
            location: land.City,
            url: `/mua-dat/${land.LandId}`
          }
        };
      }

      case 'search_architects': {
        const res = await architectsService.queryArchitects({});
        let list = res.data || [];
        if (args.search) {
          const s = args.search.toLowerCase();
          list = list.filter(a => a.Name && a.Name.toLowerCase().includes(s));
        }
        return {
          status: 'success',
          total: list.length,
          data: list.slice(0, 5).map(a => ({
            id: a.ArchitectId,
            name: a.Name,
            email: a.Email,
            phone: a.Phone,
            url: `/kien-truc-su/${a.ArchitectId}`
          }))
        };
      }

      case 'search_areas': {
        const query = args.query || '';
        const areas = await areasService.searchAreas(query);
        return {
          status: 'success',
          total: areas.length,
          data: areas.slice(0, 4).map(a => ({
            id: a.AreaId,
            name: a.Name,
            city: a.City,
            slug: a.Slug,
            url: `/kham-pha-khu-vuc/${a.Slug || a.AreaId}`
          }))
        };
      }

      // ─── AUTHENTICATED USER TOOLS ───
      case 'get_user_orders': {
        if (!userId) {
          return {
            status: 'unauthorized',
            message: 'Bạn vui lòng [Đăng nhập vào tài khoản](/dang-nhap) để tra cứu thông tin đơn hàng cá nhân một cách an toàn và bảo mật nhé! [NAVIGATE:/dang-nhap]'
          };
        }
        const orders = await ordersService.getOrdersByUser(userId);
        return {
          status: 'success',
          total: orders.length,
          data: orders.slice(0, 5).map(o => ({
            orderId: o.OrderId,
            totalAmount: formatVND(o.TotalAmount),
            status: o.Status,
            createdAt: o.CreatedAt,
            url: `/dashboard/don-mua-dich-vu/${o.OrderId}`
          }))
        };
      }

      case 'get_user_consultations': {
        if (!userId) {
          return {
            status: 'unauthorized',
            message: 'Bạn vui lòng [Đăng nhập vào tài khoản](/dang-nhap) để tra cứu các yêu cầu tư vấn đã gửi. [NAVIGATE:/dang-nhap]'
          };
        }
        const consultations = await consultationsService.getConsultationsByUser(userId);
        return {
          status: 'success',
          total: consultations.length,
          data: consultations.slice(0, 5).map(c => ({
            requestId: c.RequestId,
            status: c.Status,
            notes: c.Notes,
            createdAt: c.CreatedAt,
            url: '/quan-ly-tu-van'
          }))
        };
      }

      case 'get_user_projects': {
        if (!userId) {
          return {
            status: 'unauthorized',
            message: 'Bạn vui lòng [Đăng nhập vào tài khoản](/dang-nhap) để xem danh sách dự án xây dựng cá nhân. [NAVIGATE:/dang-nhap]'
          };
        }
        const projects = await projectsService.getMyProjects(userId);
        return {
          status: 'success',
          total: projects.length,
          data: projects.slice(0, 5).map(p => ({
            projectId: p.ProjectId,
            title: p.Title,
            status: p.Status,
            budget: formatVND(p.Budget),
            url: `/my-projects/${p.ProjectId}`
          }))
        };
      }

      case 'get_followed_architects': {
        if (!userId) {
          return {
            status: 'unauthorized',
            message: 'Bạn vui lòng [Đăng nhập vào tài khoản](/dang-nhap) để xem danh sách kiến trúc sư đang theo dõi. [NAVIGATE:/dang-nhap]'
          };
        }
        const res = await architectsService.getFollowedArchitects(userId);
        return {
          status: 'success',
          total: res.total,
          data: (res.data || []).map(a => ({
            architectId: a.ArchitectId,
            name: a.Name,
            url: `/kien-truc-su/${a.ArchitectId}`
          }))
        };
      }

      case 'get_website_guide': {
        const topic = args.topic || '';
        const guideContent = getRelevantKnowledge(topic);
        return {
          status: 'success',
          data: guideContent || 'Bạn có thể xem các trang chính của HomeMatch tại menu thanh điều hướng.'
        };
      }

      default:
        return { status: 'error', message: `Công cụ ${name} không tồn tại` };
    }
  } catch (error) {
    console.error(`Tool execution error [${name}]:`, error);
    return { status: 'error', message: error.message };
  }
};

module.exports = {
  TOOLS,
  executeTool
};
