const { getPool, sql } = require('../../config/database');

const getAllLands = async (filter = {}, options = {}) => {
  const pool = await getPool();
  const request = pool.request();
  
  let baseQuery = `
    FROM Lands l 
    WHERE (l.ApprovalStatus = 'Active' OR l.ApprovalStatus = 'Approved' OR l.ApprovalStatus IS NULL)
  `;

  if (filter.search) {
    baseQuery += " AND (l.Title LIKE @Search OR l.City LIKE @Search OR l.Address LIKE @Search OR l.District LIKE @Search)";
    request.input('Search', sql.NVarChar, `%${filter.search}%`);
  }

  if (filter.zoningType && filter.zoningType !== 'All' && filter.zoningType !== 'Tất cả') {
    baseQuery += " AND (l.ZoningType LIKE @ZoningType OR l.Title LIKE @ZoningType)";
    request.input('ZoningType', sql.NVarChar, `%${filter.zoningType}%`);
  }

  if (filter.city) {
    baseQuery += " AND l.City LIKE @City";
    request.input('City', sql.NVarChar, `%${filter.city}%`);
  }

  if (filter.minPrice) {
    baseQuery += " AND l.Price >= @MinPrice";
    request.input('MinPrice', sql.Decimal(18, 2), filter.minPrice);
  }

  if (filter.maxPrice) {
    baseQuery += " AND l.Price <= @MaxPrice";
    request.input('MaxPrice', sql.Decimal(18, 2), filter.maxPrice);
  }

  if (filter.minArea) {
    baseQuery += " AND l.Area >= @MinArea";
    request.input('MinArea', sql.Decimal(10, 2), filter.minArea);
  }

  if (filter.maxArea) {
    baseQuery += " AND l.Area <= @MaxArea";
    request.input('MaxArea', sql.Decimal(10, 2), filter.maxArea);
  }

  let orderBy = "l.LandId DESC";
  if (options.sort === 'price-asc') orderBy = "l.Price ASC";
  else if (options.sort === 'price-desc') orderBy = "l.Price DESC";
  else if (options.sort === 'area-asc') orderBy = "l.Area ASC";
  else if (options.sort === 'area-desc') orderBy = "l.Area DESC";

  const res = await request.query(`
    SELECT l.LandId, l.SellerId, l.Title, l.Price, l.Area, l.City, l.Status, l.AreaId, l.ApprovalStatus,
      l.Description, l.Address, l.District, l.Ward, l.ZoningType, l.Frontage, l.Depth, l.RoadWidth,
      l.Direction, l.LegalStatus, l.ListingType, l.CreatedAt, l.UpdatedAt,
      COALESCE(l.Image, (SELECT TOP 1 ImageUrl FROM LandImages li WHERE li.LandId = l.LandId ORDER BY li.IsPrimary DESC, li.OrderIndex ASC)) as Image,
      (SELECT COUNT(*) FROM LandImages li WHERE li.LandId = l.LandId) as ImageCount
    ${baseQuery}
    ORDER BY ${orderBy}
  `);

  return res.recordset;
};

const getLandById = async (id) => {
  const pool = await getPool();
  const req = pool.request();
  req.input('id', sql.Int, id);
  const res = await req.query('SELECT * FROM Lands WHERE LandId = @id');
  
  if (res.recordset.length === 0) throw new Error('Không tìm thấy thông tin đất');
  const land = res.recordset[0];

  const imgResult = await pool.request()
    .input('id', sql.Int, id)
    .query('SELECT ImageId, ImageUrl, IsPrimary, Category, OrderIndex, Caption FROM LandImages WHERE LandId = @id ORDER BY OrderIndex ASC, ImageId ASC');
  
  land.images = imgResult.recordset.map(r => r.ImageUrl);
  land.imageGallery = imgResult.recordset;
  if (!land.Image && land.images.length > 0) {
    land.Image = land.images[0];
  }
  return land;
};

const createLand = async (data) => {
  const pool = await getPool();
  const coverImage = data.image || (data.images && data.images.length > 0 ? (typeof data.images[0] === 'string' ? data.images[0] : data.images[0].url) : null);

  const result = await pool.request()
    .input('SellerId', sql.Int, data.sellerId)
    .input('Title', sql.NVarChar, data.title)
    .input('Description', sql.NVarChar, data.description || '')
    .input('Price', sql.Decimal(18, 2), data.price)
    .input('Area', sql.Decimal(10, 2), data.area)
    .input('Address', sql.NVarChar, data.address || data.location || '')
    .input('City', sql.NVarChar, data.city || 'TP. Hồ Chí Minh')
    .input('District', sql.NVarChar, data.district || null)
    .input('Ward', sql.NVarChar, data.ward || null)
    .input('ZoningType', sql.NVarChar, data.zoningType || 'Đất thổ cư')
    .input('Frontage', sql.Decimal(10, 2), data.frontage || null)
    .input('Depth', sql.Decimal(10, 2), data.depth || null)
    .input('RoadWidth', sql.Decimal(10, 2), data.roadWidth || null)
    .input('Direction', sql.NVarChar, data.direction || null)
    .input('LegalStatus', sql.NVarChar, data.legalStatus || 'Sổ hồng riêng')
    .input('Status', sql.NVarChar, data.status || 'Available')
    .input('ApprovalStatus', sql.NVarChar, data.approvalStatus || data.status || 'Active')
    .input('Image', sql.NVarChar, coverImage)
    .input('ListingType', sql.NVarChar, data.listingType || 'Bán')
    .query(`
      INSERT INTO Lands (
        SellerId, Title, Description, Price, Area, Address, City, District, Ward,
        ZoningType, Frontage, Depth, RoadWidth, Direction, LegalStatus, Status,
        ApprovalStatus, Image, ListingType, CreatedAt, UpdatedAt
      )
      OUTPUT INSERTED.LandId
      VALUES (
        @SellerId, @Title, @Description, @Price, @Area, @Address, @City, @District, @Ward,
        @ZoningType, @Frontage, @Depth, @RoadWidth, @Direction, @LegalStatus, @Status,
        @ApprovalStatus, @Image, @ListingType, GETDATE(), GETDATE()
      )
    `);

  const landId = result.recordset[0].LandId;

  // Insert LandImages if provided
  if (data.images && Array.isArray(data.images) && data.images.length > 0) {
    for (let i = 0; i < data.images.length; i++) {
      const img = data.images[i];
      const imgUrl = typeof img === 'string' ? img : img.url;
      const isPrimary = (typeof img === 'object' && img.isPrimary) || (imgUrl === coverImage) || (i === 0 && !coverImage);
      const category = (typeof img === 'object' && img.category) ? img.category : 'Tổng quan';
      const orderIndex = (typeof img === 'object' && img.orderIndex !== undefined) ? img.orderIndex : i;
      const caption = (typeof img === 'object' && img.caption) ? img.caption : null;

      if (imgUrl) {
        await pool.request()
          .input('LandId', sql.Int, landId)
          .input('ImageUrl', sql.NVarChar, imgUrl)
          .input('IsPrimary', sql.Bit, isPrimary ? 1 : 0)
          .input('Category', sql.NVarChar, category)
          .input('OrderIndex', sql.Int, orderIndex)
          .input('Caption', sql.NVarChar, caption)
          .query(`
            INSERT INTO LandImages (LandId, ImageUrl, IsPrimary, Category, OrderIndex, Caption)
            VALUES (@LandId, @ImageUrl, @IsPrimary, @Category, @OrderIndex, @Caption)
          `);
      }
    }
  }

  return { landId, ...result.recordset[0] };
};

const updateLand = async (id, data) => {
  const pool = await getPool();
  const coverImage = data.image || (data.images && data.images.length > 0 ? (typeof data.images[0] === 'string' ? data.images[0] : data.images[0].url) : null);

  await pool.request()
    .input('Id', sql.Int, id)
    .input('Title', sql.NVarChar, data.title)
    .input('Description', sql.NVarChar, data.description || '')
    .input('Price', sql.Decimal(18, 2), data.price)
    .input('Area', sql.Decimal(10, 2), data.area)
    .input('Address', sql.NVarChar, data.address || data.location || '')
    .input('City', sql.NVarChar, data.city || 'TP. Hồ Chí Minh')
    .input('District', sql.NVarChar, data.district || null)
    .input('Ward', sql.NVarChar, data.ward || null)
    .input('ZoningType', sql.NVarChar, data.zoningType || 'Đất thổ cư')
    .input('Frontage', sql.Decimal(10, 2), data.frontage || null)
    .input('Depth', sql.Decimal(10, 2), data.depth || null)
    .input('RoadWidth', sql.Decimal(10, 2), data.roadWidth || null)
    .input('Direction', sql.NVarChar, data.direction || null)
    .input('LegalStatus', sql.NVarChar, data.legalStatus || 'Sổ hồng riêng')
    .input('Status', sql.NVarChar, data.status || 'Available')
    .input('ApprovalStatus', sql.NVarChar, data.approvalStatus || data.status || 'Active')
    .input('Image', sql.NVarChar, coverImage)
    .input('ListingType', sql.NVarChar, data.listingType || 'Bán')
    .query(`
      UPDATE Lands 
      SET Title = @Title, Description = @Description, Price = @Price, Area = @Area,
          Address = @Address, City = @City, District = @District, Ward = @Ward,
          ZoningType = @ZoningType, Frontage = @Frontage, Depth = @Depth, RoadWidth = @RoadWidth,
          Direction = @Direction, LegalStatus = @LegalStatus, Status = @Status,
          ApprovalStatus = @ApprovalStatus, Image = @Image, ListingType = @ListingType,
          UpdatedAt = GETDATE()
      WHERE LandId = @Id
    `);

  // Refresh LandImages if new images provided
  if (data.images && Array.isArray(data.images)) {
    await pool.request().input('Id', sql.Int, id).query('DELETE FROM LandImages WHERE LandId = @Id');

    for (let i = 0; i < data.images.length; i++) {
      const img = data.images[i];
      const imgUrl = typeof img === 'string' ? img : img.url;
      const isPrimary = (typeof img === 'object' && img.isPrimary) || (imgUrl === coverImage) || (i === 0 && !coverImage);
      const category = (typeof img === 'object' && img.category) ? img.category : 'Tổng quan';
      const orderIndex = (typeof img === 'object' && img.orderIndex !== undefined) ? img.orderIndex : i;
      const caption = (typeof img === 'object' && img.caption) ? img.caption : null;

      if (imgUrl) {
        await pool.request()
          .input('LandId', sql.Int, id)
          .input('ImageUrl', sql.NVarChar, imgUrl)
          .input('IsPrimary', sql.Bit, isPrimary ? 1 : 0)
          .input('Category', sql.NVarChar, category)
          .input('OrderIndex', sql.Int, orderIndex)
          .input('Caption', sql.NVarChar, caption)
          .query(`
            INSERT INTO LandImages (LandId, ImageUrl, IsPrimary, Category, OrderIndex, Caption)
            VALUES (@LandId, @ImageUrl, @IsPrimary, @Category, @OrderIndex, @Caption)
          `);
      }
    }
  }
};

const getAllLandsAdmin = async (search, type, approvalStatus) => {
  const pool = await getPool();
  let query = `
    SELECT l.*, u.FullName as AuthorName,
      (SELECT COUNT(*) FROM LandImages li WHERE li.LandId = l.LandId) as ImageCount
    FROM Lands l
    LEFT JOIN Users u ON l.SellerId = u.UserId
    WHERE 1=1
  `;
  
  if (search) query += ` AND (l.Title LIKE N'%${search}%' OR l.Address LIKE N'%${search}%' OR l.City LIKE N'%${search}%')`;
  if (approvalStatus && approvalStatus !== 'All') query += ` AND l.ApprovalStatus = N'${approvalStatus}'`;
  
  query += ` ORDER BY l.LandId DESC`;
  
  const result = await pool.request().query(query);
  return result.recordset;
};

const changeLandStatusAdmin = async (id, status) => {
  const pool = await getPool();
  await pool.request()
    .input('Id', sql.Int, id)
    .input('Status', sql.NVarChar, status)
    .query('UPDATE Lands SET ApprovalStatus = @Status, UpdatedAt = GETDATE() WHERE LandId = @Id');
};

const deleteLandAdmin = async (id) => {
  const pool = await getPool();
  await pool.request().input('Id', sql.Int, id).query('DELETE FROM LandImages WHERE LandId = @Id');
  await pool.request().input('Id', sql.Int, id).query('DELETE FROM Lands WHERE LandId = @Id');
};

module.exports = {
  getAllLands,
  getLandById,
  createLand,
  updateLand,
  getAllLandsAdmin,
  changeLandStatusAdmin,
  deleteLandAdmin
};
