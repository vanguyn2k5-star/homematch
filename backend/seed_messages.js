const { connectDB } = require('./src/config/database'); 
async function run() { 
  const pool = await connectDB(); 
  const users = await pool.request().query("SELECT TOP 2 UserId FROM Users"); 
  
  if(users.recordset.length >= 2) { 
    const adminId = users.recordset[0].UserId; // Treating User 1 as Admin
    const userId = users.recordset[1].UserId; 
    
    // Seed Messages
    await pool.request().query(`
      INSERT INTO Messages (SenderId, ReceiverId, Content, IsRead, CreatedAt)
      VALUES 
      (${userId}, ${adminId}, N'Chào bạn, mình cần tư vấn về thiết kế căn hộ 2PN', 1, GETDATE() - 2),
      (${adminId}, ${userId}, N'Chào bạn, cảm ơn bạn đã liên hệ. Bạn có thể cho mình xin kích thước căn hộ được không?', 1, GETDATE() - 1),
      (${userId}, ${adminId}, N'Căn hộ của mình 75m2, mình muốn thiết kế theo phong cách hiện đại nhé!', 0, GETDATE())
    `);
    console.log('Inserted Messages!');
  } else { 
    console.log('Missing users'); 
  } 
  process.exit(0); 
} 
run();
