// Run OAuth migration
const sql = require('mssql');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const config = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: process.env.DB_SERVER,
  database: process.env.DB_DATABASE,
  port: parseInt(process.env.DB_PORT || '1433'),
  options: { encrypt: true, trustServerCertificate: true }
};

async function run() {
  try {
    const pool = await sql.connect(config);
    console.log('Connected to SQL Server');

    // Run each ALTER individually (GO separator not supported in mssql driver)
    const statements = [
      // 1. Provider
      `IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('Users') AND name = 'Provider')
       ALTER TABLE Users ADD Provider NVARCHAR(50) DEFAULT 'email'`,
      // 2. GoogleId
      `IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('Users') AND name = 'GoogleId')
       ALTER TABLE Users ADD GoogleId NVARCHAR(255) NULL`,
      // 3. FacebookId
      `IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('Users') AND name = 'FacebookId')
       ALTER TABLE Users ADD FacebookId NVARCHAR(255) NULL`,
      // 4. EmailVerified
      `IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('Users') AND name = 'EmailVerified')
       ALTER TABLE Users ADD EmailVerified BIT DEFAULT 0`,
      // 5. LastLoginAt
      `IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('Users') AND name = 'LastLoginAt')
       ALTER TABLE Users ADD LastLoginAt DATETIME NULL`,
      // 6. Unique index GoogleId
      `IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE object_id = OBJECT_ID('Users') AND name = 'UQ_Users_GoogleId')
       CREATE UNIQUE NONCLUSTERED INDEX UQ_Users_GoogleId ON Users(GoogleId) WHERE GoogleId IS NOT NULL`,
      // 7. Unique index FacebookId
      `IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE object_id = OBJECT_ID('Users') AND name = 'UQ_Users_FacebookId')
       CREATE UNIQUE NONCLUSTERED INDEX UQ_Users_FacebookId ON Users(FacebookId) WHERE FacebookId IS NOT NULL`,
      // 8. Make PasswordHash nullable
      `IF EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('Users') AND name = 'PasswordHash' AND is_nullable = 0)
       ALTER TABLE Users ALTER COLUMN PasswordHash NVARCHAR(255) NULL`,
      // 9. Set existing users Provider
      `UPDATE Users SET Provider = 'email' WHERE Provider IS NULL`,
      // 10. Update social markers
      `UPDATE Users SET Provider = 'google' WHERE PasswordHash = 'SOCIAL_GOOGLE_LOGIN' AND GoogleId IS NULL`,
      `UPDATE Users SET Provider = 'facebook' WHERE PasswordHash = 'SOCIAL_FACEBOOK_LOGIN' AND FacebookId IS NULL`,
    ];

    for (const stmt of statements) {
      try {
        await pool.request().query(stmt);
        console.log('✅', stmt.substring(0, 80).replace(/\n/g, ' ') + '...');
      } catch (err) {
        console.error('⚠️ Error:', err.message, '— Statement:', stmt.substring(0, 80));
      }
    }

    // Verify columns exist
    const result = await pool.request().query(`
      SELECT COLUMN_NAME, DATA_TYPE, IS_NULLABLE 
      FROM INFORMATION_SCHEMA.COLUMNS 
      WHERE TABLE_NAME = 'Users' 
      ORDER BY ORDINAL_POSITION
    `);
    console.log('\n📊 Users table columns:');
    result.recordset.forEach(col => {
      console.log(`  ${col.COLUMN_NAME} (${col.DATA_TYPE}, nullable: ${col.IS_NULLABLE})`);
    });

    await pool.close();
    console.log('\n✅ Migration completed!');
  } catch (err) {
    console.error('❌ Migration failed:', err.message);
    process.exit(1);
  }
}

run();
