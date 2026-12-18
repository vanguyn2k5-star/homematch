const { getPool, sql } = require('../../config/database');

const getMyHomes = async (userId) => {
  const pool = getPool();
  const res = await pool.request()
    .input('userId', sql.Int, userId)
    .query('SELECT * FROM Homes WHERE UserId = @userId ORDER BY CreatedAt DESC');
  return res.recordset;
};

const getHomeById = async (userId, homeId) => {
  const pool = getPool();
  const req = pool.request();
  req.input('userId', sql.Int, userId);
  req.input('homeId', sql.Int, homeId);

  const res = await req.query('SELECT * FROM Homes WHERE HomeId = @homeId AND UserId = @userId');
  if (res.recordset.length === 0) throw new Error('Không tìm thấy nhà');
  
  return res.recordset[0];
};

const createHome = async (userId, homeData) => {
  const pool = getPool();
  const req = pool.request();
  
  req.input('userId', sql.Int, userId);
  req.input('name', sql.NVarChar(255), homeData.name);
  req.input('address', sql.NVarChar(500), homeData.address || '');
  req.input('propertyType', sql.NVarChar(50), homeData.propertyType || 'House');
  req.input('purchasePrice', sql.Decimal(18,2), homeData.purchasePrice || 0);

  const res = await req.query(`
    INSERT INTO Homes (UserId, Name, Address, PropertyType, PurchasePrice, PurchaseDate, CreatedAt)
    OUTPUT INSERTED.*
    VALUES (@userId, @name, @address, @propertyType, @purchasePrice, GETDATE(), GETDATE())
  `);

  return res.recordset[0];
};

module.exports = {
  getMyHomes,
  getHomeById,
  createHome
};
