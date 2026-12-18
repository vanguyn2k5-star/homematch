const { getDb } = require('../../config/database');
const sql = require('mssql');

const getAllReviewsAdmin = async (search) => {
  const pool = await getDb();
  let query = `
    SELECT r.*, u.FullName as CustomerName
    FROM Reviews r
    LEFT JOIN Users u ON r.UserId = u.UserId
    WHERE 1=1
  `;
  
  if (search) query += ` AND (r.Comment LIKE N'%${search}%' OR u.FullName LIKE N'%${search}%')`;
  
  query += ` ORDER BY r.CreatedAt DESC`;
  
  const result = await pool.request().query(query);
  return result.recordset;
};

const deleteReviewAdmin = async (id) => {
  const pool = await getDb();
  await pool.request()
    .input('Id', sql.Int, id)
    .query("DELETE FROM Reviews WHERE ReviewId = @Id");
};

module.exports = {
  getAllReviewsAdmin,
  deleteReviewAdmin
};
