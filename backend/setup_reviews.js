const { connectDB } = require('./src/config/database'); 
async function run() { 
  const pool = await connectDB(); 
  
  try {
    await pool.request().query(`
      IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='Reviews' and xtype='U')
      CREATE TABLE Reviews (
          ReviewId INT IDENTITY(1,1) PRIMARY KEY,
          UserId INT NOT NULL FOREIGN KEY REFERENCES Users(UserId),
          TargetType NVARCHAR(50) NOT NULL, -- e.g., 'Architect', 'Property', 'Design'
          TargetId INT NOT NULL,
          Rating INT CHECK (Rating >= 1 AND Rating <= 5),
          Comment NVARCHAR(MAX),
          CreatedAt DATETIME DEFAULT GETDATE()
      );
    `);
    console.log('Created Reviews table!');
  } catch (err) {
    console.error('Error creating table:', err.message);
  }
  
  try {
    const users = await pool.request().query("SELECT TOP 2 UserId, FullName FROM Users"); 
    if(users.recordset.length >= 2) { 
      const u1 = users.recordset[0].UserId; 
      const u2 = users.recordset[1].UserId;
      
      // Seed Reviews
      await pool.request().query(`
        INSERT INTO Reviews (UserId, TargetType, TargetId, Rating, Comment, CreatedAt)
        VALUES 
        (${u1}, 'Architect', 1, 5, N'Rất nhiệt tình và chuyên nghiệp, thiết kế đúng ý tôi.', GETDATE() - 2),
        (${u2}, 'Property', 2, 4, N'Vị trí đẹp nhưng giá hơi cao.', GETDATE() - 5)
      `);
      console.log('Inserted Reviews!');
    }
  } catch (err) {
    console.error('Error seeding:', err.message);
  }
  
  process.exit(0); 
} 
run();
