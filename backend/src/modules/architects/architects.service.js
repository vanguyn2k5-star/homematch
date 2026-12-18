const bcrypt = require('bcryptjs');
const { getPool, sql } = require('../../config/database');

const parseJsonSafe = (val, fallback = null) => {
  if (!val) return fallback;
  if (typeof val === 'object') return val;
  try {
    return JSON.parse(val);
  } catch (e) {
    return fallback;
  }
};

const queryArchitects = async (options = {}) => {
  const pool = await getPool();
  let query = `
    SELECT u.UserId AS ArchitectId, u.FullName AS Name, u.Email, u.Phone, u.AvatarUrl AS Avatar, u.Status, u.CreatedAt,
           ap.ProfileId, ap.Title, ap.Bio, ap.Company, ap.City, ap.District, ap.Address,
           ap.Specialties, ap.Styles, ap.ExperienceYears, ap.Rating, ap.ReviewCount,
           ap.ConsultationPrice, ap.StartingPrice, ap.Languages, ap.CoverImage, ap.Verified,
           ap.Availability, ap.Services, ap.SocialLinks, ap.ApprovalStatus,
           COALESCE(
             (SELECT COUNT(1) FROM Designs d WHERE d.ArchitectId = u.UserId),
             ap.ProjectsCount,
             0
           ) AS Projects
    FROM Users u
    LEFT JOIN ArchitectProfiles ap ON u.UserId = ap.UserId
    WHERE u.Role = 'Architect' AND u.Status = 'Active' AND (ap.ApprovalStatus = 'Approved' OR ap.ApprovalStatus IS NULL)
  `;

  if (options.search) {
    const s = options.search.replace(/'/g, "''");
    query += ` AND (u.FullName LIKE N'%${s}%' OR ap.Title LIKE N'%${s}%' OR ap.Company LIKE N'%${s}%' OR ap.Bio LIKE N'%${s}%')`;
  }

  if (options.location) {
    const loc = options.location.replace(/'/g, "''");
    query += ` AND (ap.City LIKE N'%${loc}%' OR ap.District LIKE N'%${loc}%')`;
  }

  if (options.experience && Number(options.experience) > 0) {
    query += ` AND ap.ExperienceYears >= ${Number(options.experience)}`;
  }

  if (options.minRating && Number(options.minRating) > 0) {
    query += ` AND ap.Rating >= ${Number(options.minRating)}`;
  }

  query += ` ORDER BY ap.Rating DESC, u.CreatedAt DESC`;

  const dataResult = await pool.request().query(query);

  const formatted = dataResult.recordset.map(row => ({
    ...row,
    Specialties: parseJsonSafe(row.Specialties, []),
    Styles: parseJsonSafe(row.Styles, []),
    Languages: parseJsonSafe(row.Languages, ['Tiếng Việt']),
    Services: parseJsonSafe(row.Services, []),
    SocialLinks: parseJsonSafe(row.SocialLinks, {}),
    Experience: `${row.ExperienceYears || 5} năm`,
    Rating: row.Rating ? Number(row.Rating) : 4.8,
    Reviews: row.ReviewCount || 0,
    Projects: row.Projects || 0,
    Location: row.City ? `${row.District ? row.District + ', ' : ''}${row.City}` : 'Toàn quốc'
  }));

  return {
    data: formatted,
    total: formatted.length
  };
};

const getArchitectById = async (id) => {
  const pool = await getPool();
  const parsedId = Number(id);
  if (!Number.isInteger(parsedId) || parsedId <= 0) {
    return null;
  }

  const result = await pool.request()
    .input('Id', sql.Int, parsedId)
    .query(`
      SELECT u.UserId AS ArchitectId, u.FullName AS Name, u.Email, u.Phone, u.AvatarUrl AS Avatar, u.Status, u.CreatedAt,
             ap.ProfileId, ap.Title, ap.Bio, ap.Company, ap.City, ap.District, ap.Address,
             ap.Specialties, ap.Styles, ap.ExperienceYears, ap.Rating, ap.ReviewCount,
             ap.ConsultationPrice, ap.StartingPrice, ap.Languages, ap.CoverImage, ap.Verified,
             ap.Availability, ap.Services, ap.SocialLinks, ap.ApprovalStatus,
             COALESCE(
               (SELECT COUNT(1) FROM Designs d WHERE d.ArchitectId = u.UserId),
               ap.ProjectsCount,
               0
             ) AS Projects
      FROM Users u
      LEFT JOIN ArchitectProfiles ap ON u.UserId = ap.UserId
      WHERE u.UserId = @Id AND u.Role = 'Architect'
    `);

  if (result.recordset.length === 0) return null;

  const row = result.recordset[0];

  // Fetch designs of this architect
  const designsResult = await pool.request()
    .input('ArchitectId', sql.Int, parsedId)
    .query(`
      SELECT DesignId, Title, Style, Category, EstimatedCost, Area, Floors, Bedrooms, Bathrooms, Image, Specs
      FROM Designs
      WHERE ArchitectId = @ArchitectId
      ORDER BY DesignId DESC
    `);

  return {
    ...row,
    Specialties: parseJsonSafe(row.Specialties, []),
    Styles: parseJsonSafe(row.Styles, []),
    Languages: parseJsonSafe(row.Languages, ['Tiếng Việt']),
    Services: parseJsonSafe(row.Services, []),
    SocialLinks: parseJsonSafe(row.SocialLinks, {}),
    Experience: `${row.ExperienceYears || 5} năm`,
    Rating: row.Rating ? Number(row.Rating) : 4.8,
    Reviews: row.ReviewCount || 0,
    Projects: row.Projects || 0,
    Location: row.City ? `${row.District ? row.District + ', ' : ''}${row.City}` : 'Toàn quốc',
    portfolio: designsResult.recordset
  };
};

const getAllArchitectsAdmin = async (search = '', status = '', specialty = '') => {
  const pool = await getPool();
  let query = `
    SELECT u.UserId AS ArchitectId, u.FullName AS Name, u.Email, u.Phone, u.AvatarUrl AS Avatar,
           u.Status, u.CreatedAt,
           ap.ProfileId, ap.Title, ap.Bio, ap.Company, ap.City, ap.District,
           ap.Specialties, ap.Styles, ap.ExperienceYears, ap.Rating, ap.ReviewCount,
           ap.ConsultationPrice, ap.StartingPrice, ap.CoverImage, ap.Verified,
           ap.Availability, ap.ApprovalStatus,
           COALESCE(
             (SELECT COUNT(1) FROM Designs d WHERE d.ArchitectId = u.UserId),
             ap.ProjectsCount,
             0
           ) AS Projects
    FROM Users u
    LEFT JOIN ArchitectProfiles ap ON u.UserId = ap.UserId
    WHERE u.Role = 'Architect'
  `;

  if (search) {
    const s = search.replace(/'/g, "''");
    query += ` AND (u.FullName LIKE N'%${s}%' OR u.Email LIKE N'%${s}%' OR u.Phone LIKE N'%${s}%' OR ap.Title LIKE N'%${s}%' OR ap.Company LIKE N'%${s}%')`;
  }

  if (status && status !== 'All') {
    query += ` AND (u.Status = '${status}' OR ap.ApprovalStatus = '${status}')`;
  }

  if (specialty && specialty !== 'All') {
    query += ` AND ap.Specialties LIKE N'%${specialty.replace(/'/g, "''")}%'`;
  }

  query += ` ORDER BY u.UserId DESC`;

  const result = await pool.request().query(query);

  return result.recordset.map(row => ({
    ...row,
    Specialties: parseJsonSafe(row.Specialties, []),
    Styles: parseJsonSafe(row.Styles, []),
    Experience: `${row.ExperienceYears || 5} năm`,
    Projects: row.Projects || 0,
    Rating: row.Rating ? Number(row.Rating) : 5.0
  }));
};

const createArchitectAdmin = async (data) => {
  const pool = await getPool();

  if (!data.email || !data.fullName) {
    const err = new Error('Họ và tên cùng Email là bắt buộc');
    err.statusCode = 400;
    throw err;
  }

  // 1. Kiểm tra email đã tồn tại
  const checkEmail = await pool.request()
    .input('Email', sql.NVarChar, data.email.trim())
    .query('SELECT UserId, Role FROM Users WHERE Email = @Email');

  if (checkEmail.recordset.length > 0) {
    const err = new Error(`Email [${data.email}] đã được đăng ký trong hệ thống.`);
    err.statusCode = 400;
    throw err;
  }

  // 2. Hash mật khẩu
  const rawPassword = data.password && data.password.trim() ? data.password.trim() : 'Architect@123';
  const passwordHash = await bcrypt.hash(rawPassword, 10);

  // 3. Tạo User role='Architect'
  const insertUser = await pool.request()
    .input('Email', sql.NVarChar, data.email.trim())
    .input('PasswordHash', sql.NVarChar, passwordHash)
    .input('FullName', sql.NVarChar, data.fullName.trim())
    .input('Phone', sql.NVarChar, data.phone ? data.phone.trim() : null)
    .input('Role', sql.NVarChar, 'Architect')
    .input('AvatarUrl', sql.NVarChar, data.avatar || null)
    .input('Status', sql.NVarChar, data.status || 'Active')
    .query(`
      INSERT INTO Users (Email, PasswordHash, FullName, Phone, Role, AvatarUrl, Status, CreatedAt, UpdatedAt)
      OUTPUT INSERTED.UserId
      VALUES (@Email, @PasswordHash, @FullName, @Phone, @Role, @AvatarUrl, @Status, GETDATE(), GETDATE())
    `);

  const userId = insertUser.recordset[0].UserId;

  // 4. Tạo ArchitectProfile
  const specialtiesStr = typeof data.specialties === 'object' ? JSON.stringify(data.specialties) : (data.specialties || '[]');
  const stylesStr = typeof data.styles === 'object' ? JSON.stringify(data.styles) : (data.styles || '[]');
  const languagesStr = typeof data.languages === 'object' ? JSON.stringify(data.languages) : (data.languages || '["Tiếng Việt"]');
  const servicesStr = typeof data.services === 'object' ? JSON.stringify(data.services) : (data.services || '[]');
  const socialLinksStr = typeof data.socialLinks === 'object' ? JSON.stringify(data.socialLinks) : (data.socialLinks || '{}');

  await pool.request()
    .input('UserId', sql.Int, userId)
    .input('Title', sql.NVarChar, data.title || 'Kiến trúc sư')
    .input('Bio', sql.NVarChar, data.bio || '')
    .input('Company', sql.NVarChar, data.company || '')
    .input('City', sql.NVarChar, data.city || 'TP. Hồ Chí Minh')
    .input('District', sql.NVarChar, data.district || '')
    .input('Address', sql.NVarChar, data.address || '')
    .input('Specialties', sql.NVarChar, specialtiesStr)
    .input('Styles', sql.NVarChar, stylesStr)
    .input('ExperienceYears', sql.Int, data.experienceYears ? Number(data.experienceYears) : 5)
    .input('ProjectsCount', sql.Int, data.projectsCount ? Number(data.projectsCount) : 0)
    .input('Rating', sql.Decimal(3, 2), data.rating ? Number(data.rating) : 5.0)
    .input('ReviewCount', sql.Int, data.reviewCount ? Number(data.reviewCount) : 0)
    .input('ConsultationPrice', sql.Decimal(18, 2), data.consultationPrice ? Number(data.consultationPrice) : 0)
    .input('StartingPrice', sql.Decimal(18, 2), data.startingPrice ? Number(data.startingPrice) : 0)
    .input('Languages', sql.NVarChar, languagesStr)
    .input('CoverImage', sql.NVarChar, data.coverImage || null)
    .input('Verified', sql.Bit, data.verified !== undefined ? (data.verified ? 1 : 0) : 1)
    .input('Availability', sql.NVarChar, data.availability || 'Available')
    .input('Services', sql.NVarChar, servicesStr)
    .input('SocialLinks', sql.NVarChar, socialLinksStr)
    .input('ApprovalStatus', sql.NVarChar, data.approvalStatus || 'Approved')
    .query(`
      INSERT INTO ArchitectProfiles (
        UserId, Title, Bio, Company, City, District, Address, Specialties, Styles,
        ExperienceYears, ProjectsCount, Rating, ReviewCount, ConsultationPrice,
        StartingPrice, Languages, CoverImage, Verified, Availability, Services,
        SocialLinks, ApprovalStatus, CreatedAt, UpdatedAt
      )
      VALUES (
        @UserId, @Title, @Bio, @Company, @City, @District, @Address, @Specialties, @Styles,
        @ExperienceYears, @ProjectsCount, @Rating, @ReviewCount, @ConsultationPrice,
        @StartingPrice, @Languages, @CoverImage, @Verified, @Availability, @Services,
        @SocialLinks, @ApprovalStatus, GETDATE(), GETDATE()
      )
    `);

  return getArchitectById(userId);
};

const updateArchitectAdmin = async (id, data) => {
  const pool = await getPool();
  const userId = Number(id);

  // 1. Cập nhật bảng Users
  const userReq = pool.request()
    .input('UserId', sql.Int, userId)
    .input('FullName', sql.NVarChar, data.fullName || data.name)
    .input('Phone', sql.NVarChar, data.phone || null)
    .input('AvatarUrl', sql.NVarChar, data.avatar || null)
    .input('Status', sql.NVarChar, data.status || 'Active');

  let updateUserSql = `
    UPDATE Users 
    SET FullName = @FullName, Phone = @Phone, AvatarUrl = @AvatarUrl, Status = @Status, UpdatedAt = GETDATE()
  `;

  if (data.password && data.password.trim()) {
    const passwordHash = await bcrypt.hash(data.password.trim(), 10);
    userReq.input('PasswordHash', sql.NVarChar, passwordHash);
    updateUserSql += `, PasswordHash = @PasswordHash`;
  }

  updateUserSql += ` WHERE UserId = @UserId AND Role = 'Architect'`;
  await userReq.query(updateUserSql);

  // 2. Cập nhật bảng ArchitectProfiles
  const specialtiesStr = typeof data.specialties === 'object' ? JSON.stringify(data.specialties) : (data.specialties || '[]');
  const stylesStr = typeof data.styles === 'object' ? JSON.stringify(data.styles) : (data.styles || '[]');
  const languagesStr = typeof data.languages === 'object' ? JSON.stringify(data.languages) : (data.languages || '["Tiếng Việt"]');
  const servicesStr = typeof data.services === 'object' ? JSON.stringify(data.services) : (data.services || '[]');
  const socialLinksStr = typeof data.socialLinks === 'object' ? JSON.stringify(data.socialLinks) : (data.socialLinks || '{}');

  const checkProfile = await pool.request().input('UserId', sql.Int, userId).query('SELECT ProfileId FROM ArchitectProfiles WHERE UserId = @UserId');

  if (checkProfile.recordset.length === 0) {
    // Tạo mới profile nếu chưa có
    await pool.request()
      .input('UserId', sql.Int, userId)
      .input('Title', sql.NVarChar, data.title || 'Kiến trúc sư')
      .input('Bio', sql.NVarChar, data.bio || '')
      .input('Company', sql.NVarChar, data.company || '')
      .input('City', sql.NVarChar, data.city || 'TP. Hồ Chí Minh')
      .input('District', sql.NVarChar, data.district || '')
      .input('Address', sql.NVarChar, data.address || '')
      .input('Specialties', sql.NVarChar, specialtiesStr)
      .input('Styles', sql.NVarChar, stylesStr)
      .input('ExperienceYears', sql.Int, data.experienceYears ? Number(data.experienceYears) : 5)
      .input('ProjectsCount', sql.Int, data.projectsCount ? Number(data.projectsCount) : 0)
      .input('Rating', sql.Decimal(3, 2), data.rating ? Number(data.rating) : 5.0)
      .input('ReviewCount', sql.Int, data.reviewCount ? Number(data.reviewCount) : 0)
      .input('ConsultationPrice', sql.Decimal(18, 2), data.consultationPrice ? Number(data.consultationPrice) : 0)
      .input('StartingPrice', sql.Decimal(18, 2), data.startingPrice ? Number(data.startingPrice) : 0)
      .input('Languages', sql.NVarChar, languagesStr)
      .input('CoverImage', sql.NVarChar, data.coverImage || null)
      .input('Verified', sql.Bit, data.verified !== undefined ? (data.verified ? 1 : 0) : 1)
      .input('Availability', sql.NVarChar, data.availability || 'Available')
      .input('Services', sql.NVarChar, servicesStr)
      .input('SocialLinks', sql.NVarChar, socialLinksStr)
      .input('ApprovalStatus', sql.NVarChar, data.approvalStatus || 'Approved')
      .query(`
        INSERT INTO ArchitectProfiles (
          UserId, Title, Bio, Company, City, District, Address, Specialties, Styles,
          ExperienceYears, ProjectsCount, Rating, ReviewCount, ConsultationPrice,
          StartingPrice, Languages, CoverImage, Verified, Availability, Services,
          SocialLinks, ApprovalStatus, CreatedAt, UpdatedAt
        )
        VALUES (
          @UserId, @Title, @Bio, @Company, @City, @District, @Address, @Specialties, @Styles,
          @ExperienceYears, @ProjectsCount, @Rating, @ReviewCount, @ConsultationPrice,
          @StartingPrice, @Languages, @CoverImage, @Verified, @Availability, @Services,
          @SocialLinks, @ApprovalStatus, GETDATE(), GETDATE()
        )
      `);
  } else {
    await pool.request()
      .input('UserId', sql.Int, userId)
      .input('Title', sql.NVarChar, data.title || 'Kiến trúc sư')
      .input('Bio', sql.NVarChar, data.bio || '')
      .input('Company', sql.NVarChar, data.company || '')
      .input('City', sql.NVarChar, data.city || 'TP. Hồ Chí Minh')
      .input('District', sql.NVarChar, data.district || '')
      .input('Address', sql.NVarChar, data.address || '')
      .input('Specialties', sql.NVarChar, specialtiesStr)
      .input('Styles', sql.NVarChar, stylesStr)
      .input('ExperienceYears', sql.Int, data.experienceYears ? Number(data.experienceYears) : 5)
      .input('ProjectsCount', sql.Int, data.projectsCount ? Number(data.projectsCount) : 0)
      .input('ConsultationPrice', sql.Decimal(18, 2), data.consultationPrice ? Number(data.consultationPrice) : 0)
      .input('StartingPrice', sql.Decimal(18, 2), data.startingPrice ? Number(data.startingPrice) : 0)
      .input('Languages', sql.NVarChar, languagesStr)
      .input('CoverImage', sql.NVarChar, data.coverImage || null)
      .input('Verified', sql.Bit, data.verified !== undefined ? (data.verified ? 1 : 0) : 1)
      .input('Availability', sql.NVarChar, data.availability || 'Available')
      .input('Services', sql.NVarChar, servicesStr)
      .input('SocialLinks', sql.NVarChar, socialLinksStr)
      .input('ApprovalStatus', sql.NVarChar, data.approvalStatus || 'Approved')
      .query(`
        UPDATE ArchitectProfiles 
        SET Title = @Title, Bio = @Bio, Company = @Company, City = @City, District = @District,
            Address = @Address, Specialties = @Specialties, Styles = @Styles,
            ExperienceYears = @ExperienceYears, ProjectsCount = @ProjectsCount,
            ConsultationPrice = @ConsultationPrice, StartingPrice = @StartingPrice,
            Languages = @Languages, CoverImage = @CoverImage, Verified = @Verified,
            Availability = @Availability, Services = @Services, SocialLinks = @SocialLinks,
            ApprovalStatus = @ApprovalStatus, UpdatedAt = GETDATE()
        WHERE UserId = @UserId
      `);
  }

  return getArchitectById(userId);
};

const changeArchitectStatusAdmin = async (id, status) => {
  const pool = await getPool();
  await pool.request()
    .input('Id', sql.Int, id)
    .input('Status', sql.NVarChar, status)
    .query(`
      UPDATE Users SET Status = @Status, UpdatedAt = GETDATE() WHERE UserId = @Id AND Role = 'Architect';
      UPDATE ArchitectProfiles 
      SET ApprovalStatus = CASE WHEN @Status = 'Active' THEN 'Approved' WHEN @Status = 'Pending' THEN 'Pending' ELSE 'Rejected' END,
          UpdatedAt = GETDATE()
      WHERE UserId = @Id;
    `);
};

const deleteArchitectAdmin = async (id) => {
  const pool = await getPool();
  // Safe lock or remove
  await pool.request()
    .input('Id', sql.Int, id)
    .query(`
      UPDATE Users 
      SET Status = 'Locked', UpdatedAt = GETDATE()
      WHERE UserId = @Id AND Role = 'Architect';
      UPDATE ArchitectProfiles
      SET ApprovalStatus = 'Rejected', Availability = 'Unavailable', UpdatedAt = GETDATE()
      WHERE UserId = @Id;
    `);
};

const getFollowedArchitects = async (userId) => {
  const pool = await getPool();
  const result = await pool.request()
    .input('UserId', sql.Int, Number(userId))
    .query(`
      SELECT a.UserId AS ArchitectId, a.FullName AS Name, a.Email,
             a.AvatarUrl AS Avatar, af.CreatedAt AS FollowedAt,
             ap.Title, ap.City, ap.Rating
      FROM ArchitectFollows af
      INNER JOIN Users a ON a.UserId = af.ArchitectId AND a.Role = 'Architect'
      LEFT JOIN ArchitectProfiles ap ON a.UserId = ap.UserId
      WHERE af.UserId = @UserId
      ORDER BY af.CreatedAt DESC
    `);
  return { data: result.recordset, total: result.recordset.length };
};

const assertArchitectId = (architectId) => {
  const parsedId = Number(architectId);
  if (!Number.isInteger(parsedId) || parsedId <= 0) {
    const error = new Error('Mã kiến trúc sư không hợp lệ');
    error.statusCode = 400;
    throw error;
  }
  return parsedId;
};

const isFollowingArchitect = async (userId, architectId) => {
  const pool = await getPool();
  const result = await pool.request()
    .input('UserId', sql.Int, Number(userId))
    .input('ArchitectId', sql.Int, assertArchitectId(architectId))
    .query(`
      SELECT TOP 1 1 AS IsFollowing
      FROM ArchitectFollows af
      INNER JOIN Users a ON a.UserId = af.ArchitectId AND a.Role = 'Architect'
      WHERE af.UserId = @UserId AND af.ArchitectId = @ArchitectId
    `);
  return result.recordset.length > 0;
};

const followArchitect = async (userId, architectId) => {
  const pool = await getPool();
  const parsedArchitectId = assertArchitectId(architectId);
  const result = await pool.request()
    .input('ArchitectId', sql.Int, parsedArchitectId)
    .query("SELECT UserId FROM Users WHERE UserId = @ArchitectId AND Role = 'Architect'");
  if (result.recordset.length === 0) {
    const error = new Error('Không tìm thấy kiến trúc sư');
    error.statusCode = 404;
    throw error;
  }

  await pool.request()
    .input('UserId', sql.Int, Number(userId))
    .input('ArchitectId', sql.Int, parsedArchitectId)
    .query(`
      IF NOT EXISTS (SELECT 1 FROM ArchitectFollows WHERE UserId = @UserId AND ArchitectId = @ArchitectId)
      INSERT INTO ArchitectFollows (UserId, ArchitectId) VALUES (@UserId, @ArchitectId)
    `);
};

const unfollowArchitect = async (userId, architectId) => {
  const pool = await getPool();
  await pool.request()
    .input('UserId', sql.Int, Number(userId))
    .input('ArchitectId', sql.Int, assertArchitectId(architectId))
    .query('DELETE FROM ArchitectFollows WHERE UserId = @UserId AND ArchitectId = @ArchitectId');
};

module.exports = {
  queryArchitects,
  getArchitectById,
  getAllArchitectsAdmin,
  createArchitectAdmin,
  updateArchitectAdmin,
  changeArchitectStatusAdmin,
  deleteArchitectAdmin,
  getFollowedArchitects,
  isFollowingArchitect,
  followArchitect,
  unfollowArchitect
};
