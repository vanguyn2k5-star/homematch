require('dotenv').config();
const { connectDB, getPool } = require('../src/config/database');

async function run() {
  await connectDB();
  const pool = getPool();
  console.log('--- Bắt đầu nâng cấp Schema cho Properties và Lands ---');

  // 1. Nâng cấp bảng Properties
  const propColumns = [
    { name: 'Floors', type: 'INT NULL' },
    { name: 'Direction', type: 'NVARCHAR(100) NULL' },
    { name: 'BalconyDirection', type: 'NVARCHAR(100) NULL' },
    { name: 'LegalStatus', type: 'NVARCHAR(200) NULL' },
    { name: 'Furnishing', type: 'NVARCHAR(100) NULL' },
    { name: 'Amenities', type: 'NVARCHAR(MAX) NULL' },
    { name: 'VirtualTourUrl', type: 'NVARCHAR(500) NULL' },
    { name: 'Has360', type: 'BIT DEFAULT 0' },
    { name: 'ListingType', type: "NVARCHAR(50) DEFAULT 'sale'" },
    { name: 'District', type: 'NVARCHAR(100) NULL' },
    { name: 'Ward', type: 'NVARCHAR(100) NULL' },
    { name: 'UpdatedAt', type: 'DATETIME DEFAULT GETDATE()' }
  ];

  for (const col of propColumns) {
    await pool.request().query(`
      IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('Properties') AND name = '${col.name}')
      BEGIN
        ALTER TABLE Properties ADD ${col.name} ${col.type};
        PRINT 'Added column ${col.name} to Properties';
      END
    `);
  }

  // 2. Nâng cấp bảng PropertyImages
  const propImgColumns = [
    { name: 'Category', type: 'NVARCHAR(100) NULL' },
    { name: 'OrderIndex', type: 'INT DEFAULT 0' },
    { name: 'Caption', type: 'NVARCHAR(255) NULL' }
  ];

  for (const col of propImgColumns) {
    await pool.request().query(`
      IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('PropertyImages') AND name = '${col.name}')
      BEGIN
        ALTER TABLE PropertyImages ADD ${col.name} ${col.type};
        PRINT 'Added column ${col.name} to PropertyImages';
      END
    `);
  }

  // 3. Nâng cấp bảng Lands
  const landColumns = [
    { name: 'Description', type: 'NVARCHAR(MAX) NULL' },
    { name: 'Address', type: 'NVARCHAR(500) NULL' },
    { name: 'District', type: 'NVARCHAR(100) NULL' },
    { name: 'Ward', type: 'NVARCHAR(100) NULL' },
    { name: 'ZoningType', type: "NVARCHAR(100) DEFAULT N'Đất thổ cư'" },
    { name: 'Frontage', type: 'DECIMAL(10,2) NULL' },
    { name: 'Depth', type: 'DECIMAL(10,2) NULL' },
    { name: 'RoadWidth', type: 'DECIMAL(10,2) NULL' },
    { name: 'Direction', type: 'NVARCHAR(100) NULL' },
    { name: 'LegalStatus', type: 'NVARCHAR(200) NULL' },
    { name: 'Image', type: 'NVARCHAR(500) NULL' },
    { name: 'ListingType', type: "NVARCHAR(50) DEFAULT 'sale'" },
    { name: 'CreatedAt', type: 'DATETIME DEFAULT GETDATE()' },
    { name: 'UpdatedAt', type: 'DATETIME DEFAULT GETDATE()' }
  ];

  for (const col of landColumns) {
    await pool.request().query(`
      IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('Lands') AND name = '${col.name}')
      BEGIN
        ALTER TABLE Lands ADD ${col.name} ${col.type};
        PRINT 'Added column ${col.name} to Lands';
      END
    `);
  }

  // 4. Tạo bảng LandImages nếu chưa có
  await pool.request().query(`
    IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'LandImages')
    BEGIN
      CREATE TABLE LandImages (
        ImageId INT IDENTITY(1,1) PRIMARY KEY,
        LandId INT NOT NULL FOREIGN KEY REFERENCES Lands(LandId) ON DELETE CASCADE,
        ImageUrl NVARCHAR(500) NOT NULL,
        IsPrimary BIT DEFAULT 0,
        Category NVARCHAR(100) NULL,
        OrderIndex INT DEFAULT 0,
        Caption NVARCHAR(255) NULL
      );
      PRINT 'Created table LandImages';
    END
  `);

  // 5. Cập nhật CHECK constraint trên Properties.Status nếu có
  try {
    await pool.request().query(`
      DECLARE @ConstraintName nvarchar(200)
      SELECT @ConstraintName = Name FROM sys.check_constraints WHERE parent_object_id = OBJECT_ID('Properties') AND definition LIKE '%Status%'
      IF @ConstraintName IS NOT NULL
      BEGIN
        EXEC('ALTER TABLE Properties DROP CONSTRAINT ' + @ConstraintName)
      END
    `);
  } catch (e) {
    console.log('Skipping status constraint drop:', e.message);
  }

  console.log('--- Nâng cấp Schema hoàn tất thành công! ---');
  process.exit(0);
}

run().catch(err => {
  console.error('Migration failed:', err);
  process.exit(1);
});
