const { getPool, sql, getDb } = require('../../config/database');

const createConsultation = async (data) => {
  const pool = await getDb();
  const request = pool.request();
  
  request.input('UserId', sql.Int, data.userId);
  request.input('PropertyId', sql.Int, data.propertyId || null);
  request.input('DesignId', sql.Int, data.designId || null);
  request.input('Notes', sql.NVarChar, data.notes || '');

  const result = await request.query(`
    INSERT INTO ConsultationRequests (UserId, PropertyId, DesignId, Notes)
    OUTPUT INSERTED.*
    VALUES (@UserId, @PropertyId, @DesignId, @Notes)
  `);

  return result.recordset[0];
};

const getConsultationsByUser = async (userId) => {
  const pool = await getDb();
  const result = await pool.request()
    .input('UserId', sql.Int, userId)
    .query('SELECT * FROM ConsultationRequests WHERE UserId = @UserId ORDER BY CreatedAt DESC');
  return result.recordset;
};

const getAllConsultationsAdmin = async (search, status) => {
  const pool = await getDb();
  let query = `
    SELECT c.*, u.FullName as CustomerName, u.Email, u.Phone 
    FROM ConsultationRequests c
    LEFT JOIN Users u ON c.UserId = u.UserId
    WHERE 1=1
  `;
  
  if (search) query += ` AND u.FullName LIKE N'%${search}%'`;
  if (status && status !== 'All') query += ` AND c.Status = '${status}'`;
  
  query += ` ORDER BY c.CreatedAt DESC`;
  
  const result = await pool.request().query(query);
  return result.recordset;
};

const changeConsultationStatusAdmin = async (id, status) => {
  const pool = await getDb();
  await pool.request()
    .input('Id', sql.Int, id)
    .input('Status', sql.NVarChar, status)
    .query('UPDATE ConsultationRequests SET Status = @Status WHERE RequestId = @Id');
};

const deleteConsultationAdmin = async (id) => {
  const pool = await getDb();
  await pool.request()
    .input('Id', sql.Int, id)
    .query('DELETE FROM ConsultationRequests WHERE RequestId = @Id');
};

module.exports = {
  createConsultation,
  getConsultationsByUser,
  getAllConsultationsAdmin,
  changeConsultationStatusAdmin,
  deleteConsultationAdmin
};
