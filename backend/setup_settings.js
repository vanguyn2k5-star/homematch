const { connectDB } = require('./src/config/database');

async function createSettingsTable() {
  try {
    const pool = await connectDB();
    
    await pool.request().query(`
      IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='SystemSettings' and xtype='U')
      CREATE TABLE SystemSettings (
        SettingKey NVARCHAR(100) PRIMARY KEY,
        SettingValue NVARCHAR(MAX),
        UpdatedAt DATETIME DEFAULT GETDATE()
      )
    `);
    
    // Seed initial settings
    await pool.request().query(`
      IF NOT EXISTS (SELECT * FROM SystemSettings WHERE SettingKey = 'SystemName')
      INSERT INTO SystemSettings (SettingKey, SettingValue) VALUES ('SystemName', 'HomeMatch');
      
      IF NOT EXISTS (SELECT * FROM SystemSettings WHERE SettingKey = 'SupportEmail')
      INSERT INTO SystemSettings (SettingKey, SettingValue) VALUES ('SupportEmail', 'support@homematch.vn');

      IF NOT EXISTS (SELECT * FROM SystemSettings WHERE SettingKey = 'SeoDescription')
      INSERT INTO SystemSettings (SettingKey, SettingValue) VALUES ('SeoDescription', 'HomeMatch - Nền tảng kết nối người dùng với các bất động sản và dịch vụ thiết kế kiến trúc hàng đầu.');

      IF NOT EXISTS (SELECT * FROM SystemSettings WHERE SettingKey = 'MaintenanceMode')
      INSERT INTO SystemSettings (SettingKey, SettingValue) VALUES ('MaintenanceMode', 'false');
    `);
    
    console.log('SystemSettings table created and seeded successfully.');
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

createSettingsTable();
