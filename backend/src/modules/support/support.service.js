const { getDb } = require('../../config/database');
const sql = require('mssql');

const getAllTicketsAdmin = async (search, status) => {
  const pool = await getDb();
  let query = `
    SELECT t.*, u.FullName as CustomerName, u.Email 
    FROM SupportTickets t
    LEFT JOIN Users u ON t.UserId = u.UserId
    WHERE 1=1
  `;
  
  if (search) query += ` AND (t.Subject LIKE N'%${search}%' OR u.FullName LIKE N'%${search}%' OR t.TicketId LIKE '%${search}%')`;
  if (status && status !== 'All') query += ` AND t.Status = '${status}'`;
  
  query += ` ORDER BY CASE WHEN t.Status = 'New' THEN 1 WHEN t.Status = 'Open' THEN 2 ELSE 3 END, t.CreatedAt DESC`;
  
  const result = await pool.request().query(query);
  return result.recordset;
};

const changeTicketStatusAdmin = async (id, status) => {
  const pool = await getDb();
  await pool.request()
    .input('Id', sql.Int, id)
    .input('Status', sql.NVarChar, status)
    .query("UPDATE SupportTickets SET Status = @Status, UpdatedAt = GETDATE() WHERE TicketId = @Id");
};

const replyToTicket = async (id, replyContent) => {
  // Simplification: In a real system we'd append to a thread. 
  // Here we just append to Description for demo purposes, or mark as Closed.
  const pool = await getDb();
  await pool.request()
    .input('Id', sql.Int, id)
    .input('Reply', sql.NVarChar, '\n\n--- Admin Reply: ---\n' + replyContent)
    .query("UPDATE SupportTickets SET Description = Description + @Reply, Status = 'Closed', UpdatedAt = GETDATE() WHERE TicketId = @Id");
};

module.exports = {
  getAllTicketsAdmin,
  changeTicketStatusAdmin,
  replyToTicket
};
