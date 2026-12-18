const { getPool, sql } = require('../../config/database');

const queryProperties = async (filter, options = {}) => {
  const pool = await getPool();
  
  let baseQuery = "FROM Properties p WHERE 1=1";
  const request = pool.request();

  // Public status check unless specified
  if (filter.status) {
    baseQuery += " AND p.Status = @Status";
    request.input('Status', sql.NVarChar, filter.status);
  } else {
    baseQuery += " AND (p.Status = 'Active' OR p.Status = 'Available' OR p.Status = N'Đang bán' OR p.Status IS NULL)";
  }

  if (filter.search) {
    baseQuery += " AND (p.Title LIKE @Search OR p.City LIKE @Search OR p.Address LIKE @Search OR p.District LIKE @Search)";
    request.input('Search', sql.NVarChar, `%${filter.search}%`);
  }
  if (filter.type && filter.type !== 'All' && filter.type !== 'Tất cả') {
    baseQuery += " AND (p.PropertyType LIKE @Type OR p.Title LIKE @Type)";
    request.input('Type', sql.NVarChar, `%${filter.type}%`);
  }
  if (filter.city) {
    baseQuery += " AND p.City LIKE @City";
    request.input('City', sql.NVarChar, `%${filter.city}%`);
  }
  if (filter.bedrooms && filter.bedrooms > 0) {
    baseQuery += " AND p.Bedrooms >= @Bedrooms";
    request.input('Bedrooms', sql.Int, filter.bedrooms);
  }
  if (filter.bathrooms && filter.bathrooms > 0) {
    baseQuery += " AND p.Bathrooms >= @Bathrooms";
    request.input('Bathrooms', sql.Int, filter.bathrooms);
  }
  if (filter.minPrice) {
    baseQuery += " AND p.Price >= @MinPrice";
    request.input('MinPrice', sql.Decimal(18, 2), filter.minPrice);
  }
  if (filter.maxPrice) {
    baseQuery += " AND p.Price <= @MaxPrice";
    request.input('MaxPrice', sql.Decimal(18, 2), filter.maxPrice);
  }
  if (filter.minArea) {
    baseQuery += " AND p.Area >= @MinArea";
    request.input('MinArea', sql.Decimal(10, 2), filter.minArea);
  }
  if (filter.maxArea) {
    baseQuery += " AND p.Area <= @MaxArea";
    request.input('MaxArea', sql.Decimal(10, 2), filter.maxArea);
  }

  // Count total
  const countResult = await request.query(`SELECT COUNT(*) as Total ${baseQuery}`);
  const total = countResult.recordset[0].Total;

  // Sorting
  let orderBy = "p.CreatedAt DESC";
  if (options.sort === 'price-asc') orderBy = "p.Price ASC";
  else if (options.sort === 'price-desc') orderBy = "p.Price DESC";
  else if (options.sort === 'area-asc') orderBy = "p.Area ASC";
  else if (options.sort === 'area-desc') orderBy = "p.Area DESC";

  // Fetch paginated data
  const page = options.page || 1;
  const limit = options.limit || 20;
  const startIndex = (page - 1) * limit;
  request.input('Offset', sql.Int, startIndex);
  request.input('Limit', sql.Int, limit);
  
  const dataResult = await request.query(`
    SELECT p.PropertyId, p.SellerId, p.Title, p.Description, p.Price, p.Area, p.Bedrooms, p.Bathrooms,
      p.Address, p.City, p.District, p.Ward, p.Status, p.PropertyType, p.CreatedAt, p.UpdatedAt,
      p.Floors, p.Direction, p.BalconyDirection, p.LegalStatus, p.Furnishing, p.Amenities, p.VirtualTourUrl, p.Has360, p.ListingType,
      COALESCE(p.Image, (SELECT TOP 1 ImageUrl FROM PropertyImages pi WHERE pi.PropertyId = p.PropertyId ORDER BY pi.IsPrimary DESC, pi.OrderIndex ASC)) as Image,
      (SELECT COUNT(*) FROM PropertyImages pi WHERE pi.PropertyId = p.PropertyId) as ImageCount
    ${baseQuery}
    ORDER BY ${orderBy}
    OFFSET @Offset ROWS FETCH NEXT @Limit ROWS ONLY
  `);

  return {
    data: dataResult.recordset,
    total,
  };
};

const getPropertyById = async (id) => {
  const pool = await getPool();
  const result = await pool.request()
    .input('Id', sql.Int, id)
    .query('SELECT * FROM Properties WHERE PropertyId = @Id');
  if (!result.recordset[0]) return null;
  const prop = result.recordset[0];
  const imgResult = await pool.request()
    .input('Id', sql.Int, id)
    .query('SELECT ImageId, ImageUrl, IsPrimary, Category, OrderIndex, Caption FROM PropertyImages WHERE PropertyId = @Id ORDER BY OrderIndex ASC, ImageId ASC');
  prop.images = imgResult.recordset.map(r => r.ImageUrl);
  prop.imageGallery = imgResult.recordset;
  if (!prop.Image && prop.images.length > 0) {
    prop.Image = prop.images[0];
  }
  return prop;
};

const getAllPropertiesAdmin = async (search, type, approvalStatus) => {
  const pool = await getPool();
  let query = `
    SELECT p.*, u.FullName as AuthorName,
      (SELECT COUNT(*) FROM PropertyImages pi WHERE pi.PropertyId = p.PropertyId) as ImageCount
    FROM Properties p
    LEFT JOIN Users u ON p.SellerId = u.UserId
    WHERE 1=1
  `;
  
  if (search) query += ` AND (p.Title LIKE N'%${search}%' OR p.Address LIKE N'%${search}%' OR p.City LIKE N'%${search}%')`;
  if (type && type !== 'All') query += ` AND p.PropertyType = N'${type}'`;
  if (approvalStatus && approvalStatus !== 'All') query += ` AND p.Status = N'${approvalStatus}'`;
  
  query += ` ORDER BY p.CreatedAt DESC`;
  
  const result = await pool.request().query(query);
  return result.recordset;
};

const changePropertyStatusAdmin = async (id, status) => {
  const pool = await getPool();
  await pool.request()
    .input('Id', sql.Int, id)
    .input('Status', sql.NVarChar, status)
    .query('UPDATE Properties SET Status = @Status, UpdatedAt = GETDATE() WHERE PropertyId = @Id');
};

const deletePropertyAdmin = async (id) => {
  const pool = await getPool();
  // Delete associated images first to maintain FK integrity
  await pool.request().input('Id', sql.Int, id).query('DELETE FROM PropertyImages WHERE PropertyId = @Id');
  await pool.request().input('Id', sql.Int, id).query('DELETE FROM Properties WHERE PropertyId = @Id');
};

const createProperty = async (data) => {
  const pool = await getPool();
  const coverImage = data.image || (data.images && data.images.length > 0 ? (typeof data.images[0] === 'string' ? data.images[0] : data.images[0].url) : null);
  
  const result = await pool.request()
    .input('SellerId', sql.Int, data.sellerId)
    .input('Title', sql.NVarChar, data.title)
    .input('Description', sql.NVarChar, data.description || '')
    .input('Price', sql.Decimal(18, 2), data.price)
    .input('Area', sql.Decimal(10, 2), data.area)
    .input('Bedrooms', sql.Int, data.bedrooms || 0)
    .input('Bathrooms', sql.Int, data.bathrooms || 0)
    .input('Floors', sql.Int, data.floors || null)
    .input('Direction', sql.NVarChar, data.direction || null)
    .input('BalconyDirection', sql.NVarChar, data.balconyDirection || null)
    .input('LegalStatus', sql.NVarChar, data.legalStatus || 'Sổ hồng riêng')
    .input('Furnishing', sql.NVarChar, data.furnishing || 'Cơ bản')
    .input('Amenities', sql.NVarChar, typeof data.amenities === 'object' ? JSON.stringify(data.amenities) : (data.amenities || null))
    .input('VirtualTourUrl', sql.NVarChar, data.virtualTourUrl || null)
    .input('Has360', sql.Bit, data.has360 ? 1 : 0)
    .input('ListingType', sql.NVarChar, data.listingType || 'Bán')
    .input('Address', sql.NVarChar, data.address || data.location || '')
    .input('City', sql.NVarChar, data.city || 'TP. Hồ Chí Minh')
    .input('District', sql.NVarChar, data.district || null)
    .input('Ward', sql.NVarChar, data.ward || null)
    .input('Status', sql.NVarChar, data.status || 'Active')
    .input('PropertyType', sql.NVarChar, data.type || data.propertyType || 'Căn hộ')
    .input('Image', sql.NVarChar, coverImage)
    .query(`
      INSERT INTO Properties (
        SellerId, Title, Description, Price, Area, Bedrooms, Bathrooms, Floors,
        Direction, BalconyDirection, LegalStatus, Furnishing, Amenities, VirtualTourUrl,
        Has360, ListingType, Address, City, District, Ward, Status, PropertyType, Image, CreatedAt, UpdatedAt
      )
      OUTPUT INSERTED.PropertyId
      VALUES (
        @SellerId, @Title, @Description, @Price, @Area, @Bedrooms, @Bathrooms, @Floors,
        @Direction, @BalconyDirection, @LegalStatus, @Furnishing, @Amenities, @VirtualTourUrl,
        @Has360, @ListingType, @Address, @City, @District, @Ward, @Status, @PropertyType, @Image, GETDATE(), GETDATE()
      )
    `);
  
  const propertyId = result.recordset[0].PropertyId;

  // Insert gallery images if provided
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
          .input('PropertyId', sql.Int, propertyId)
          .input('ImageUrl', sql.NVarChar, imgUrl)
          .input('IsPrimary', sql.Bit, isPrimary ? 1 : 0)
          .input('Category', sql.NVarChar, category)
          .input('OrderIndex', sql.Int, orderIndex)
          .input('Caption', sql.NVarChar, caption)
          .query(`
            INSERT INTO PropertyImages (PropertyId, ImageUrl, IsPrimary, Category, OrderIndex, Caption)
            VALUES (@PropertyId, @ImageUrl, @IsPrimary, @Category, @OrderIndex, @Caption)
          `);
      }
    }
  }

  return { propertyId, ...result.recordset[0] };
};

const updateProperty = async (id, data) => {
  const pool = await getPool();
  const coverImage = data.image || (data.images && data.images.length > 0 ? (typeof data.images[0] === 'string' ? data.images[0] : data.images[0].url) : null);

  await pool.request()
    .input('Id', sql.Int, id)
    .input('Title', sql.NVarChar, data.title)
    .input('Description', sql.NVarChar, data.description || '')
    .input('Price', sql.Decimal(18, 2), data.price)
    .input('Area', sql.Decimal(10, 2), data.area)
    .input('Bedrooms', sql.Int, data.bedrooms || 0)
    .input('Bathrooms', sql.Int, data.bathrooms || 0)
    .input('Floors', sql.Int, data.floors || null)
    .input('Direction', sql.NVarChar, data.direction || null)
    .input('BalconyDirection', sql.NVarChar, data.balconyDirection || null)
    .input('LegalStatus', sql.NVarChar, data.legalStatus || 'Sổ hồng riêng')
    .input('Furnishing', sql.NVarChar, data.furnishing || 'Cơ bản')
    .input('Amenities', sql.NVarChar, typeof data.amenities === 'object' ? JSON.stringify(data.amenities) : (data.amenities || null))
    .input('VirtualTourUrl', sql.NVarChar, data.virtualTourUrl || null)
    .input('Has360', sql.Bit, data.has360 ? 1 : 0)
    .input('ListingType', sql.NVarChar, data.listingType || 'Bán')
    .input('Address', sql.NVarChar, data.address || data.location || '')
    .input('City', sql.NVarChar, data.city || 'TP. Hồ Chí Minh')
    .input('District', sql.NVarChar, data.district || null)
    .input('Ward', sql.NVarChar, data.ward || null)
    .input('Status', sql.NVarChar, data.status || 'Active')
    .input('PropertyType', sql.NVarChar, data.type || data.propertyType || 'Căn hộ')
    .input('Image', sql.NVarChar, coverImage)
    .query(`
      UPDATE Properties 
      SET Title = @Title, Description = @Description, Price = @Price, Area = @Area, 
          Bedrooms = @Bedrooms, Bathrooms = @Bathrooms, Floors = @Floors,
          Direction = @Direction, BalconyDirection = @BalconyDirection,
          LegalStatus = @LegalStatus, Furnishing = @Furnishing, Amenities = @Amenities,
          VirtualTourUrl = @VirtualTourUrl, Has360 = @Has360, ListingType = @ListingType,
          Address = @Address, City = @City, District = @District, Ward = @Ward,
          Status = @Status, PropertyType = @PropertyType, Image = @Image, UpdatedAt = GETDATE()
      WHERE PropertyId = @Id
    `);

  // If new images array provided, refresh gallery images
  if (data.images && Array.isArray(data.images)) {
    await pool.request().input('Id', sql.Int, id).query('DELETE FROM PropertyImages WHERE PropertyId = @Id');

    for (let i = 0; i < data.images.length; i++) {
      const img = data.images[i];
      const imgUrl = typeof img === 'string' ? img : img.url;
      const isPrimary = (typeof img === 'object' && img.isPrimary) || (imgUrl === coverImage) || (i === 0 && !coverImage);
      const category = (typeof img === 'object' && img.category) ? img.category : 'Tổng quan';
      const orderIndex = (typeof img === 'object' && img.orderIndex !== undefined) ? img.orderIndex : i;
      const caption = (typeof img === 'object' && img.caption) ? img.caption : null;

      if (imgUrl) {
        await pool.request()
          .input('PropertyId', sql.Int, id)
          .input('ImageUrl', sql.NVarChar, imgUrl)
          .input('IsPrimary', sql.Bit, isPrimary ? 1 : 0)
          .input('Category', sql.NVarChar, category)
          .input('OrderIndex', sql.Int, orderIndex)
          .input('Caption', sql.NVarChar, caption)
          .query(`
            INSERT INTO PropertyImages (PropertyId, ImageUrl, IsPrimary, Category, OrderIndex, Caption)
            VALUES (@PropertyId, @ImageUrl, @IsPrimary, @Category, @OrderIndex, @Caption)
          `);
      }
    }
  }
};

module.exports = {
  queryProperties,
  getPropertyById,
  getAllPropertiesAdmin,
  changePropertyStatusAdmin,
  deletePropertyAdmin,
  createProperty,
  updateProperty
};
