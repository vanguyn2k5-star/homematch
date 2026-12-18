const { getPool, sql } = require('../../config/database');

const queryDesigns = async (filter = {}) => {
  const pool = await getPool();
  let query = `
    SELECT d.*, u.FullName AS AuthorName, u.AvatarUrl AS AuthorAvatar
    FROM Designs d
    LEFT JOIN Users u ON d.ArchitectId = u.UserId
    WHERE 1=1
  `;
  
  if (filter.style && filter.style !== 'All') {
    query += ` AND d.Style = N'${filter.style.replace(/'/g, "''")}'`;
  }

  if (filter.category && filter.category !== 'All') {
    query += ` AND d.Category = N'${filter.category.replace(/'/g, "''")}'`;
  }

  if (filter.search) {
    query += ` AND (d.Title LIKE N'%${filter.search.replace(/'/g, "''")}%' OR d.Description LIKE N'%${filter.search.replace(/'/g, "''")}%')`;
  }

  if (filter.status && filter.status !== 'All') {
    query += ` AND d.Status = N'${filter.status.replace(/'/g, "''")}'`;
  }

  if (filter.approvalStatus && filter.approvalStatus !== 'All') {
    query += ` AND d.ApprovalStatus = N'${filter.approvalStatus.replace(/'/g, "''")}'`;
  } else {
    // By default for public users, prefer approved or active designs if approval status exists
    // (We allow all if no approvalStatus constraint is explicitly requested)
  }
  
  query += ` ORDER BY d.DesignId ASC`;
  
  if (filter.limit) {
    const limitNum = parseInt(filter.limit, 10);
    if (!isNaN(limitNum) && limitNum > 0) {
      query = query.replace('SELECT', `SELECT TOP ${limitNum}`);
    }
  }

  const result = await pool.request().query(query);
  return result.recordset;
};

const getDesignById = async (id) => {
  const pool = await getPool();
  const result = await pool.request()
    .input('Id', sql.Int, id)
    .query(`
      SELECT d.*, u.FullName AS AuthorName, u.AvatarUrl AS AuthorAvatar, u.Email AS AuthorEmail, u.Phone AS AuthorPhone
      FROM Designs d
      LEFT JOIN Users u ON d.ArchitectId = u.UserId
      WHERE d.DesignId = @Id
    `);
  
  const design = result.recordset[0];
  if (!design) return null;

  // Fetch gallery images
  const imagesResult = await pool.request()
    .input('DesignId', sql.Int, id)
    .query(`
      SELECT ImageId, ImageUrl, IsPrimary, Category, OrderIndex, Caption
      FROM DesignImages
      WHERE DesignId = @DesignId
      ORDER BY OrderIndex ASC, ImageId ASC
    `);

  design.imageGallery = imagesResult.recordset;
  design.images = imagesResult.recordset.map(img => img.ImageUrl);
  if (design.images.length === 0 && design.Image) {
    design.images = [design.Image];
  }

  // Parse JSON fields if string
  if (design.FloorPlans && typeof design.FloorPlans === 'string') {
    try { design.FloorPlans = JSON.parse(design.FloorPlans); } catch(e) {}
  }
  if (design.Rooms && typeof design.Rooms === 'string') {
    try { design.Rooms = JSON.parse(design.Rooms); } catch(e) {}
  }
  if (design.Specifications && typeof design.Specifications === 'string') {
    try { design.Specifications = JSON.parse(design.Specifications); } catch(e) {}
  }
  if (design.Tags && typeof design.Tags === 'string') {
    try { design.Tags = JSON.parse(design.Tags); } catch(e) {}
  }

  return design;
};

const getAllDesignsAdmin = async (search = '', style = '', approvalStatus = '', category = '') => {
  const pool = await getPool();
  let query = `
    SELECT d.*, u.FullName as AuthorName,
      (SELECT COUNT(1) FROM DesignImages di WHERE di.DesignId = d.DesignId) AS ImageCount
    FROM Designs d
    LEFT JOIN Users u ON d.ArchitectId = u.UserId
    WHERE 1=1
  `;
  
  if (search) {
    query += ` AND (d.Title LIKE N'%${search.replace(/'/g, "''")}%' OR u.FullName LIKE N'%${search.replace(/'/g, "''")}%')`;
  }
  if (style && style !== 'All') {
    query += ` AND d.Style = N'${style.replace(/'/g, "''")}'`;
  }
  if (category && category !== 'All') {
    query += ` AND d.Category = N'${category.replace(/'/g, "''")}'`;
  }
  if (approvalStatus && approvalStatus !== 'All') {
    query += ` AND d.ApprovalStatus = N'${approvalStatus.replace(/'/g, "''")}'`;
  }
  
  query += ` ORDER BY d.DesignId DESC`;
  
  const result = await pool.request().query(query);
  return result.recordset;
};

const createDesign = async (data) => {
  const pool = await getPool();

  // Determine cover image
  const coverImage = data.image || data.coverImage || (
    data.images && data.images.length > 0 
      ? (typeof data.images[0] === 'string' ? data.images[0] : data.images[0].url) 
      : null
  );

  // Compute specs summary if not provided
  let specsSummary = data.specs;
  if (!specsSummary) {
    const parts = [];
    if (data.floors) parts.push(`${data.floors} tầng`);
    if (data.bedrooms) parts.push(`${data.bedrooms} phòng ngủ`);
    if (data.area) parts.push(`${data.area}m²`);
    specsSummary = parts.join(' • ');
  }

  // Ensure JSON strings for array/object fields
  const floorPlansStr = typeof data.floorPlans === 'object' ? JSON.stringify(data.floorPlans) : (data.floorPlans || null);
  const roomsStr = typeof data.rooms === 'object' ? JSON.stringify(data.rooms) : (data.rooms || null);
  const specificationsStr = typeof data.specifications === 'object' ? JSON.stringify(data.specifications) : (data.specifications || null);
  const tagsStr = typeof data.tags === 'object' ? JSON.stringify(data.tags) : (data.tags || null);

  const result = await pool.request()
    .input('ArchitectId', sql.Int, data.architectId)
    .input('Title', sql.NVarChar, data.title)
    .input('Style', sql.NVarChar, data.style || 'Hiện đại')
    .input('Category', sql.NVarChar, data.category || 'nha-pho')
    .input('EstimatedCost', sql.Decimal(18, 2), data.estimatedCost || data.price || 0)
    .input('Area', sql.Decimal(10, 2), data.area ? Number(data.area) : null)
    .input('Floors', sql.Int, data.floors ? Number(data.floors) : 1)
    .input('Bedrooms', sql.Int, data.bedrooms ? Number(data.bedrooms) : 1)
    .input('Bathrooms', sql.Int, data.bathrooms ? Number(data.bathrooms) : 1)
    .input('Frontage', sql.Decimal(10, 2), data.frontage ? Number(data.frontage) : null)
    .input('Depth', sql.Decimal(10, 2), data.depth ? Number(data.depth) : null)
    .input('Direction', sql.NVarChar, data.direction || null)
    .input('Height', sql.Decimal(10, 2), data.height ? Number(data.height) : null)
    .input('Structure', sql.NVarChar, data.structure || null)
    .input('RoofType', sql.NVarChar, data.roofType || null)
    .input('Specs', sql.NVarChar, specsSummary)
    .input('Description', sql.NVarChar, data.description || '')
    .input('FloorPlans', sql.NVarChar, floorPlansStr)
    .input('Rooms', sql.NVarChar, roomsStr)
    .input('Specifications', sql.NVarChar, specificationsStr)
    .input('Image', sql.NVarChar, coverImage)
    .input('VirtualTourUrl', sql.NVarChar, data.virtualTourUrl || null)
    .input('Has360', sql.Bit, data.has360 ? 1 : 0)
    .input('Tags', sql.NVarChar, tagsStr)
    .input('Status', sql.NVarChar, data.status || 'Active')
    .input('ApprovalStatus', sql.NVarChar, data.approvalStatus || 'Approved')
    .query(`
      INSERT INTO Designs (
        ArchitectId, Title, Style, Category, EstimatedCost, Area, Floors, Bedrooms, Bathrooms,
        Frontage, Depth, Direction, Height, Structure, RoofType, Specs, Description,
        FloorPlans, Rooms, Specifications, Image, VirtualTourUrl, Has360, Tags, Status, ApprovalStatus,
        CreatedAt, UpdatedAt
      )
      OUTPUT INSERTED.DesignId
      VALUES (
        @ArchitectId, @Title, @Style, @Category, @EstimatedCost, @Area, @Floors, @Bedrooms, @Bathrooms,
        @Frontage, @Depth, @Direction, @Height, @Structure, @RoofType, @Specs, @Description,
        @FloorPlans, @Rooms, @Specifications, @Image, @VirtualTourUrl, @Has360, @Tags, @Status, @ApprovalStatus,
        GETDATE(), GETDATE()
      )
    `);

  const designId = result.recordset[0].DesignId;

  // Insert gallery images into DesignImages if provided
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
          .input('DesignId', sql.Int, designId)
          .input('ImageUrl', sql.NVarChar, imgUrl)
          .input('IsPrimary', sql.Bit, isPrimary ? 1 : 0)
          .input('Category', sql.NVarChar, category)
          .input('OrderIndex', sql.Int, orderIndex)
          .input('Caption', sql.NVarChar, caption)
          .query(`
            INSERT INTO DesignImages (DesignId, ImageUrl, IsPrimary, Category, OrderIndex, Caption)
            VALUES (@DesignId, @ImageUrl, @IsPrimary, @Category, @OrderIndex, @Caption)
          `);
      }
    }
  }

  return getDesignById(designId);
};

const updateDesign = async (id, data) => {
  const pool = await getPool();

  const coverImage = data.image || data.coverImage || (
    data.images && data.images.length > 0 
      ? (typeof data.images[0] === 'string' ? data.images[0] : data.images[0].url) 
      : null
  );

  let specsSummary = data.specs;
  if (!specsSummary) {
    const parts = [];
    if (data.floors) parts.push(`${data.floors} tầng`);
    if (data.bedrooms) parts.push(`${data.bedrooms} phòng ngủ`);
    if (data.area) parts.push(`${data.area}m²`);
    specsSummary = parts.join(' • ');
  }

  const floorPlansStr = typeof data.floorPlans === 'object' ? JSON.stringify(data.floorPlans) : (data.floorPlans || null);
  const roomsStr = typeof data.rooms === 'object' ? JSON.stringify(data.rooms) : (data.rooms || null);
  const specificationsStr = typeof data.specifications === 'object' ? JSON.stringify(data.specifications) : (data.specifications || null);
  const tagsStr = typeof data.tags === 'object' ? JSON.stringify(data.tags) : (data.tags || null);

  const req = pool.request()
    .input('Id', sql.Int, id)
    .input('Title', sql.NVarChar, data.title)
    .input('Style', sql.NVarChar, data.style || 'Hiện đại')
    .input('Category', sql.NVarChar, data.category || 'nha-pho')
    .input('EstimatedCost', sql.Decimal(18, 2), data.estimatedCost || data.price || 0)
    .input('Area', sql.Decimal(10, 2), data.area ? Number(data.area) : null)
    .input('Floors', sql.Int, data.floors ? Number(data.floors) : 1)
    .input('Bedrooms', sql.Int, data.bedrooms ? Number(data.bedrooms) : 1)
    .input('Bathrooms', sql.Int, data.bathrooms ? Number(data.bathrooms) : 1)
    .input('Frontage', sql.Decimal(10, 2), data.frontage ? Number(data.frontage) : null)
    .input('Depth', sql.Decimal(10, 2), data.depth ? Number(data.depth) : null)
    .input('Direction', sql.NVarChar, data.direction || null)
    .input('Height', sql.Decimal(10, 2), data.height ? Number(data.height) : null)
    .input('Structure', sql.NVarChar, data.structure || null)
    .input('RoofType', sql.NVarChar, data.roofType || null)
    .input('Specs', sql.NVarChar, specsSummary)
    .input('Description', sql.NVarChar, data.description || '')
    .input('FloorPlans', sql.NVarChar, floorPlansStr)
    .input('Rooms', sql.NVarChar, roomsStr)
    .input('Specifications', sql.NVarChar, specificationsStr)
    .input('Image', sql.NVarChar, coverImage)
    .input('VirtualTourUrl', sql.NVarChar, data.virtualTourUrl || null)
    .input('Has360', sql.Bit, data.has360 ? 1 : 0)
    .input('Tags', sql.NVarChar, tagsStr)
    .input('Status', sql.NVarChar, data.status || 'Active')
    .input('ApprovalStatus', sql.NVarChar, data.approvalStatus || 'Approved');

  let updateQuery = `
    UPDATE Designs 
    SET Title = @Title, Style = @Style, Category = @Category, EstimatedCost = @EstimatedCost,
        Area = @Area, Floors = @Floors, Bedrooms = @Bedrooms, Bathrooms = @Bathrooms,
        Frontage = @Frontage, Depth = @Depth, Direction = @Direction, Height = @Height,
        Structure = @Structure, RoofType = @RoofType, Specs = @Specs, Description = @Description,
        FloorPlans = @FloorPlans, Rooms = @Rooms, Specifications = @Specifications,
        Image = @Image, VirtualTourUrl = @VirtualTourUrl, Has360 = @Has360, Tags = @Tags,
        Status = @Status, ApprovalStatus = @ApprovalStatus, UpdatedAt = GETDATE()
  `;

  if (data.architectId) {
    req.input('ArchitectId', sql.Int, data.architectId);
    updateQuery += `, ArchitectId = @ArchitectId`;
  }

  updateQuery += ` WHERE DesignId = @Id`;

  await req.query(updateQuery);

  // If images array provided, refresh gallery
  if (data.images && Array.isArray(data.images)) {
    await pool.request().input('Id', sql.Int, id).query('DELETE FROM DesignImages WHERE DesignId = @Id');

    for (let i = 0; i < data.images.length; i++) {
      const img = data.images[i];
      const imgUrl = typeof img === 'string' ? img : img.url;
      const isPrimary = (typeof img === 'object' && img.isPrimary) || (imgUrl === coverImage) || (i === 0 && !coverImage);
      const category = (typeof img === 'object' && img.category) ? img.category : 'Tổng quan';
      const orderIndex = (typeof img === 'object' && img.orderIndex !== undefined) ? img.orderIndex : i;
      const caption = (typeof img === 'object' && img.caption) ? img.caption : null;

      if (imgUrl) {
        await pool.request()
          .input('DesignId', sql.Int, id)
          .input('ImageUrl', sql.NVarChar, imgUrl)
          .input('IsPrimary', sql.Bit, isPrimary ? 1 : 0)
          .input('Category', sql.NVarChar, category)
          .input('OrderIndex', sql.Int, orderIndex)
          .input('Caption', sql.NVarChar, caption)
          .query(`
            INSERT INTO DesignImages (DesignId, ImageUrl, IsPrimary, Category, OrderIndex, Caption)
            VALUES (@DesignId, @ImageUrl, @IsPrimary, @Category, @OrderIndex, @Caption)
          `);
      }
    }
  }

  return getDesignById(id);
};

const changeDesignStatusAdmin = async (id, status) => {
  const pool = await getPool();
  await pool.request()
    .input('Id', sql.Int, id)
    .input('Status', sql.NVarChar, status)
    .query(`
      UPDATE Designs 
      SET ApprovalStatus = @Status, 
          Status = CASE WHEN @Status = 'Approved' THEN 'Active' ELSE Status END,
          UpdatedAt = GETDATE()
      WHERE DesignId = @Id
    `);
};

const deleteDesignAdmin = async (id) => {
  const pool = await getPool();
  // Delete gallery images first
  await pool.request()
    .input('Id', sql.Int, id)
    .query('DELETE FROM DesignImages WHERE DesignId = @Id');

  await pool.request()
    .input('Id', sql.Int, id)
    .query('DELETE FROM Designs WHERE DesignId = @Id');
};

module.exports = {
  queryDesigns,
  getDesignById,
  getAllDesignsAdmin,
  changeDesignStatusAdmin,
  deleteDesignAdmin,
  createDesign,
  updateDesign
};
