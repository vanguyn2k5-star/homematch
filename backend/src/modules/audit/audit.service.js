const { getDb } = require('../../config/database');

const getAuditLogs = async () => {
  const pool = await getDb();
  
  const res = await pool.request().query(`
    SELECT 
      LogId,
      AdminName,
      Action,
      Target,
      Details,
      IpAddress,
      CreatedAt
    FROM AuditLogs
    ORDER BY CreatedAt DESC
  `);
  
  return res.recordset;
};

module.exports = {
  getAuditLogs
};
