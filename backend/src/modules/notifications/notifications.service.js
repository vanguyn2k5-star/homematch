const { getPool, sql } = require('../../config/database');
const { getIo } = require('../../config/socket');

const getMyNotifications = async (userId) => {
  const pool = getPool();
  const res = await pool.request()
    .input('userId', sql.Int, userId)
    .query('SELECT * FROM Notifications WHERE UserId = @userId ORDER BY CreatedAt DESC');
  
  return res.recordset;
};

const markAsRead = async (userId, notificationId) => {
  const pool = getPool();
  await pool.request()
    .input('userId', sql.Int, userId)
    .input('notificationId', sql.Int, notificationId)
    .query('UPDATE Notifications SET IsRead = 1 WHERE NotificationId = @notificationId AND UserId = @userId');
  
  return { success: true };
};

const markAllAsRead = async (userId) => {
  const pool = getPool();
  await pool.request()
    .input('userId', sql.Int, userId)
    .query('UPDATE Notifications SET IsRead = 1 WHERE UserId = @userId AND IsRead = 0');
  
  return { success: true };
};

const createNotification = async (userId, title, message, type = 'System') => {
  const pool = getPool();
  
  const res = await pool.request()
    .input('userId', sql.Int, userId)
    .input('title', sql.NVarChar(255), title)
    .input('message', sql.NVarChar(sql.MAX), message)
    .input('type', sql.NVarChar(50), type)
    .query(`
      INSERT INTO Notifications (UserId, Title, Message, Type, IsRead, CreatedAt)
      OUTPUT INSERTED.*
      VALUES (@userId, @title, @message, @type, 0, GETDATE())
    `);
  
  const newNotification = res.recordset[0];

  // Phát Socket.io
  try {
    const io = getIo();
    io.to(`user_${userId}`).emit('new_notification', newNotification);
  } catch (err) {
    console.error('Socket.io error:', err);
  }

  return newNotification;
};

const sendAdminNotification = async (title, message, targetType) => {
  const pool = getPool();
  
  // Find target users
  let usersQuery = 'SELECT UserId FROM Users';
  if (targetType === 'Customers') {
    usersQuery += " WHERE Role = 'Customer'";
  } else if (targetType === 'Architects') {
    usersQuery += " WHERE Role = 'Architect'";
  }
  
  const usersRes = await pool.request().query(usersQuery);
  const users = usersRes.recordset;
  
  if (users.length === 0) return 0;
  
  // Bulk insert (for simplicity in demo, we can just insert in loop or construct query)
  let valuesString = users.map((u, i) => `(@userId${i}, @title, @message, 'System', 0, GETDATE())`).join(', ');
  
  const request = pool.request()
    .input('title', sql.NVarChar(255), title)
    .input('message', sql.NVarChar(sql.MAX), message);
    
  users.forEach((u, i) => {
    request.input(`userId${i}`, sql.Int, u.UserId);
  });
  
  await request.query(`
    INSERT INTO Notifications (UserId, Title, Message, Type, IsRead, CreatedAt)
    VALUES ${valuesString}
  `);

  // Emit to all users
  try {
    const io = getIo();
    users.forEach(u => {
      io.to(`user_${u.UserId}`).emit('new_notification', {
        Title: title,
        Message: message,
        Type: 'System',
        IsRead: false,
        CreatedAt: new Date()
      });
    });
  } catch (err) {
    console.error('Socket.io emit error:', err);
  }

  return users.length;
};

module.exports = {
  getMyNotifications,
  markAsRead,
  markAllAsRead,
  createNotification,
  sendAdminNotification
};
