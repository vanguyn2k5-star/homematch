require('dotenv').config();
const { connectDB, getPool } = require('../src/config/database');

async function run() {
  await connectDB();
  const pool = getPool();
  console.log('--- Bắt đầu nâng cấp Schema cho Designs và DesignImages ---');

  // 1. Nâng cấp bảng Designs
  const designColumns = [
    { name: 'Category', type: "NVARCHAR(100) DEFAULT 'nha-pho'" },
    { name: 'Description', type: 'NVARCHAR(MAX) NULL' },
    { name: 'Floors', type: 'INT DEFAULT 1' },
    { name: 'Bedrooms', type: 'INT DEFAULT 1' },
    { name: 'Bathrooms', type: 'INT DEFAULT 1' },
    { name: 'Area', type: 'DECIMAL(10,2) NULL' },
    { name: 'Frontage', type: 'DECIMAL(10,2) NULL' },
    { name: 'Depth', type: 'DECIMAL(10,2) NULL' },
    { name: 'Direction', type: 'NVARCHAR(100) NULL' },
    { name: 'Height', type: 'DECIMAL(10,2) NULL' },
    { name: 'Structure', type: 'NVARCHAR(255) NULL' },
    { name: 'RoofType', type: 'NVARCHAR(255) NULL' },
    { name: 'Specs', type: 'NVARCHAR(500) NULL' },
    { name: 'FloorPlans', type: 'NVARCHAR(MAX) NULL' },
    { name: 'Rooms', type: 'NVARCHAR(MAX) NULL' },
    { name: 'Specifications', type: 'NVARCHAR(MAX) NULL' },
    { name: 'Image', type: 'NVARCHAR(500) NULL' },
    { name: 'VirtualTourUrl', type: 'NVARCHAR(500) NULL' },
    { name: 'Has360', type: 'BIT DEFAULT 0' },
    { name: 'Tags', type: 'NVARCHAR(500) NULL' },
    { name: 'Status', type: "NVARCHAR(50) DEFAULT 'Active'" },
    { name: 'ApprovalStatus', type: "NVARCHAR(50) DEFAULT 'Pending'" },
    { name: 'UpdatedAt', type: 'DATETIME DEFAULT GETDATE()' }
  ];

  for (const col of designColumns) {
    try {
      await pool.request().query(`
        IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('Designs') AND name = '${col.name}')
        BEGIN
          ALTER TABLE Designs ADD ${col.name} ${col.type};
          PRINT 'Added column ${col.name} to Designs';
        END
      `);
    } catch (e) {
      console.warn(`Cảnh báo khi thêm cột ${col.name}:`, e.message);
    }
  }

  // 2. Tạo hoặc nâng cấp bảng DesignImages
  try {
    await pool.request().query(`
      IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'DesignImages')
      BEGIN
        CREATE TABLE DesignImages (
          ImageId INT IDENTITY(1,1) PRIMARY KEY,
          DesignId INT NOT NULL FOREIGN KEY REFERENCES Designs(DesignId) ON DELETE CASCADE,
          ImageUrl NVARCHAR(500) NOT NULL,
          IsPrimary BIT DEFAULT 0,
          Category NVARCHAR(100) DEFAULT 'Tổng quan',
          OrderIndex INT DEFAULT 0,
          Caption NVARCHAR(255) NULL
        );
        PRINT 'Created table DesignImages';
      END
    `);
  } catch (e) {
    console.warn('Lỗi kiểm tra bảng DesignImages:', e.message);
  }

  const designImgColumns = [
    { name: 'IsPrimary', type: 'BIT DEFAULT 0' },
    { name: 'Category', type: "NVARCHAR(100) DEFAULT 'Tổng quan'" },
    { name: 'OrderIndex', type: 'INT DEFAULT 0' },
    { name: 'Caption', type: 'NVARCHAR(255) NULL' }
  ];

  for (const col of designImgColumns) {
    try {
      await pool.request().query(`
        IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('DesignImages') AND name = '${col.name}')
        BEGIN
          ALTER TABLE DesignImages ADD ${col.name} ${col.type};
          PRINT 'Added column ${col.name} to DesignImages';
        END
      `);
    } catch (e) {
      console.warn(`Cảnh báo khi thêm cột ${col.name} vào DesignImages:`, e.message);
    }
  }

  console.log('--- Nâng cấp Schema cho Designs hoàn tất thành công! ---');
  process.exit(0);
}

run().catch(err => {
  console.error('Lỗi khi nâng cấp Schema Designs:', err);
  process.exit(1);
});
