const { getPool, sql } = require('../../config/database');

const searchAreas = async (query) => {
  const pool = getPool();
  const result = await pool.request()
    .input('Query', sql.NVarChar(255), `%${query.trim()}%`)
    .query(`
      SELECT TOP 20 AreaId, Slug, Name, City, Latitude, Longitude
      FROM Areas
      WHERE @Query = '%%' OR Name LIKE @Query OR City LIKE @Query OR Slug LIKE @Query
      ORDER BY Name ASC
    `);
  return result.recordset;
};

const getAreaDetails = async (slug, query = {}) => {
  const pool = getPool();
  const areaResult = await pool.request()
    .input('Slug', sql.NVarChar(255), slug)
    .query('SELECT TOP 1 * FROM Areas WHERE Slug = @Slug');
  if (areaResult.recordset.length === 0) return null;

  const area = areaResult.recordset[0];
  const propertyRequest = pool.request().input('AreaId', sql.Int, area.AreaId);
  const propertyConditions = ['p.AreaId = @AreaId'];
  if (query.type === 'House') propertyConditions.push("p.PropertyType = 'House'");
  if (query.type === 'Land') propertyConditions.push("p.PropertyType = 'Land'");
  if (query.minPrice) { propertyConditions.push('p.Price >= @MinPrice'); propertyRequest.input('MinPrice', sql.Decimal(18, 2), Number(query.minPrice)); }
  if (query.maxPrice) { propertyConditions.push('p.Price <= @MaxPrice'); propertyRequest.input('MaxPrice', sql.Decimal(18, 2), Number(query.maxPrice)); }

  const [properties, lands] = await Promise.all([
    propertyRequest.query(`SELECT TOP 50 p.* FROM Properties p WHERE ${propertyConditions.join(' AND ')} ORDER BY p.CreatedAt DESC`),
    pool.request().input('AreaId', sql.Int, area.AreaId).query('SELECT TOP 50 l.* FROM Lands l WHERE l.AreaId = @AreaId ORDER BY l.LandId DESC')
  ]);

  return {
    area,
    properties: properties.recordset,
    lands: lands.recordset,
    statistics: {
      propertyCount: properties.recordset.length,
      landCount: lands.recordset.length,
      askingPriceMin: properties.recordset.length ? Math.min(...properties.recordset.map(item => Number(item.Price))) : null,
      askingPriceMax: properties.recordset.length ? Math.max(...properties.recordset.map(item => Number(item.Price))) : null,
      source: 'asking_prices'
    }
  };
};

module.exports = { searchAreas, getAreaDetails };