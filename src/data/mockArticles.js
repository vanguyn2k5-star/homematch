const ARTICLE_CONTENT = `
<h2>1. Không gian mở và ánh sáng tự nhiên</h2>
<p>Năm 2025, xu hướng thiết kế nhà ở tập trung mạnh mẽ vào việc tối đa hóa không gian mở. Các vách ngăn cứng nhắc đang dần được thay thế bằng kính trong suốt hoặc cửa trượt linh hoạt, giúp kết nối liền mạch các khu vực sinh hoạt chung như phòng khách, phòng ăn và bếp.</p>
<img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80" alt="Không gian mở" />
<h2>2. Vật liệu tự nhiên và bền vững</h2>
<p>Sự ưu tiên dành cho các vật liệu thân thiện với môi trường như gỗ công nghiệp tái chế, đá tự nhiên, gạch không nung và vật liệu sinh học đang trở thành chuẩn mực mới. Điều này không chỉ giúp giảm thiểu tác động đến môi trường mà còn mang lại vẻ đẹp ấm cúng, nguyên bản cho ngôi nhà.</p>
<blockquote>
"Một ngôi nhà đẹp không chỉ ở hình thức mà còn ở cách nó hòa hợp với tự nhiên và bảo vệ môi trường cho thế hệ tương lai." - KTS. Nguyễn Hoàng Nam
</blockquote>
<h2>3. Tích hợp công nghệ Smart Home</h2>
<p>Nhà thông minh không còn là khái niệm xa xỉ. Từ hệ thống chiếu sáng tự động, rèm cửa thông minh đến an ninh đa lớp điều khiển bằng giọng nói, mọi thứ đang dần trở thành tiêu chuẩn cơ bản cho các công trình xây dựng mới trong năm 2025.</p>
<h2>Kết luận</h2>
<p>Xu hướng thiết kế 2025 không chỉ dừng lại ở tính thẩm mỹ mà còn hướng tới trải nghiệm sống chất lượng, bền vững và tiện nghi hơn bao giờ hết.</p>
`;

export const mockArticles = [
  {
    id: "art-001",
    slug: "10-xu-huong-thiet-ke-nha-o-2025",
    title: "10 xu hướng thiết kế nhà ở sẽ lên ngôi trong năm 2025",
    excerpt: "Khám phá những xu hướng thiết kế nhà ở được dự đoán sẽ thống lĩnh trong năm 2025, từ không gian xanh, vật liệu bền vững đến công nghệ thông minh.",
    thumbnail: "/images/News/featured-article.png",
    category: "Kiến trúc",
    author: {
      id: "architect-001", // Matches mockArchitects if possible
      name: "Nguyễn Hoàng Nam",
      role: "Kiến trúc sư",
      avatar: "/images/avatar/architect-nam.png"
    },
    publishedAt: "2024-05-08T08:00:00Z",
    readingTime: 8,
    tags: ["Xu hướng", "Nhà ở", "Kiến trúc"],
    content: ARTICLE_CONTENT,
    views: 2450,
    likes: 124,
    featured: true,
    relatedArchitectIds: ["architect-001"],
    status: "published"
  },
  {
    id: "art-002",
    slug: "thi-truong-bds-tphcm-phuc-hoi-quy-2",
    title: "Thị trường bất động sản TP.HCM: Tín hiệu phục hồi rõ nét trong quý 2/2025",
    excerpt: "Nguồn cung tăng, lãi suất ổn định và nhu cầu ở thực cao là những yếu tố thúc đẩy thị trường bất động sản TP.HCM phục hồi mạnh mẽ.",
    thumbnail: "/images/News/latest-1.png",
    category: "Thị trường BĐS",
    author: {
      id: "expert-1",
      name: "Minh Quân",
      role: "Chuyên gia phân tích",
      avatar: "/images/News/author-2.png"
    },
    publishedAt: "2024-05-07T09:30:00Z",
    readingTime: 6,
    tags: ["Thị trường", "Bất động sản", "TP.HCM"],
    content: "<p>Nội dung bài viết về thị trường BĐS TP.HCM...</p>",
    views: 1800,
    likes: 85,
    featured: false,
    status: "published"
  },
  {
    id: "art-003",
    slug: "phong-cach-minimalist-trong-kien-truc",
    title: "Phong cách Minimalist trong kiến trúc hiện đại: Đơn giản nhưng tinh tế",
    excerpt: "Tìm hiểu về phong cách Minimalist - lựa chọn hoàn hảo cho những ai yêu thích sự đơn giản, tinh tế và không gian sống thoáng đãng.",
    thumbnail: "/images/News/latest-2.png",
    category: "Nội thất",
    author: {
      id: "architect-002",
      name: "Trần Bảo Ngọc",
      role: "Kiến trúc sư nội thất",
      avatar: "/images/News/author-3.png"
    },
    publishedAt: "2024-05-06T14:15:00Z",
    readingTime: 7,
    tags: ["Kiến trúc", "Nội thất", "Minimalist"],
    content: "<p>Phong cách tối giản luôn được ưa chuộng...</p>",
    views: 2100,
    likes: 310,
    featured: false,
    relatedArchitectIds: ["architect-002"],
    status: "published"
  },
  {
    id: "art-004",
    slug: "5-nguyen-tac-phong-thuy-nha-o",
    title: "5 nguyên tắc phong thủy nhà ở mang lại tài lộc và sức khỏe",
    excerpt: "Áp dụng đúng phong thủy trong thiết kế và bài trí nhà ở sẽ giúp gia chủ thu hút tài lộc, sức khỏe và may mắn.",
    thumbnail: "/images/News/latest-3.png",
    category: "Phong thủy",
    author: {
      id: "expert-2",
      name: "Thầy Phong",
      role: "Chuyên gia phong thủy",
      avatar: "/images/News/author-4.png"
    },
    publishedAt: "2024-05-05T10:00:00Z",
    readingTime: 9,
    tags: ["Phong thủy", "Kinh nghiệm", "Nhà ở"],
    content: "<p>Phong thủy đóng vai trò quan trọng trong việc xây nhà...</p>",
    views: 3300,
    likes: 420,
    featured: false,
    status: "published"
  },
  {
    id: "art-005",
    slug: "huong-dan-xin-giay-phep-xay-dung-2025",
    title: "Hướng dẫn chi tiết thủ tục xin giấy phép xây dựng nhà ở 2025",
    excerpt: "Cập nhật mới nhất về quy trình, hồ sơ và thời gian cấp giấy phép xây dựng nhà ở đô thị năm 2025.",
    thumbnail: "/images/News/building-permit.jpg",
    category: "Pháp lý",
    author: {
      id: "expert-3",
      name: "Luật sư Bình",
      role: "Cố vấn pháp lý",
      avatar: "https://ui-avatars.com/api/?name=LS+B&background=0284c7&color=fff"
    },
    publishedAt: "2024-05-02T08:00:00Z",
    readingTime: 12,
    tags: ["Pháp lý", "Xây dựng", "Quy hoạch"],
    content: "<p>Quy trình xin giấy phép xây dựng hiện nay đã được rút gọn...</p>",
    views: 5200,
    likes: 600,
    featured: false,
    status: "published"
  },
  {
    id: "art-006",
    slug: "mau-nha-pho-3-tang-hien-dai-chi-phi-hop-ly",
    title: "10+ Mẫu nhà phố hiện đại 3 tầng đẹp, chi phí hợp lý",
    excerpt: "Tổng hợp những mẫu nhà phố hiện đại 3 tầng đẹp, tối ưu công năng và chi phí xây dựng. Xu hướng thiết kế mới nhất.",
    thumbnail: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    category: "Thiết kế nhà",
    author: {
      id: "architect-001",
      name: "Nguyễn Hoàng Nam",
      role: "Kiến trúc sư",
      avatar: "/images/avatar/architect-nam.png"
    },
    publishedAt: "2024-05-01T15:30:00Z",
    readingTime: 15,
    tags: ["Thiết kế nhà", "Nhà phố", "Chi phí"],
    content: "<p>Nhà phố 3 tầng là lựa chọn lý tưởng cho các gia đình trẻ...</p>",
    views: 12500,
    likes: 850,
    featured: false,
    relatedDesignIds: ["design-1"],
    relatedArchitectIds: ["architect-001"],
    status: "published"
  }
];
