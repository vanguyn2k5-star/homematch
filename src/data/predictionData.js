export const PREDICTION_DATA = {
  'hcm': {
    id: 'hcm',
    name: 'TP. Hồ Chí Minh',
    city: 'TP. Hồ Chí Minh',
    type: 'all',
    stats: {
      averagePrice: 72.4, // triệu/m2
      growthRate: 12.8,
      interestScore: 85,
      transactionVolume: 1248,
      rentalYield: 5.6
    },
    history: [
      { year: '2022', history: 48.2 },
      { year: '2023', history: 55.1 },
      { year: '2024', history: 63.8 },
      { year: '2025', history: 72.4 }
    ],
    forecast: [
      { year: '2025', prediction: 72.4 },
      { year: '2026', prediction: 81.6 },
      { year: '2027', prediction: 92.3 },
      { year: '2028', prediction: 104.7 }
    ],
    transactions: [
      { quarter: 'Q1/24', volume: 850, value: 3200 },
      { quarter: 'Q2/24', volume: 920, value: 3800 },
      { quarter: 'Q3/24', volume: 1100, value: 4500 },
      { quarter: 'Q4/24', volume: 1248, value: 5200 },
    ],
    rentalData: {
      yieldHistory: [
        { year: '2022', yield: 4.2, bankRate: 6.5 },
        { year: '2023', yield: 4.5, bankRate: 5.5 },
        { year: '2024', yield: 5.2, bankRate: 4.8 },
        { year: '2025', yield: 5.6, bankRate: 4.5 },
      ],
      topAreas: [
        { id: 'quan-1', name: 'Quận 1', yield: 6.2, demand: 'Rất cao' },
        { id: 'thu-duc', name: 'TP. Thủ Đức', yield: 5.8, demand: 'Cao' },
        { id: 'quan-7', name: 'Quận 7', yield: 5.5, demand: 'Cao' },
      ]
    },
    demographics: [
      { group: '25-34 tuổi', percentage: 45 },
      { group: '35-44 tuổi', percentage: 35 },
      { group: '45-54 tuổi', percentage: 15 },
      { group: 'Khác', percentage: 5 }
    ],
    upcomingProjects: [
      { id: 'p1', name: 'The Global City', type: 'Khu đô thị', units: 10000, launchDate: 'Q3/2025' },
      { id: 'p2', name: 'Vinhomes Grand Park - Phân khu mới', type: 'Căn hộ', units: 5000, launchDate: 'Q4/2025' },
      { id: 'p3', name: 'Eaton Park', type: 'Căn hộ cao cấp', units: 2000, launchDate: 'Q2/2025' },
    ],
    infrastructureProjects: [
      { id: 'i1', name: 'Tuyến Metro số 1', status: 'Sắp hoàn thành', impact: 'Rất cao', progress: 98 },
      { id: 'i2', name: 'Vành đai 3', status: 'Đang thi công', impact: 'Cao', progress: 45 },
      { id: 'i3', name: 'Nút giao An Phú', status: 'Đang thi công', impact: 'Trung bình', progress: 60 },
    ],
    potentialAreas: [
      { id: 'thu-duc', name: 'TP. Thủ Đức', type: 'Thành phố trực thuộc', price: 85.2, growth: 15.4, potential: 92, lat: 10.8494, lng: 106.7537 },
      { id: 'quan-7', name: 'Quận 7', type: 'Quận', price: 92.5, growth: 10.2, potential: 85, lat: 10.7339, lng: 106.7266 },
      { id: 'quan-9', name: 'Quận 9 (Cũ)', type: 'Quận', price: 65.8, growth: 18.2, potential: 95, lat: 10.8282, lng: 106.8140 }
    ],
    supplyDemand: [
      { month: 'T1', supply: 120, demand: 150 },
      { month: 'T2', supply: 130, demand: 180 },
      { month: 'T3', supply: 140, demand: 210 },
      { month: 'T4', supply: 155, demand: 250 },
      { month: 'T5', supply: 170, demand: 220 },
      { month: 'T6', supply: 190, demand: 280 }
    ],
    keyFactors: [
      { icon: 'Train', title: 'Tuyến Metro số 1', desc: 'Dự kiến vận hành 2024, tác động lớn đến giá BĐS dọc tuyến', impact: 'high' },
      { icon: 'Building2', title: 'Khu đô thị mới', desc: 'Các dự án phức hợp lớn đang triển khai tại Đông Sài Gòn', impact: 'high' },
      { icon: 'Road', title: 'Vành đai 3', desc: 'Đẩy mạnh thi công, cải thiện kết nối liên vùng', impact: 'medium' }
    ],
    marketIndex: {
      liquidity: 78,
      risk: 42,
      profitability: 85
    },
    searchTrends: [
      { name: 'Căn hộ', value: 45 },
      { name: 'Đất nền', value: 30 },
      { name: 'Nhà phố', value: 25 }
    ]
  },
  'hn': {
    id: 'hn',
    name: 'Hà Nội',
    city: 'Hà Nội',
    type: 'all',
    stats: {
      averagePrice: 65.2, // triệu/m2
      growthRate: 14.5,
      interestScore: 82,
      transactionVolume: 980,
      rentalYield: 5.1
    },
    history: [
      { year: '2022', history: 42.1 },
      { year: '2023', history: 48.5 },
      { year: '2024', history: 56.3 },
      { year: '2025', history: 65.2 }
    ],
    forecast: [
      { year: '2025', prediction: 65.2 },
      { year: '2026', prediction: 74.8 },
      { year: '2027', prediction: 85.1 },
      { year: '2028', prediction: 96.5 }
    ],
    transactions: [
      { quarter: 'Q1/24', volume: 650, value: 2100 },
      { quarter: 'Q2/24', volume: 720, value: 2400 },
      { quarter: 'Q3/24', volume: 850, value: 2900 },
      { quarter: 'Q4/24', volume: 980, value: 3400 },
    ],
    rentalData: {
      yieldHistory: [
        { year: '2022', yield: 3.8, bankRate: 6.5 },
        { year: '2023', yield: 4.1, bankRate: 5.5 },
        { year: '2024', yield: 4.8, bankRate: 4.8 },
        { year: '2025', yield: 5.1, bankRate: 4.5 },
      ],
      topAreas: [
        { id: 'cau-giay', name: 'Cầu Giấy', yield: 5.8, demand: 'Rất cao' },
        { id: 'thanh-xuan', name: 'Thanh Xuân', yield: 5.4, demand: 'Cao' },
        { id: 'nam-tu-liem', name: 'Nam Từ Liêm', yield: 5.2, demand: 'Cao' },
      ]
    },
    demographics: [
      { group: '25-34 tuổi', percentage: 40 },
      { group: '35-44 tuổi', percentage: 38 },
      { group: '45-54 tuổi', percentage: 17 },
      { group: 'Khác', percentage: 5 }
    ],
    upcomingProjects: [
      { id: 'p1', name: 'Vinhomes Smart City (Mới)', type: 'Căn hộ', units: 8000, launchDate: 'Q4/2025' },
      { id: 'p2', name: 'KĐT Đông Anh', type: 'Khu đô thị', units: 5000, launchDate: 'Q1/2026' },
      { id: 'p3', name: 'Starlake Giai đoạn 2', type: 'Biệt thự/Căn hộ', units: 1500, launchDate: 'Q3/2025' },
    ],
    infrastructureProjects: [
      { id: 'i1', name: 'Vành đai 4', status: 'Đang thi công', impact: 'Rất cao', progress: 30 },
      { id: 'i2', name: 'Metro Nhổn - Ga HN', status: 'Đang vận hành trên cao', impact: 'Cao', progress: 85 },
      { id: 'i3', name: 'Cầu Trần Hưng Đạo', status: 'Chuẩn bị khởi công', impact: 'Trung bình', progress: 10 },
    ],
    potentialAreas: [
      { id: 'gia-lam', name: 'Gia Lâm', type: 'Huyện', price: 45.5, growth: 18.5, potential: 90, lat: 21.0264, lng: 105.9405 },
      { id: 'dong-anh', name: 'Đông Anh', type: 'Huyện', price: 52.3, growth: 20.1, potential: 94, lat: 21.1448, lng: 105.8398 },
      { id: 'nam-tu-liem', name: 'Nam Từ Liêm', type: 'Quận', price: 78.5, growth: 12.4, potential: 85, lat: 21.0125, lng: 105.7607 }
    ],
    supplyDemand: [
      { month: 'T1', supply: 100, demand: 140 },
      { month: 'T2', supply: 110, demand: 160 },
      { month: 'T3', supply: 125, demand: 190 },
      { month: 'T4', supply: 140, demand: 210 },
      { month: 'T5', supply: 150, demand: 190 },
      { month: 'T6', supply: 165, demand: 240 }
    ],
    keyFactors: [
      { icon: 'Map', title: 'Lên quận 2025', desc: 'Đông Anh, Gia Lâm chuẩn bị lên quận, đẩy giá đất nền', impact: 'high' },
      { icon: 'Road', title: 'Vành đai 4', desc: 'Khởi công VĐ4 tạo động lực cho các vùng ven', impact: 'high' }
    ],
    marketIndex: {
      liquidity: 72,
      risk: 45,
      profitability: 88
    },
    searchTrends: [
      { name: 'Căn hộ', value: 50 },
      { name: 'Đất nền', value: 35 },
      { name: 'Nhà phố', value: 15 }
    ]
  },
  'thu-duc': {
    id: 'thu-duc',
    name: 'Thủ Đức',
    city: 'TP. Hồ Chí Minh',
    type: 'all',
    stats: {
      averagePrice: 85.2, // triệu/m2
      growthRate: 15.4,
      interestScore: 92,
      transactionVolume: 450,
      rentalYield: 4.8
    },
    history: [
      { year: '2022', history: 58.5 },
      { year: '2023', history: 68.2 },
      { year: '2024', history: 76.8 },
      { year: '2025', history: 85.2 }
    ],
    forecast: [
      { year: '2025', prediction: 85.2 },
      { year: '2026', prediction: 98.5 },
      { year: '2027', prediction: 112.4 },
      { year: '2028', prediction: 125.8 }
    ],
    transactions: [
      { quarter: 'Q1/24', volume: 250, value: 1200 },
      { quarter: 'Q2/24', volume: 290, value: 1500 },
      { quarter: 'Q3/24', volume: 380, value: 1900 },
      { quarter: 'Q4/24', volume: 450, value: 2400 },
    ],
    rentalData: {
      yieldHistory: [
        { year: '2022', yield: 3.5, bankRate: 6.5 },
        { year: '2023', yield: 3.8, bankRate: 5.5 },
        { year: '2024', yield: 4.4, bankRate: 4.8 },
        { year: '2025', yield: 4.8, bankRate: 4.5 },
      ],
      topAreas: [
        { id: 'thu-thiem', name: 'Thủ Thiêm', yield: 4.2, demand: 'Cao' },
        { id: 'thao-dien', name: 'Thảo Điền', yield: 5.5, demand: 'Rất cao' },
        { id: 'khu-cong-nghe-cao', name: 'Khu CNC', yield: 5.8, demand: 'Cao' },
      ]
    },
    demographics: [
      { group: '25-34 tuổi', percentage: 55 },
      { group: '35-44 tuổi', percentage: 25 },
      { group: '45-54 tuổi', percentage: 15 },
      { group: 'Khác', percentage: 5 }
    ],
    upcomingProjects: [
      { id: 'p1', name: 'Lotte Eco Smart City', type: 'Phức hợp', units: 3000, launchDate: 'Q4/2025' },
      { id: 'p2', name: 'The Global City', type: 'Khu đô thị', units: 10000, launchDate: 'Q3/2025' },
      { id: 'p3', name: 'King Crown Infinity', type: 'Căn hộ cao cấp', units: 724, launchDate: 'Q2/2025' },
    ],
    infrastructureProjects: [
      { id: 'i1', name: 'Tuyến Metro số 1', status: 'Sắp hoàn thành', impact: 'Rất cao', progress: 98 },
      { id: 'i2', name: 'Vành đai 2', status: 'Đang thi công', impact: 'Cao', progress: 50 },
      { id: 'i3', name: 'Cầu Thủ Thiêm 4', status: 'Lên kế hoạch', impact: 'Trung bình', progress: 5 },
    ],
    potentialAreas: [
      { id: 'thu-thiem', name: 'Thủ Thiêm', type: 'Phường', price: 150.5, growth: 12.5, potential: 98, lat: 10.7712, lng: 106.7212 },
      { id: 'phu-huu', name: 'Phú Hữu', type: 'Phường', price: 65.2, growth: 22.4, potential: 95, lat: 10.7981, lng: 106.7915 },
      { id: 'truong-tho', name: 'Trường Thọ', type: 'Phường', price: 75.8, growth: 18.6, potential: 90, lat: 10.8322, lng: 106.7588 }
    ],
    supplyDemand: [
      { month: 'T1', supply: 50, demand: 80 },
      { month: 'T2', supply: 55, demand: 95 },
      { month: 'T3', supply: 65, demand: 120 },
      { month: 'T4', supply: 70, demand: 150 },
      { month: 'T5', supply: 85, demand: 140 },
      { month: 'T6', supply: 90, demand: 180 }
    ],
    keyFactors: [
      { icon: 'Building2', title: 'Trung tâm tài chính mới', desc: 'Thủ Thiêm đang hình thành CBD mới của TP.HCM', impact: 'high' },
      { icon: 'Road', title: 'Vành đai 2', desc: 'Khép kín vành đai 2 đi qua Thủ Đức', impact: 'medium' }
    ],
    marketIndex: {
      liquidity: 82,
      risk: 35,
      profitability: 90
    },
    searchTrends: [
      { name: 'Căn hộ cao cấp', value: 60 },
      { name: 'Nhà phố thương mại', value: 25 },
      { name: 'Đất nền', value: 15 }
    ],
    // Expanded data for detailed prediction view
    areaInfo: {
      location: 'TP. Thủ Đức, TP. HCM',
      size: '6.12 km²',
      population: '52.689 người',
      density: '8.612 người/km²',
      developmentType: 'Khu dân cư cao cấp',
      highlights: 'Khu đô thị hiện đại, dân trí cao, nhiều người nước ngoài sinh sống.'
    },
    confidence: {
      score: 8.7,
      level: 'high',
      explanation: 'Khu vực An Phú - Thảo Điền được đánh giá rất tốt về tiềm năng tăng trưởng trong 3-5 năm tới dựa trên dữ liệu giao dịch ổn định và hạ tầng rõ ràng.',
      stats: {
        potential: 9.2,
        infrastructure: 8.5,
        amenities: 8.8,
        environment: 8.5,
        liquidity: 8.3
      }
    },
    methodology: {
      modelName: 'HomeMatch Forecast AI',
      version: 'v2.4.1',
      dataSources: ['HomeMatch Analytics', 'Batdongsan.com.vn', 'Sở Xây dựng TP.HCM', 'Google Maps'],
      updatedAt: '20/05/2025',
      forecastHorizon: '5 năm'
    },
    assumptions: [
      'Xu hướng thị trường bất động sản giữ mức ổn định',
      'Lãi suất ngân hàng duy trì ở mức 4.5% - 5.5%',
      'Tuyến Metro số 1 đi vào hoạt động đúng tiến độ'
    ],
    risks: [
      'Thanh khoản có thể giảm nhẹ trong ngắn hạn',
      'Cạnh tranh nguồn cung từ các phân khu mới'
    ],
    amenities: [
      { id: 1, name: 'Vincom Mega Mall Thảo Điền', type: 'Trung tâm thương mại', distance: '1.2 km' },
      { id: 2, name: 'Trường Quốc tế AIS', type: 'Trường học', distance: '500 m' },
      { id: 3, name: 'Bệnh viện Quốc tế Mỹ (AIH)', type: 'Bệnh viện', distance: '2.5 km' },
      { id: 4, name: 'Công viên Thanh Đa', type: 'Công viên', distance: '3.0 km' }
    ]
  }
};

export const SEARCH_SUGGESTIONS = [
  { id: 'hcm', name: 'TP. Hồ Chí Minh', type: 'city' },
  { id: 'hn', name: 'Hà Nội', type: 'city' },
  { id: 'thu-duc', name: 'Thủ Đức', parent: 'TP. Hồ Chí Minh', type: 'district' },
  { id: 'quan-7', name: 'Quận 7', parent: 'TP. Hồ Chí Minh', type: 'district' },
  { id: 'gia-lam', name: 'Gia Lâm', parent: 'Hà Nội', type: 'district' },
  { id: 'dong-anh', name: 'Đông Anh', parent: 'Hà Nội', type: 'district' },
  { id: 'thu-thiem', name: 'Thủ Thiêm', parent: 'Thủ Đức', type: 'ward' },
  { id: 'phu-huu', name: 'Phú Hữu', parent: 'Thủ Đức', type: 'ward' },
];
