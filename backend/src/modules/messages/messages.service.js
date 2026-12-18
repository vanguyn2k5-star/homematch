const { getPool, sql } = require('../../config/database');
const { getIo } = require('../../config/socket');

const getConversations = async (userId) => {
  const pool = getPool();
  // Get latest message per partner
  const query = `
    WITH RankedMessages AS (
      SELECT 
        CASE WHEN SenderId = @userId THEN ReceiverId ELSE SenderId END AS PartnerId,
        Content,
        CreatedAt,
        IsRead,
        ROW_NUMBER() OVER(PARTITION BY CASE WHEN SenderId = @userId THEN ReceiverId ELSE SenderId END ORDER BY CreatedAt DESC) as rn
      FROM Messages
      WHERE SenderId = @userId OR ReceiverId = @userId
    )
    SELECT rm.PartnerId, u.FullName, u.AvatarUrl, rm.Content, rm.CreatedAt, rm.IsRead
    FROM RankedMessages rm
    JOIN Users u ON rm.PartnerId = u.UserId
    WHERE rm.rn = 1
    ORDER BY rm.CreatedAt DESC
  `;
  const res = await pool.request()
    .input('userId', sql.Int, userId)
    .query(query);
  
  return res.recordset;
};

const getMessagesWithUser = async (userId, partnerId) => {
  const pool = getPool();
  
  // Mark as read
  await pool.request()
    .input('userId', sql.Int, userId)
    .input('partnerId', sql.Int, partnerId)
    .query('UPDATE Messages SET IsRead = 1 WHERE ReceiverId = @userId AND SenderId = @partnerId AND IsRead = 0');
  
  const query = `
    SELECT * FROM Messages 
    WHERE (SenderId = @userId AND ReceiverId = @partnerId) 
       OR (SenderId = @partnerId AND ReceiverId = @userId)
    ORDER BY CreatedAt ASC
  `;
  const res = await pool.request()
    .input('userId', sql.Int, userId)
    .input('partnerId', sql.Int, partnerId)
    .query(query);
  
  return res.recordset;
};

const sendMessage = async (senderId, receiverId, content) => {
  const pool = getPool();
  
  const res = await pool.request()
    .input('senderId', sql.Int, senderId)
    .input('receiverId', sql.Int, receiverId)
    .input('content', sql.NVarChar(sql.MAX), content)
    .query(`
      INSERT INTO Messages (SenderId, ReceiverId, Content, CreatedAt, IsRead)
      OUTPUT INSERTED.*
      VALUES (@senderId, @receiverId, @content, GETDATE(), 0)
    `);
  
  const newMessage = res.recordset[0];

  // Emit event via Socket.io
  try {
    const io = getIo();
    // Phát tin nhắn trực tiếp đến phòng của người nhận
    io.to(`user_${receiverId}`).emit('new_message', newMessage);
  } catch (err) {
    console.error('Socket.io error:', err);
  }

  return newMessage;
};

module.exports = {
  getConversations,
  getMessagesWithUser,
  sendMessage
};
