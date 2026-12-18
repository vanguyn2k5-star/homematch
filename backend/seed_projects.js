const { connectDB } = require('./src/config/database'); 
async function run() { 
  const pool = await connectDB(); 
  const users = await pool.request().query('SELECT TOP 1 UserId FROM Users'); 
  if(users.recordset.length > 0) { 
    const u1 = users.recordset[0].UserId; 
    
    // Seed Projects
    await pool.request().query(`
      INSERT INTO Projects (UserId, Title, Description, Status, Budget, StartDate, EndDate)
      VALUES 
      (${u1}, N'Thiết kế biệt thự Vinhomes', N'Dự án trọn gói thiết kế và thi công 3 tầng', 'InProgress', 1500000000, GETDATE(), GETDATE() + 90),
      (${u1}, N'Sửa chữa chung cư Quận 7', N'Cải tạo nội thất 2 phòng ngủ', 'Planning', 200000000, GETDATE() + 7, GETDATE() + 30)
    `);
    console.log('Inserted Projects!');
  } else { 
    console.log('No users found'); 
  } 
  process.exit(0); 
} 
run();
