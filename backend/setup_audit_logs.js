const { connectDB } = require('./src/config/database');

async function createAuditLogsTable() {
  try {
    const pool = await connectDB();
    
    await pool.request().query(`
      IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='AuditLogs' and xtype='U')
      CREATE TABLE AuditLogs (
        LogId INT IDENTITY(1,1) PRIMARY KEY,
        AdminId INT,
        AdminName NVARCHAR(255),
        Action NVARCHAR(255),
        Target NVARCHAR(255),
        Details NVARCHAR(MAX),
        IpAddress NVARCHAR(50),
        CreatedAt DATETIME DEFAULT GETDATE()
      )
    `);
    
    // Seed some initial data
    await pool.request().query(`
      INSERT INTO AuditLogs (AdminId, AdminName, Action, Target, Details, IpAddress)
      VALUES 
      (1, 'Nguyễn Văn Admin', 'LOGIN', 'System', 'Admin logged into the system', '192.168.1.100'),
      (1, 'Nguyễn Văn Admin', 'UPDATE_STATUS', 'Order #1002', 'Changed status from Pending to Completed', '192.168.1.100'),
      (1, 'Nguyễn Văn Admin', 'DELETE_USER', 'User #45 (Spam)', 'Removed spam account', '192.168.1.100'),
      (1, 'Nguyễn Văn Admin', 'SEND_NOTIFICATION', 'All Users', 'Sent system update notification', '192.168.1.100')
    `);
    
    console.log('AuditLogs table created and seeded successfully.');
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

createAuditLogsTable();
