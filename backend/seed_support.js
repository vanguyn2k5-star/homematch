const { connectDB } = require('./src/config/database'); 
async function run() { 
  const pool = await connectDB(); 
  const users = await pool.request().query("SELECT TOP 2 UserId FROM Users"); 
  
  if(users.recordset.length >= 1) { 
    const uId = users.recordset[0].UserId; 
    
    // Seed SupportTickets
    await pool.request().query(`
      INSERT INTO SupportTickets (UserId, Subject, Description, Status, CreatedAt, UpdatedAt)
      VALUES 
      (${uId}, N'Không thể tải lên bản vẽ 3D', N'Hệ thống báo lỗi file quá lớn khi tôi tải lên file 15MB', 'Open', GETDATE() - 2, GETDATE() - 2),
      (${uId}, N'Hỏi về quy trình hoàn tiền', N'Nếu tôi hủy gói thiết kế thì quy trình hoàn tiền như thế nào?', 'InProgress', GETDATE() - 1, GETDATE() - 1)
    `);
    console.log('Inserted SupportTickets!');
  } else { 
    console.log('Missing users'); 
  } 
  process.exit(0); 
} 
run();
