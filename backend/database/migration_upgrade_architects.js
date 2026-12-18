require('dotenv').config();
const bcrypt = require('bcryptjs');
const { connectDB, getPool, sql } = require('../src/config/database');

async function run() {
  await connectDB();
  const pool = getPool();
  console.log('--- Bắt đầu nâng cấp Schema cho Kiến Trúc Sư (ArchitectProfiles) ---');

  // 1. Tạo bảng ArchitectProfiles nếu chưa có
  await pool.request().query(`
    IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'ArchitectProfiles')
    BEGIN
      CREATE TABLE ArchitectProfiles (
        ProfileId INT IDENTITY(1,1) PRIMARY KEY,
        UserId INT NOT NULL UNIQUE FOREIGN KEY REFERENCES Users(UserId) ON DELETE CASCADE,
        Title NVARCHAR(255) NULL,
        Bio NVARCHAR(MAX) NULL,
        Company NVARCHAR(255) NULL,
        City NVARCHAR(100) NULL,
        District NVARCHAR(100) NULL,
        Address NVARCHAR(255) NULL,
        Specialties NVARCHAR(MAX) NULL,
        Styles NVARCHAR(MAX) NULL,
        ExperienceYears INT DEFAULT 5,
        ProjectsCount INT DEFAULT 0,
        Rating DECIMAL(3,2) DEFAULT 5.0,
        ReviewCount INT DEFAULT 0,
        ConsultationPrice DECIMAL(18,2) DEFAULT 0,
        StartingPrice DECIMAL(18,2) DEFAULT 0,
        Languages NVARCHAR(500) NULL,
        CoverImage NVARCHAR(500) NULL,
        Verified BIT DEFAULT 1,
        Availability NVARCHAR(50) DEFAULT 'Available',
        Services NVARCHAR(MAX) NULL,
        SocialLinks NVARCHAR(MAX) NULL,
        ApprovalStatus NVARCHAR(50) DEFAULT 'Approved',
        CreatedAt DATETIME DEFAULT GETDATE(),
        UpdatedAt DATETIME DEFAULT GETDATE()
      );
      PRINT 'Created table ArchitectProfiles';
    END
  `);

  // 2. Đồng bộ các KTS mẫu từ hệ thống vào Database (Users + ArchitectProfiles)
  const seedPassword = process.env.SEED_DEFAULT_PASSWORD;
  if (!seedPassword) {
    throw new Error('Vui lòng cấu hình SEED_DEFAULT_PASSWORD trong backend/.env trước khi chạy script seed.');
  }
  const defaultPasswordHash = await bcrypt.hash(seedPassword, 10);

  const initialArchitects = [
    {
      name: 'KTS. Trần Minh Đức',
      email: 'architect1@example.com',
      phone: '0900000001',
      avatar: '/avatars/arch1.png',
      coverImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80',
      title: 'Giám đốc Sáng tạo - Chuyên gia Không gian mở',
      bio: 'KTS. Trần Minh Đức với 8 năm kinh nghiệm chuyên sâu trong lĩnh vực thiết kế nhà ở sinh thái và biệt thự hiện đại. Từng tu nghiệp tại Nhật Bản, anh luôn đề cao sự giao thoa giữa ánh sáng, thiên nhiên và nghệ thuật xếp đặt không gian tối giản (Japandi) để mang lại sự bình yên tuyệt đối cho gia chủ.',
      city: 'TP. Hồ Chí Minh',
      district: 'Quận 2',
      specialties: ['Biệt thự sinh thái', 'Nhà phố hiện đại', 'Japandi'],
      styles: ['minimalist', 'modern', 'japandi'],
      experienceYears: 8,
      projectsCount: 120,
      rating: 4.9,
      reviewCount: 128,
      consultationPrice: 1000000,
      startingPrice: 200000000,
      languages: ['Tiếng Việt', 'English', '日本語'],
      verified: 1,
      availability: 'Available',
      company: 'Minh Duc Architecture & Associates',
      services: [
        { serviceId: 'srv-arc1-1', name: 'Thiết kế ý tưởng (Concept)', description: 'Tư vấn phác thảo định hướng không gian, sơ đồ công năng và phối cảnh mặt tiền.', price: 250000, duration: '2 tuần' },
        { serviceId: 'srv-arc1-2', name: 'Thiết kế Kiến trúc & Nội thất', description: 'Triển khai bản vẽ kỹ thuật thi công trọn gói, đảm bảo chuẩn xác ý đồ thiết kế.', price: 450000, duration: '6 tuần' }
      ],
      socialLinks: { facebook: 'https://facebook.com', website: 'https://homematch.vn' }
    },
    {
      name: 'KTS. Lê Hoàng Nam',
      email: 'architect2@example.com',
      phone: '0900000002',
      avatar: '/avatars/arch2.png',
      coverImage: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80',
      title: 'Kiến trúc sư Trưởng - Chuyên gia Nhà phố & Penthouse',
      bio: 'Được mệnh danh là "ảo thuật gia không gian", KTS. Lê Hoàng Nam (7 năm kinh nghiệm) có biệt tài xử lý các không gian hẹp, thiết kế căn hộ cao cấp và penthouse sang trọng. Triết lý của anh là kiến trúc phải phục vụ tối đa tiện nghi sống nhưng không đánh đổi vẻ đẹp thẩm mỹ.',
      city: 'Hà Nội',
      district: 'Cầu Giấy',
      specialties: ['Penthouse', 'Căn hộ Duplex', 'Nhà ống'],
      styles: ['luxury', 'contemporary', 'indochine'],
      experienceYears: 7,
      projectsCount: 95,
      rating: 4.8,
      reviewCount: 96,
      consultationPrice: 500000,
      startingPrice: 150000000,
      languages: ['Tiếng Việt', 'English'],
      verified: 1,
      availability: 'Busy',
      company: 'Hoang Nam Space Design',
      services: [
        { serviceId: 'srv-arc2-1', name: 'Thiết kế Nội thất Cao cấp', description: 'Tư vấn và thiết kế nội thất cho các căn hộ, penthouse với chất liệu sang trọng.', price: 350000, duration: '4 tuần' }
      ],
      socialLinks: { instagram: 'https://instagram.com' }
    },
    {
      name: 'KTS. Nguyễn Hoàng Nam',
      email: 'architect3@example.com',
      phone: '0900000003',
      avatar: '/avatars/arch3.png',
      coverImage: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80',
      title: 'Chuyên gia Kiến trúc Xanh & Phong thủy',
      bio: 'Với 10 năm kinh nghiệm, KTS. Nguyễn Hoàng Nam là người tiên phong trong việc đưa giải pháp vi khí hậu và phong thủy học hiện đại vào nhà ở. Các dự án của anh không chỉ tiết kiệm năng lượng mà còn mang lại vượng khí và sức khỏe cho gia chủ.',
      city: 'Đà Nẵng',
      district: 'Hải Châu',
      specialties: ['Kiến trúc bền vững (Eco)', 'Biệt thự nghỉ dưỡng', 'Tư vấn Phong thủy'],
      styles: ['tropical', 'traditional', 'modern'],
      experienceYears: 10,
      projectsCount: 150,
      rating: 4.9,
      reviewCount: 156,
      consultationPrice: 1500000,
      startingPrice: 300000000,
      languages: ['Tiếng Việt', 'Français'],
      verified: 1,
      availability: 'Available',
      company: 'Eco Architecture Vietnam',
      services: [
        { serviceId: 'srv-arc3-1', name: 'Thiết kế Kiến trúc Xanh', description: 'Thiết kế công trình xanh, tối ưu vi khí hậu và tiết kiệm năng lượng.', price: 500000, duration: '8 tuần' },
        { serviceId: 'srv-arc3-2', name: 'Tư vấn Phong thủy Chuyên sâu', description: 'Áp dụng phong thủy hiện đại vào phân bổ công năng, hướng nắng, hướng gió.', price: 2000000, duration: '1 tuần' }
      ],
      socialLinks: { facebook: 'https://facebook.com', website: 'https://homematch.vn' }
    },
    {
      name: 'GREY Architects',
      email: 'architect4@example.com',
      phone: '0900000004',
      avatar: '/images/Architects/logo-1.png',
      coverImage: '/images/Architects/cover-1.png',
      title: 'Công ty Kiến trúc & Nội thất',
      bio: 'GREY Architects theo đuổi phong cách tối giản, tinh tế và bền vững, đặt trải nghiệm sống của gia chủ làm trung tâm. Chúng tôi tin rằng một ngôi nhà đẹp phải bắt nguồn từ sự thấu hiểu sâu sắc thói quen sinh hoạt của từng thành viên.',
      city: 'TP. Hồ Chí Minh',
      district: 'Quận 2',
      specialties: ['Nhà phố', 'Biệt thự', 'Thiết kế nội thất'],
      styles: ['minimalist', 'modern', 'japandi'],
      experienceYears: 8,
      projectsCount: 126,
      rating: 4.9,
      reviewCount: 128,
      consultationPrice: 500000,
      startingPrice: 150000000,
      languages: ['Tiếng Việt', 'English'],
      verified: 1,
      availability: 'Available',
      company: 'GREY Architecture Corporation',
      services: [
        { serviceId: 'srv-001-1', name: 'Thiết kế kiến trúc', description: 'Thiết kế mặt bằng công năng và phối cảnh 3D.', price: 200000, duration: '3-4 tuần' },
        { serviceId: 'srv-001-2', name: 'Thiết kế nội thất', description: 'Thiết kế không gian nội thất, bóc tách bản vẽ kỹ thuật thi công.', price: 180000, duration: '2-3 tuần' },
        { serviceId: 'srv-001-3', name: 'Thiết kế trọn gói', description: 'Gói thiết kế toàn diện kiến trúc và nội thất.', price: 350000, duration: '5-6 tuần' }
      ],
      socialLinks: { facebook: 'https://facebook.com', website: 'https://greyarchitects.vn' }
    },
    {
      name: 'AD+ Studio',
      email: 'architect5@example.com',
      phone: '0900000005',
      avatar: '/images/Architects/logo-2.png',
      coverImage: '/images/Architects/cover-2.png',
      title: 'Xưởng Thiết Kế Không Gian Tích Cực',
      bio: 'AD+ Studio kết hợp giữa thẩm mỹ, công năng và yếu tố phong thủy để kiến tạo không gian sống hài hòa và đẳng cấp. Đặc biệt mạnh trong việc tích hợp không gian xanh vào nhà ở đô thị.',
      city: 'Hà Nội',
      district: 'Tây Hồ',
      specialties: ['Biệt thự', 'Nhà vườn', 'Thiết kế trọn gói'],
      styles: ['modern', 'indochine', 'tropical'],
      experienceYears: 12,
      projectsCount: 210,
      rating: 4.8,
      reviewCount: 96,
      consultationPrice: 1000000,
      startingPrice: 300000000,
      languages: ['Tiếng Việt', 'Français'],
      verified: 1,
      availability: 'Busy',
      company: 'AD+ Architecture Studio',
      services: [
        { serviceId: 'srv-002-1', name: 'Thiết kế trọn gói', description: 'Thiết kế toàn diện từ concept tới kỹ thuật thi công chi tiết.', price: 400000, duration: '6-8 tuần' }
      ],
      socialLinks: { facebook: 'https://facebook.com', instagram: 'https://instagram.com' }
    },
    {
      name: 'D.A Design',
      email: 'architect6@example.com',
      phone: '0900000006',
      avatar: '/images/Architects/logo-3.png',
      coverImage: '/images/Architects/cover-3.png',
      title: 'Chuyên gia Thiết kế Căn hộ & Nội thất',
      bio: 'D.A Design chuyên thiết kế nội thất hiện đại, sang trọng và cá nhân hóa theo phong cách riêng của từng khách hàng. Tối ưu diện tích nhỏ thành không gian sống tiện nghi.',
      city: 'TP. Hồ Chí Minh',
      district: 'Quận 4',
      specialties: ['Thiết kế nội thất', 'Chung cư', 'Nhà phố'],
      styles: ['modern', 'luxury', 'contemporary'],
      experienceYears: 7,
      projectsCount: 88,
      rating: 4.8,
      reviewCount: 72,
      consultationPrice: 0,
      startingPrice: 80000000,
      languages: ['Tiếng Việt'],
      verified: 1,
      availability: 'Available',
      company: 'D.A Interior & Architecture',
      services: [],
      socialLinks: { instagram: 'https://instagram.com' }
    },
    {
      name: 'MM Architects',
      email: 'architect7@example.com',
      phone: '0900000007',
      avatar: '/images/Architects/logo-4.png',
      coverImage: '/images/Architects/cover-4.png',
      title: 'Kiến trúc xanh & Nghỉ dưỡng',
      bio: 'MM Architects mang đến những thiết kế độc bản, gần gũi thiên nhiên và tối ưu công năng sử dụng. Thế mạnh của chúng tôi là các dự án resort và biệt thự nghỉ dưỡng.',
      city: 'Đà Nẵng',
      district: 'Sơn Trà',
      specialties: ['Biệt thự', 'Nhà phố', 'Khách sạn / Resort'],
      styles: ['tropical', 'modern', 'minimalist'],
      experienceYears: 10,
      projectsCount: 142,
      rating: 4.7,
      reviewCount: 64,
      consultationPrice: 1500000,
      startingPrice: 500000000,
      languages: ['Tiếng Việt', 'English'],
      verified: 1,
      availability: 'Available',
      company: 'MM Resort & Villa Architecture',
      services: [],
      socialLinks: { website: 'https://homematch.vn' }
    },
    {
      name: 'EcoBuild Studio',
      email: 'architect8@example.com',
      phone: '0900000008',
      avatar: '/images/Architects/logo-3.png',
      coverImage: '/images/Architects/cover-3.png',
      title: 'Kiến trúc sinh thái & Bền vững',
      bio: 'Tiên phong trong việc sử dụng vật liệu thân thiện môi trường và giải pháp tiết kiệm năng lượng. Kiến tạo không gian sống khỏe mạnh cho cả gia đình.',
      city: 'TP. Hồ Chí Minh',
      district: 'Thủ Đức',
      specialties: ['Nhà vườn', 'Nhà phố', 'Cải tạo / Renovation'],
      styles: ['tropical', 'modern', 'minimalist'],
      experienceYears: 9,
      projectsCount: 110,
      rating: 4.7,
      reviewCount: 88,
      consultationPrice: 400000,
      startingPrice: 180000000,
      languages: ['Tiếng Việt'],
      verified: 1,
      availability: 'Available',
      company: 'EcoBuild Vietnam Architecture',
      services: [],
      socialLinks: { website: 'https://ecobuild.vn' }
    }
  ];

  for (const arc of initialArchitects) {
    // 1. Kiểm tra User đã tồn tại theo Email chưa
    const checkUser = await pool.request()
      .input('Email', sql.NVarChar, arc.email)
      .query('SELECT UserId, Role FROM Users WHERE Email = @Email');

    let userId = null;

    if (checkUser.recordset.length === 0) {
      // Tạo User mới với Role = 'Architect'
      const insertUser = await pool.request()
        .input('Email', sql.NVarChar, arc.email)
        .input('PasswordHash', sql.NVarChar, defaultPasswordHash)
        .input('FullName', sql.NVarChar, arc.name)
        .input('Phone', sql.NVarChar, arc.phone)
        .input('Role', sql.NVarChar, 'Architect')
        .input('AvatarUrl', sql.NVarChar, arc.avatar)
        .input('Status', sql.NVarChar, 'Active')
        .query(`
          INSERT INTO Users (Email, PasswordHash, FullName, Phone, Role, AvatarUrl, Status, CreatedAt, UpdatedAt)
          OUTPUT INSERTED.UserId
          VALUES (@Email, @PasswordHash, @FullName, @Phone, @Role, @AvatarUrl, @Status, GETDATE(), GETDATE())
        `);
      userId = insertUser.recordset[0].UserId;
      console.log(`Đã tạo User Architect [${arc.name}] - UserId: ${userId}`);
    } else {
      userId = checkUser.recordset[0].UserId;
      // Đảm bảo Role = 'Architect'
      await pool.request()
        .input('UserId', sql.Int, userId)
        .query("UPDATE Users SET Role = 'Architect', Status = 'Active' WHERE UserId = @UserId");
      console.log(`Đã cập nhật User Architect [${arc.name}] - UserId: ${userId}`);
    }

    // 2. Tạo hoặc cập nhật ArchitectProfiles
    const checkProfile = await pool.request()
      .input('UserId', sql.Int, userId)
      .query('SELECT ProfileId FROM ArchitectProfiles WHERE UserId = @UserId');

    if (checkProfile.recordset.length === 0) {
      await pool.request()
        .input('UserId', sql.Int, userId)
        .input('Title', sql.NVarChar, arc.title)
        .input('Bio', sql.NVarChar, arc.bio)
        .input('Company', sql.NVarChar, arc.company)
        .input('City', sql.NVarChar, arc.city)
        .input('District', sql.NVarChar, arc.district)
        .input('Specialties', sql.NVarChar, JSON.stringify(arc.specialties))
        .input('Styles', sql.NVarChar, JSON.stringify(arc.styles))
        .input('ExperienceYears', sql.Int, arc.experienceYears)
        .input('ProjectsCount', sql.Int, arc.projectsCount)
        .input('Rating', sql.Decimal(3, 2), arc.rating)
        .input('ReviewCount', sql.Int, arc.reviewCount)
        .input('ConsultationPrice', sql.Decimal(18, 2), arc.consultationPrice)
        .input('StartingPrice', sql.Decimal(18, 2), arc.startingPrice)
        .input('Languages', sql.NVarChar, JSON.stringify(arc.languages))
        .input('CoverImage', sql.NVarChar, arc.coverImage)
        .input('Verified', sql.Bit, arc.verified)
        .input('Availability', sql.NVarChar, arc.availability)
        .input('Services', sql.NVarChar, JSON.stringify(arc.services))
        .input('SocialLinks', sql.NVarChar, JSON.stringify(arc.socialLinks))
        .input('ApprovalStatus', sql.NVarChar, 'Approved')
        .query(`
          INSERT INTO ArchitectProfiles (
            UserId, Title, Bio, Company, City, District, Specialties, Styles,
            ExperienceYears, ProjectsCount, Rating, ReviewCount, ConsultationPrice,
            StartingPrice, Languages, CoverImage, Verified, Availability, Services,
            SocialLinks, ApprovalStatus, CreatedAt, UpdatedAt
          )
          VALUES (
            @UserId, @Title, @Bio, @Company, @City, @District, @Specialties, @Styles,
            @ExperienceYears, @ProjectsCount, @Rating, @ReviewCount, @ConsultationPrice,
            @StartingPrice, @Languages, @CoverImage, @Verified, @Availability, @Services,
            @SocialLinks, @ApprovalStatus, GETDATE(), GETDATE()
          )
        `);
      console.log(`Đã tạo ArchitectProfile cho [${arc.name}]`);
    } else {
      await pool.request()
        .input('UserId', sql.Int, userId)
        .input('Title', sql.NVarChar, arc.title)
        .input('Bio', sql.NVarChar, arc.bio)
        .input('Company', sql.NVarChar, arc.company)
        .input('City', sql.NVarChar, arc.city)
        .input('District', sql.NVarChar, arc.district)
        .input('Specialties', sql.NVarChar, JSON.stringify(arc.specialties))
        .input('Styles', sql.NVarChar, JSON.stringify(arc.styles))
        .input('ExperienceYears', sql.Int, arc.experienceYears)
        .input('ProjectsCount', sql.Int, arc.projectsCount)
        .input('Rating', sql.Decimal(3, 2), arc.rating)
        .input('ReviewCount', sql.Int, arc.reviewCount)
        .input('ConsultationPrice', sql.Decimal(18, 2), arc.consultationPrice)
        .input('StartingPrice', sql.Decimal(18, 2), arc.startingPrice)
        .input('Languages', sql.NVarChar, JSON.stringify(arc.languages))
        .input('CoverImage', sql.NVarChar, arc.coverImage)
        .input('Verified', sql.Bit, arc.verified)
        .input('Availability', sql.NVarChar, arc.availability)
        .input('Services', sql.NVarChar, JSON.stringify(arc.services))
        .input('SocialLinks', sql.NVarChar, JSON.stringify(arc.socialLinks))
        .input('ApprovalStatus', sql.NVarChar, 'Approved')
        .query(`
          UPDATE ArchitectProfiles 
          SET Title = @Title, Bio = @Bio, Company = @Company, City = @City, District = @District,
              Specialties = @Specialties, Styles = @Styles, ExperienceYears = @ExperienceYears,
              ProjectsCount = @ProjectsCount, Rating = @Rating, ReviewCount = @ReviewCount,
              ConsultationPrice = @ConsultationPrice, StartingPrice = @StartingPrice,
              Languages = @Languages, CoverImage = @CoverImage, Verified = @Verified,
              Availability = @Availability, Services = @Services, SocialLinks = @SocialLinks,
              ApprovalStatus = @ApprovalStatus, UpdatedAt = GETDATE()
          WHERE UserId = @UserId
        `);
      console.log(`Đã cập nhật ArchitectProfile cho [${arc.name}]`);
    }
  }

  // 3. Gán một số bản vẽ trong Designs cho KTS đầu tiên
  const firstArch = await pool.request()
    .query("SELECT TOP 1 UserId FROM Users WHERE Role = 'Architect' ORDER BY UserId ASC");
  if (firstArch.recordset.length > 0) {
    const fId = firstArch.recordset[0].UserId;
    await pool.request()
      .input('ArchId', sql.Int, fId)
      .query("UPDATE Designs SET ArchitectId = @ArchId WHERE ArchitectId IS NULL OR ArchitectId NOT IN (SELECT UserId FROM Users WHERE Role = 'Architect')");
  }

  console.log('--- Hoàn tất đồng bộ ArchitectProfiles & Users thành công! ---');
  process.exit(0);
}

run().catch(err => {
  console.error('Lỗi khi migration Kiến Trúc Sư:', err);
  process.exit(1);
});
