const HOMEMATCH_ROUTES = [
  {
    path: '/',
    name: 'Trang chủ',
    description: 'Trang thông tin tổng quan, tìm kiếm nhanh nhà/đất/thiết kế, bất động sản nổi bật, kiến trúc sư hàng đầu và tin tức mới nhất.',
    userActions: ['Tìm kiếm nhanh', 'Xem danh mục bất động sản', 'Xem bài viết tin tức', 'Điều hướng tới các phân hệ']
  },
  {
    path: '/mua-nha',
    name: 'Mua nhà',
    description: 'Danh sách nhà phố, biệt thự, căn hộ chung cư đang mở bán có đầy đủ thông tin pháp lý, hình ảnh, diện tích, giá và tọa độ vị trí.',
    userActions: ['Lọc theo loại hình (Nhà phố, Biệt thự, Căn hộ, Shophouse)', 'Lọc khoảng giá, số phòng ngủ, diện tích', 'Xem chi tiết nhà', 'Lưu yêu thích']
  },
  {
    path: '/chi-tiet-nha/:id',
    name: 'Chi tiết nhà',
    description: 'Thông tin chuyên sâu của một căn nhà: hình ảnh thực tế, giá bán, tiện ích, vị trí bản đồ, mặt bằng và thông tin kiến trúc sư/người đăng.',
    userActions: ['Xem thông số chi tiết', 'Đặt lịch hẹn tư vấn', 'Xem vị trí trên bản đồ', 'So sánh giá']
  },
  {
    path: '/mua-dat',
    name: 'Mua đất',
    description: 'Kho đất nền, đất thổ cư, đất phân lô tại các khu vực trọng điểm với thông tin diện tích, pháp lý và đơn giá m².',
    userActions: ['Lọc đất theo khu vực, tầm giá, diện tích', 'Xem thông tin pháp lý (Sổ đỏ, Sổ hồng)', 'Xem chi tiết đất']
  },
  {
    path: '/chi-tiet-dat/:id',
    name: 'Chi tiết đất',
    description: 'Thông tin chi tiết một lô đất cụ thể, pháp lý, quy hoạch và tư vấn kiến trúc xây dựng phù hợp.',
    userActions: ['Xem quy hoạch', 'Nhận tư vấn xây dựng trên lô đất', 'Liên hệ tư vấn']
  },
  {
    path: '/thiet-ke',
    name: 'Mẫu thiết kế kiến trúc',
    description: 'Thư viện mẫu thiết kế nhà phố, biệt thự, nhà vườn với đa dạng phong cách: Hiện đại (Modern), Tối giản (Minimalist), Cổ điển (Classic), Japandi, Indochine, Wabi Sabi, Tropical.',
    userActions: ['Tìm theo phong cách thiết kế', 'Xem chi phí dự toán xây dựng ước tính', 'Xem bản vẽ công năng', 'Tùy chỉnh thiết kế']
  },
  {
    path: '/thiet-ke/:id',
    name: 'Chi tiết thiết kế',
    description: 'Xem toàn bộ bộ sưu tập ảnh 3D, mặt bằng các tầng, dự toán chi phí xây dựng, thông tin kiến trúc sư sáng tác và đặt mua/tư vấn bản vẽ.',
    userActions: ['Xem chi tiết công năng từng tầng', 'Tùy chỉnh thiết kế (/thiet-ke/:id/tuy-chinh)', 'Gửi yêu cầu tư vấn với kiến trúc sư']
  },
  {
    path: '/thiet-ke/:id/tuy-chinh',
    name: 'Tùy chỉnh thiết kế',
    description: 'Công cụ cho phép điều chỉnh kích thước đất, phong cách nội thất, số phòng và nhận báo giá dự toán tự động.',
    userActions: ['Thay đổi thông số mặt bằng', 'Chọn vật liệu hoàn thiện', 'Lưu phương án tùy chỉnh']
  },
  {
    path: '/so-sanh-thiet-ke',
    name: 'So sánh thiết kế',
    description: 'Công cụ so sánh trực quan từ 2 đến 3 mẫu thiết kế về chi phí, diện tích xây dựng, số phòng và phong cách kiến trúc.',
    userActions: ['Chọn các mẫu cần so sánh', 'Xem bảng đối chiếu ưu - nhược điểm']
  },
  {
    path: '/kien-truc-su',
    name: 'Danh bạ Kiến trúc sư',
    description: 'Hồ sơ các kiến trúc sư, chuyên gia thiết kế uy tín được xác thực trên HomeMatch kèm số năm kinh nghiệm, đánh giá và các dự án đã thực hiện.',
    userActions: ['Tìm kiếm KTS theo tên/khu vực', 'Xem hồ sơ chi tiết', 'Theo dõi (Follow) KTS', 'Gửi yêu cầu tư vấn trực tiếp']
  },
  {
    path: '/kien-truc-su/:id',
    name: 'Hồ sơ kiến trúc sư',
    description: 'Trang cá nhân của Kiến trúc sư: giới thiệu, portfolio dự án, phong cách thế mạnh, chứng chỉ hành nghề và form liên hệ.',
    userActions: ['Xem portfolio dự án', 'Đọc đánh giá của khách hàng', 'Nhấn Theo dõi KTS', 'Gửi yêu cầu tư vấn']
  },
  {
    path: '/yeu-cau-tu-van',
    name: 'Yêu cầu tư vấn thiết kế',
    description: 'Biểu mẫu gửi yêu cầu tư vấn: nhập thông tin lô đất, phong cách mong muốn, ngân sách dự kiến và thời gian liên hệ thuận tiện.',
    userActions: ['Gửi thông tin nhu cầu', 'Đính kèm tệp nếu có', 'Nhận lịch hẹn liên hệ từ KTS/chuyên gia']
  },
  {
    path: '/quan-ly-tu-van',
    name: 'Quản lý yêu cầu tư vấn',
    description: 'Theo dõi tiến độ các cuộc hẹn tư vấn, trạng thái xác nhận và trao đổi ghi chú với kiến trúc sư.',
    userActions: ['Xem danh sách lịch hẹn', 'Xem chi tiết ghi chú tư vấn', 'Nhận phản hồi từ KTS']
  },
  {
    path: '/du-toan/xay-nha',
    name: 'Dự toán xây nhà',
    description: 'Công cụ ước tính chi phí xây dựng dựa trên diện tích sàn, số tầng, loại móng, mái và mức độ hoàn thiện (Trung bình, Khá, Cao cấp).',
    userActions: ['Nhập diện tích và số tầng', 'Chọn mức vật liệu hoàn thiện', 'Xem bóc tách chi phí thô và hoàn thiện']
  },
  {
    path: '/du-doan',
    name: 'Dự đoán & Phân tích thị trường AI',
    description: 'Báo cáo xu hướng giá bất động sản theo từng khu vực, tỷ lệ tăng trưởng dự kiến và đánh giá tiềm năng đầu tư bằng AI.',
    userActions: ['Xem biểu đồ biến động giá', 'Xem tiềm năng phát triển hạ tầng từng quận/huyện', 'Phân tích xu hướng đầu tư']
  },
  {
    path: '/kham-pha-khu-vuc',
    name: 'Khám phá khu vực',
    description: 'Bản đồ và số liệu chi tiết về tiện ích, trường học, bệnh viện, mật độ giao thông và mức giá trung bình của từng khu vực.',
    userActions: ['Tìm kiếm theo tên quận/thành phố', 'Xem giá trung bình m²', 'Xem danh sách nhà đất trong khu vực']
  },
  {
    path: '/hanh-trinh-cua-toi',
    name: 'Hành trình của tôi (My Journey)',
    description: 'Tính năng đồng hành theo dõi tiến trình từ lúc tìm đất, chọn thiết kế, xin phép xây dựng đến giám sát thi công và hoàn công.',
    userActions: ['Theo dõi các mốc giai đoạn', 'Kiểm tra checklist công việc', 'Cập nhật tiến độ dự án cá nhân']
  },
  {
    path: '/dashboard/don-mua-dich-vu',
    name: 'Đơn hàng & Dịch vụ của tôi',
    description: 'Quản lý các đơn mua bản vẽ thiết kế, hồ sơ xin phép xây dựng và dịch vụ tư vấn đã thanh toán hoặc đang xử lý.',
    userActions: ['Kiểm tra trạng thái đơn hàng', 'Tải bản vẽ đã mua', 'Xem lịch sử thanh toán']
  },
  {
    path: '/dashboard/quan-ly-du-an',
    name: 'Quản lý dự án của tôi',
    description: 'Không gian làm việc quản lý các dự án xây dựng của gia chủ: hợp đồng, nhật ký công trình, danh sách việc cần làm (tasks) và ngân sách.',
    userActions: ['Tạo dự án mới', 'Theo dõi công việc cần làm', 'Theo dõi giải ngân ngân sách']
  },
  {
    path: '/dashboard/yeu-thich',
    name: 'Mục yêu thích',
    description: 'Danh sách các căn nhà, lô đất và mẫu thiết kế mà người dùng đã bấm lưu lại để theo dõi.',
    userActions: ['Xem lại các mục đã lưu', 'Bỏ lưu hoặc chuyển sang so sánh']
  },
  {
    path: '/dashboard/kts-theo-doi',
    name: 'Kiến trúc sư đang theo dõi',
    description: 'Danh sách các kiến trúc sư mà người dùng quan tâm để cập nhật ngay khi họ ra mắt mẫu thiết kế mới.',
    userActions: ['Xem danh sách KTS đã follow', 'Bỏ theo dõi', 'Liên hệ nhanh']
  },
  {
    path: '/dashboard/vi-giao-dich',
    name: 'Ví giao dịch HomeMatch',
    description: 'Ví điện tử nội bộ quản lý số dư, nạp rút tiền, thanh toán đặt cọc mua nhà đất hoặc thanh toán dịch vụ thiết kế.',
    userActions: ['Xem số dư ví', 'Nạp tiền vào ví', 'Xem lịch sử biến động số dư']
  },
  {
    path: '/dang-nhap',
    name: 'Đăng nhập tài khoản',
    description: 'Trang đăng nhập tài khoản HomeMatch bằng Email/Mật khẩu, Google hoặc Facebook.',
    userActions: ['Đăng nhập', 'Đăng ký tài khoản mới (/dang-ky)', 'Khôi phục mật khẩu']
  }
];

const ESTIMATION_BENCHMARKS = `
QUY CHUẨN DỰ TOÁN THAM KHẢO TẠI VIỆT NAM (Dành cho AI giải thích cho khách):
1. Đơn giá xây dựng phần thô và nhân công hoàn thiện:
   - Nhà phố thông thường: 3.800.000 – 4.200.000 VNĐ/m²
   - Biệt thự, nhà phong cách tân cổ điển: 4.200.000 – 5.000.000 VNĐ/m²
2. Đơn giá xây nhà trọn gói (Chìa khóa trao tay):
   - Gói tiết kiệm / cơ bản: 5.500.000 – 6.500.000 VNĐ/m²
   - Gói tiêu chuẩn / khá: 6.800.000 – 8.000.000 VNĐ/m²
   - Gói cao cấp: 8.500.000 – 12.000.000+ VNĐ/m²
3. Cách tính hệ số diện tích xây dựng phổ biến:
   - Móng (móng băng/móng cọc): tính khoảng 30% – 50% diện tích sàn
   - Các tầng trệt, lầu: tính 100% diện tích sàn
   - Mái tôn: 30%, mái ngói kèo sắt: 50% – 70%, mái bê tông cốt thép: 50%
   - Ban công / sân thượng: 50%
4. LƯU Ý BẮT BUỘC KHI TRẢ LỜI KHÁCH HÀNG:
   - Luôn giải thích rõ đây là mức dự toán sơ bộ tham khảo để lập ngân sách.
   - Chi phí thực tế sẽ phụ thuộc vào địa chất móng, đường vận chuyển vật tư, phong cách kiến trúc và mức vật liệu hoàn thiện.
   - Khuyên khách hàng dùng công cụ tại /du-toan/xay-nha để tính tự động.
`;

const WEBSITE_GUIDES = [
  {
    id: 'buy_house',
    keywords: ['tìm nhà', 'mua nhà', 'căn hộ', 'biệt thự', 'nhà phố', 'xem nhà', 'lọc nhà', 'shophouse'],
    title: 'Cách tìm kiếm và xem nhà trên HomeMatch',
    route: '/mua-nha',
    steps: [
      'Truy cập mục [Mua nhà](/mua-nha).',
      'Sử dụng bộ lọc ở thanh công cụ: chọn Loại hình (Nhà phố, Biệt thự, Căn hộ, Shophouse), Khoảng giá (dưới 3 tỷ, 3-6 tỷ...), Khu vực (Quận/Huyện), và Số phòng ngủ.',
      'Nhấp vào căn nhà bạn quan tâm để xem hình ảnh thực tế, video 360 tour, thông số diện tích và pháp lý sổ hồng.',
      'Bấm nút "Đặt lịch xem nhà" hoặc "Liên hệ" để kết nối với bên bán hoặc chuyên viên tư vấn.'
    ]
  },
  {
    id: 'buy_land',
    keywords: ['tìm đất', 'mua đất', 'đất nền', 'thổ cư', 'lô đất', 'sổ đỏ', 'quy hoạch'],
    title: 'Cách tìm kiếm và mua đất nền trên HomeMatch',
    route: '/mua-dat',
    steps: [
      'Vào mục [Mua đất](/mua-dat).',
      'Lọc theo Tỉnh/Thành, Quận/Huyện, Khoảng giá và Diện tích mong muốn.',
      'Xem kỹ thông tin pháp lý (Sổ đỏ, Đất thổ cư, Tình trạng pháp lý) trên từng lô đất.',
      'Bấm xem chi tiết để tra cứu quy hoạch và nhận gợi ý mẫu thiết kế nhà phù hợp với kích thước đất.'
    ]
  },
  {
    id: 'designs',
    keywords: ['mẫu thiết kế', 'bản vẽ', 'kiến trúc', 'phong cách', 'hiện đại', 'japandi', 'indochine', 'classic', 'tân cổ điển'],
    title: 'Cách tra cứu mẫu thiết kế kiến trúc',
    route: '/thiet-ke',
    steps: [
      'Truy cập mục [Mẫu thiết kế](/thiet-ke).',
      'Chọn phong cách yêu thích: Hiện đại (Modern), Tối giản (Minimalist), Tân cổ điển (Classic), Japandi hoặc Đông Dương (Indochine).',
      'Bấm vào mẫu thiết kế để xem toàn bộ phối cảnh 3D mặt tiền, mặt bằng bố trí công năng các tầng và dự toán chi phí tham khảo.',
      'Bạn có thể bấm "Tùy chỉnh thiết kế" để chỉnh lại theo kích thước đất của mình.'
    ]
  },
  {
    id: 'customize_design',
    keywords: ['tùy chỉnh', 'chỉnh sửa thiết kế', 'sửa bản vẽ', 'thay đổi thiết kế'],
    title: 'Cách tùy chỉnh mẫu thiết kế online',
    route: '/thiet-ke',
    steps: [
      'Chọn mẫu thiết kế bạn ưng ý tại [Mẫu thiết kế](/thiet-ke).',
      'Trên trang chi tiết thiết kế, bấm nút "Tùy chỉnh thiết kế" (hoặc truy cập `/thiet-ke/:id/tuy-chinh`).',
      'Nhập diện tích lô đất thực tế của bạn, số tầng mong muốn, số phòng ngủ, và chọn mức vật liệu hoàn thiện.',
      'Hệ thống sẽ tự động cập nhật phối cảnh mô phỏng và tính lại bảng dự toán chi phí ngay lập tức.'
    ]
  },
  {
    id: 'compare_designs',
    keywords: ['so sánh', 'so sánh thiết kế', 'đối chiếu bản vẽ', 'chọn mẫu nào'],
    title: 'Cách so sánh các mẫu thiết kế',
    route: '/so-sanh-thiet-ke',
    steps: [
      'Vào trang [So sánh thiết kế](/so-sanh-thiet-ke).',
      'Chọn từ 2 đến 3 mẫu thiết kế mà bạn đang phân vân.',
      'Xem bảng so sánh song song chi tiết về: Dự toán chi phí, Diện tích xây dựng, Số phòng ngủ/phòng vệ sinh, Phong cách kiến trúc và Ưu - nhược điểm của từng phương án.'
    ]
  },
  {
    id: 'architects',
    keywords: ['kiến trúc sư', 'kts', 'chuyên gia thiết kế', 'tìm kts', 'theo dõi kts', 'follow'],
    title: 'Cách tìm kiếm và làm việc với Kiến trúc sư',
    route: '/kien-truc-su',
    steps: [
      'Vào danh bạ [Kiến trúc sư](/kien-truc-su).',
      'Xem hồ sơ, số năm kinh nghiệm, các công trình đã hoàn thiện và đánh giá từ khách hàng trước.',
      'Bấm "Theo dõi" để nhận thông báo khi KTS ra mắt thiết kế mới (quản lý tại [/dashboard/kts-theo-doi](/dashboard/kts-theo-doi)).',
      'Bấm "Yêu cầu tư vấn" tại trang cá nhân KTS hoặc form [/yeu-cau-tu-van](/yeu-cau-tu-van) để gửi thông tin dự án của bạn.'
    ]
  },
  {
    id: 'cost_estimate',
    keywords: ['dự toán', 'chi phí xây', 'tính tiền xây', 'xây nhà hết bao nhiêu', 'báo giá xây'],
    title: 'Cách sử dụng công cụ Dự toán xây nhà tự động',
    route: '/du-toan/xay-nha',
    steps: [
      'Vào công cụ [Dự toán xây nhà](/du-toan/xay-nha).',
      'Nhập chiều dài, chiều rộng đất hoặc diện tích sàn xây dựng (m²).',
      'Chọn số tầng, kiểu móng (móng cọc/móng băng/móng đơn) và loại mái (mái tôn, mái ngói, mái BTCT).',
      'Chọn gói hoàn thiện: Tiết kiệm, Tiêu chuẩn hoặc Cao cấp.',
      'Nhận ngay bảng bóc tách chi phí phần thô, nhân công và phần hoàn thiện chi tiết, có thể tải báo giá về máy.'
    ]
  },
  {
    id: 'ai_prediction',
    keywords: ['dự đoán', 'phân tích thị trường', 'tiềm năng', 'xu hướng giá', 'tăng giá', 'đầu tư'],
    title: 'Cách xem Dự đoán giá và Phân tích thị trường AI',
    route: '/du-doan',
    steps: [
      'Vào trang [Dự đoán thị trường AI](/du-doan).',
      'Chọn khu vực hoặc loại hình bất động sản bạn quan tâm.',
      'Xem biểu đồ chu kỳ biến động giá, tỷ lệ tăng trưởng dự phóng trong 1-3 năm tới và các dự án hạ tầng trọng điểm sắp triển khai tác động tới khu vực.'
    ]
  },
  {
    id: 'explore_area',
    keywords: ['khám phá khu vực', 'tiện ích khu vực', 'bản đồ khu vực', 'giá đất khu vực', 'trường học', 'bệnh viện'],
    title: 'Cách tra cứu thông tin tiện ích và quy hoạch khu vực',
    route: '/kham-pha-khu-vuc',
    steps: [
      'Vào mục [Khám phá khu vực](/kham-pha-khu-vuc).',
      'Chọn quận/huyện cần khảo sát (ví dụ: Thủ Đức, Quận 7, Bình Thạnh...).',
      'Bản đồ hiển thị các tiện ích xung quanh: trường học, bệnh viện, chợ/siêu thị, trạm metro và mức giá đất trung bình theo từng tuyến đường.'
    ]
  },
  {
    id: 'my_journey',
    keywords: ['hành trình', 'tiến trình xây', 'các bước xây nhà', 'checklist xây nhà', 'quy trình'],
    title: 'Cách theo dõi Hành trình xây nhà của tôi',
    route: '/hanh-trinh-cua-toi',
    steps: [
      'Vào trang [Hành trình của tôi](/hanh-trinh-cua-toi).',
      'Theo dõi 6 giai đoạn chuẩn: 1. Ý tưởng & Ngân sách -> 2. Mua đất & Thiết kế -> 3. Pháp lý xin phép -> 4. Thi công móng & thô -> 5. Hoàn thiện nội thất -> 6. Nghiệm thu bàn giao.',
      'Đánh dấu hoàn thành từng đầu việc (checklist) và lưu trữ hồ sơ, hóa đơn ở từng bước.'
    ]
  },
  {
    id: 'orders',
    keywords: ['đơn hàng', 'đơn mua', 'hóa đơn', 'mua dịch vụ', 'tải bản vẽ', 'thanh toán đơn'],
    title: 'Cách tra cứu đơn hàng và tải bản vẽ đã mua',
    route: '/dashboard/don-mua-dich-vu',
    steps: [
      'Đăng nhập tài khoản, vào [Đơn mua dịch vụ](/dashboard/don-mua-dich-vu).',
      'Xem danh sách mã đơn, ngày mua, tổng tiền và trạng thái (Đã thanh toán, Đang xử lý).',
      'Bấm vào mã đơn hàng để xem chi tiết hóa đơn và tải file bản vẽ kiến trúc chất lượng cao.'
    ]
  },
  {
    id: 'projects',
    keywords: ['dự án của tôi', 'quản lý dự án', 'nhật ký công trình', 'tiến độ công trình'],
    title: 'Cách quản lý dự án xây dựng cá nhân',
    route: '/dashboard/quan-ly-du-an',
    steps: [
      'Vào mục [Quản lý dự án](/dashboard/quan-ly-du-an).',
      'Tạo dự án mới hoặc chọn dự án đang thi công.',
      'Cập nhật tiến độ theo mốc, ghi chú nhật ký công trình, tải ảnh thực tế và theo dõi giải ngân theo ngân sách dự toán.'
    ]
  },
  {
    id: 'favorites',
    keywords: ['yêu thích', 'lưu nhà', 'lưu đất', 'lưu thiết kế', 'xem lại', 'thả tim'],
    title: 'Cách lưu và xem lại danh sách yêu thích',
    route: '/dashboard/yeu-thich',
    steps: [
      'Khi xem bất kỳ căn nhà, lô đất hoặc mẫu thiết kế nào, bấm vào biểu tượng "Trái tim" ❤️.',
      'Sản phẩm sẽ tự động được lưu vào tài khoản.',
      'Để xem lại toàn bộ danh sách, truy cập [Mục yêu thích](/dashboard/yeu-thich).'
    ]
  },
  {
    id: 'wallet',
    keywords: ['ví', 'ví giao dịch', 'nạp tiền', 'rút tiền', 'số dư', 'thanh toán ví'],
    title: 'Cách sử dụng Ví giao dịch HomeMatch',
    route: '/dashboard/vi-giao-dich',
    steps: [
      'Vào [Ví giao dịch](/dashboard/vi-giao-dich).',
      'Kiểm tra số dư hiện tại và lịch sử biến động giao dịch.',
      'Bấm "Nạp tiền" qua chuyển khoản ngân hàng hoặc cổng thanh toán để nạp quỹ đặt cọc hoặc thanh toán phí dịch vụ thiết kế.'
    ]
  }
];

const HOMEMATCH_CORE_INFO = `
THÔNG TIN CHÍNH THỨC VỀ HOMEMATCH:
- HomeMatch là nền tảng công nghệ toàn diện kết hợp Bất động sản (mua bán nhà phố, biệt thự, căn hộ), Đất nền, Thư viện thiết kế kiến trúc bản vẽ, Tham quan không gian 360° VR, Danh bạ Kiến trúc sư chuyên nghiệp, Công cụ dự toán chi phí xây dựng tự động, và Quản lý hành trình xây nhà cá nhân.
- Tuyệt đối KHÔNG phải là ứng dụng hẹn hò (dating), KHÔNG phải dịch vụ streaming thể thao.
- Trợ lý AI có tên chính thức là: "HomematchAI" (hoặc "HomeMatch AI").
- Phương châm tư vấn: Trung thực, khách quan, dựa trên dữ liệu thực tế đã xác minh, không thổi phồng giá trị, tôn trọng quyền riêng tư của khách hàng.
`;

const ARCHITECTURAL_STYLES = `
DANH MỤC PHONG CÁCH THIẾT KẾ KIẾN TRÚC TẠI HOMEMATCH:
1. Hiện đại (Modern): Hình khối đơn giản, không gian mở, cửa kính lớn đón sáng tự nhiên, tối ưu công năng, chi phí xây dựng hợp lý nhất.
2. Tân Cổ điển (Neo-Classical): Sang trọng quý phái, các đường phào chỉ thanh thoát, cột trụ đăng đối, tone trắng/be, chi phí xây dựng cao hơn hiện đại ~15-20%.
3. Japandi (Nhật Bản kết hợp Bắc Âu): Sử dụng gỗ tự nhiên mộc mạc, đường nét tinh giản, đề cao sự bình yên, ấm cúng và ánh sáng tự nhiên.
4. Đông Dương (Indochine): Kết hợp hoài cổ Pháp và bản sắc Á Đông, sử dụng gạch bông cổ điển, gỗ sẫm màu, quạt trần, mái ngói truyền thống.
5. Tropical (Nhiệt đới): Không gian xanh bao quanh, giếng trời, hồ cá, ban công xanh, đón gió mát, rất phù hợp với khí hậu nhiệt đới Việt Nam.
6. Tối giản (Minimalist): "Less is more", loại bỏ chi tiết thừa, tập trung vào ánh sáng và hình khối kỷ hà.
7. Wabi Sabi: Vẻ đẹp từ sự mộc mạc tự nhiên, bề mặt thô mộc, màu đất ấm áp, mang đậm tính thiền.
8. Cyberpunk / Futuristic: Thiết kế viễn tưởng, ánh sáng neon, vật liệu kim loại và kính công nghệ cao.
`;

const LEGAL_CHECKLIST = `
HƯỚNG DẪN KIỂM TRA PHÁP LÝ NHÀ ĐẤT CHO NGƯỜI MUA:
1. Sổ đỏ / Sổ hồng: Kiểm tra là Sổ riêng hay Sổ chung. Ưu tiên Sổ hồng riêng đã hoàn công đầy đủ trên sổ.
2. Kiểm tra quy hoạch: Tra cứu quy hoạch lộ giới, chỉ giới xây dựng tại UBND Quận/Huyện hoặc ứng dụng quy hoạch địa phương để tránh mua phải đất dính quy hoạch treo, đất công viên cây xanh.
3. Tình trạng thế chấp / Tranh chấp: Kiểm tra xem tài sản có đang bị phong tỏa thi hành án hoặc tranh chấp thừa kế/ranh giới hay không.
4. Giấy phép xây dựng & Mật độ xây dựng: Đối với đất nền, cần kiểm tra tầng cao tối đa và mật độ xây dựng được cấp phép trước khi lên phương án thiết kế.
`;

// Helper chuẩn hóa tiếng Việt không dấu để matching chính xác câu hỏi
const normalizeVietnamese = (str) => {
  if (!str) return '';
  return str.toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .replace(/\s+/g, ' ')
    .trim();
};

/**
 * Trích xuất ngữ cảnh kiến thức website phù hợp với câu hỏi của người dùng
 * @param {string} query
 * @returns {string} Trích đoạn kiến thức phù hợp
 */
const getRelevantKnowledge = (query) => {
  if (!query) return '';
  const q = query.toLowerCase().trim();
  const qNorm = normalizeVietnamese(query);

  let matchedRoutes = [];
  let matchedGuides = [];
  let includeCoreInfo = false;
  let includeEstimation = false;
  let includeStyles = false;
  let includeLegal = false;

  // 1. Kiểm tra câu hỏi về bản thân HomeMatch
  if (
    qNorm.includes('homematch la gi') || qNorm.includes('gioi thieu homematch') ||
    qNorm.includes('tinh nang homematch') || qNorm.includes('website nay lam gi') ||
    qNorm.includes('ban la ai') || qNorm.includes('tro ly gi') || qNorm.includes('homematch co gi')
  ) {
    includeCoreInfo = true;
    matchedRoutes.push(HOMEMATCH_ROUTES.find(r => r.path === '/'));
  }

  // 2. Tra cứu theo hướng dẫn tính năng (WEBSITE_GUIDES)
  for (const guide of WEBSITE_GUIDES) {
    if (guide.keywords.some(kw => q.includes(kw) || qNorm.includes(normalizeVietnamese(kw)))) {
      matchedGuides.push(guide);
      const r = HOMEMATCH_ROUTES.find(route => route.path === guide.route);
      if (r) matchedRoutes.push(r);
    }
  }

  // 3. Nhận diện các phân hệ chuyên đề
  if (qNorm.includes('nha') || qNorm.includes('can ho') || qNorm.includes('biet thu') || qNorm.includes('shophouse')) {
    matchedRoutes.push(HOMEMATCH_ROUTES.find(r => r.path === '/mua-nha'));
  }
  if (qNorm.includes('dat') || qNorm.includes('lo dat') || qNorm.includes('tho cu')) {
    matchedRoutes.push(HOMEMATCH_ROUTES.find(r => r.path === '/mua-dat'));
    includeLegal = true;
  }
  if (qNorm.includes('phap ly') || qNorm.includes('so do') || qNorm.includes('so hong') || qNorm.includes('quy hoach')) {
    includeLegal = true;
  }
  if (qNorm.includes('thiet ke') || qNorm.includes('ban ve') || qNorm.includes('kien truc') || qNorm.includes('phong cach')) {
    matchedRoutes.push(HOMEMATCH_ROUTES.find(r => r.path === '/thiet-ke'));
    matchedRoutes.push(HOMEMATCH_ROUTES.find(r => r.path === '/so-sanh-thiet-ke'));
    includeStyles = true;
  }
  if (qNorm.includes('kien truc su') || qNorm.includes('kts')) {
    matchedRoutes.push(HOMEMATCH_ROUTES.find(r => r.path === '/kien-truc-su'));
    matchedRoutes.push(HOMEMATCH_ROUTES.find(r => r.path === '/dashboard/kts-theo-doi'));
  }
  if (qNorm.includes('du toan') || qNorm.includes('chi phi') || qNorm.includes('xay nha') || qNorm.includes('gia xay') || qNorm.includes('bao gia')) {
    matchedRoutes.push(HOMEMATCH_ROUTES.find(r => r.path === '/du-toan/xay-nha'));
    includeEstimation = true;
  }
  if (qNorm.includes('du doan') || qNorm.includes('tiem nang') || qNorm.includes('thi truong') || qNorm.includes('gia dat tang')) {
    matchedRoutes.push(HOMEMATCH_ROUTES.find(r => r.path === '/du-doan'));
    matchedRoutes.push(HOMEMATCH_ROUTES.find(r => r.path === '/kham-pha-khu-vuc'));
  }
  if (qNorm.includes('hanh trinh') || qNorm.includes('journey') || qNorm.includes('tien do')) {
    matchedRoutes.push(HOMEMATCH_ROUTES.find(r => r.path === '/hanh-trinh-cua-toi'));
  }
  if (qNorm.includes('yeu thich') || qNorm.includes('luu lai') || qNorm.includes('favorite') || qNorm.includes('tha tim')) {
    matchedRoutes.push(HOMEMATCH_ROUTES.find(r => r.path === '/dashboard/yeu-thich'));
  }
  if (qNorm.includes('don hang') || qNorm.includes('mua dich vu') || qNorm.includes('thanh toan') || qNorm.includes('hoa don')) {
    matchedRoutes.push(HOMEMATCH_ROUTES.find(r => r.path === '/dashboard/don-mua-dich-vu'));
  }
  if (qNorm.includes('du an cua toi') || qNorm.includes('quan ly du an')) {
    matchedRoutes.push(HOMEMATCH_ROUTES.find(r => r.path === '/dashboard/quan-ly-du-an'));
  }
  if (qNorm.includes('vi') || qNorm.includes('nap tien') || qNorm.includes('so du')) {
    matchedRoutes.push(HOMEMATCH_ROUTES.find(r => r.path === '/dashboard/vi-giao-dich'));
  }

  // Deduplicate routes
  const uniqueRoutes = [];
  const seenPaths = new Set();
  for (const r of matchedRoutes) {
    if (r && !seenPaths.has(r.path)) {
      seenPaths.add(r.path);
      uniqueRoutes.push(r);
    }
  }

  let result = '';

  if (includeCoreInfo) {
    result += HOMEMATCH_CORE_INFO + '\n';
  }

  if (uniqueRoutes.length > 0) {
    result += 'CÁC TRANG & TÍNH NĂNG LIÊN QUAN TRÊN HOMEMATCH:\n';
    uniqueRoutes.slice(0, 4).forEach(r => {
      result += `- [${r.name}](${r.path}): ${r.description}\n`;
    });
    result += '\n';
  }

  if (matchedGuides.length > 0) {
    result += 'HƯỚNG DẪN THAO TÁC TỪNG BƯỚC:\n';
    matchedGuides.slice(0, 2).forEach(g => {
      result += `* ${g.title} (Trang liên quan: [${g.route}](${g.route})):\n` + g.steps.map((s, idx) => `  ${idx + 1}. ${s}`).join('\n') + '\n\n';
    });
  }

  if (includeEstimation) {
    result += ESTIMATION_BENCHMARKS + '\n';
  }

  if (includeStyles) {
    result += ARCHITECTURAL_STYLES + '\n';
  }

  if (includeLegal) {
    result += LEGAL_CHECKLIST + '\n';
  }

  return result.trim();
};

module.exports = {
  HOMEMATCH_ROUTES,
  WEBSITE_GUIDES,
  ESTIMATION_BENCHMARKS,
  HOMEMATCH_CORE_INFO,
  ARCHITECTURAL_STYLES,
  LEGAL_CHECKLIST,
  getRelevantKnowledge,
  normalizeVietnamese
};
