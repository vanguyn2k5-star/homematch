const { connectDB, getPool } = require('./src/config/database');
const sql = require('mssql');

const seedData = async () => {
  await connectDB();
  const pool = getPool();

  try {
    console.log('Seeding 8 Designs...');
    await pool.request().query(`
      IF COL_LENGTH('dbo.Designs', 'Image') IS NULL
      BEGIN
        ALTER TABLE dbo.Designs ADD Image NVARCHAR(500);
      END
    `);

    const designs = [
      { id: 1, Title: 'Thiết kế nhà phố 3 tầng', Style: 'Hiện đại', Price: 12000000, Image: '/images/thiet-ke/design-1.jpg' },
      { id: 2, Title: 'Biệt thự tân cổ điển', Style: 'Tân cổ điển', Price: 45000000, Image: '/images/thiet-ke/design-2.jpg' },
      { id: 3, Title: 'Thiết kế nhà phố Japandi', Style: 'Japandi', Price: 18000000, Image: '/images/thiet-ke/design-3.jpg' },
      { id: 4, Title: 'Biệt thự Indochine Đông Dương', Style: 'Indochine', Price: 38000000, Image: '/images/thiet-ke/design-4.jpg' },
      { id: 5, Title: 'Nhà vườn nhiệt đới Tropical Garden', Style: 'Nhiệt đới', Price: 22000000, Image: '/images/thiet-ke/design-5.jpg' },
      { id: 6, Title: 'Căn hộ tương lai Cyberpunk', Style: 'Cyberpunk', Price: 15000000, Image: '/images/thiet-ke/design-6.jpg' },
      { id: 7, Title: 'Biệt thự cổ điển kiểu Pháp', Style: 'Cổ điển Pháp', Price: 65000000, Image: '/images/thiet-ke/design-7.jpg' },
      { id: 8, Title: 'Thiết kế nhà phố Wabi Sabi', Style: 'Wabi Sabi', Price: 25000000, Image: '/images/thiet-ke/design-8.jpg' }
    ];

    for (const d of designs) {
      const existing = await pool.request()
        .input('Id', sql.Int, d.id)
        .query('SELECT DesignId FROM Designs WHERE DesignId = @Id');

      if (existing.recordset.length > 0) {
        await pool.request()
          .input('Id', sql.Int, d.id)
          .input('Title', sql.NVarChar, d.Title)
          .input('Style', sql.NVarChar, d.Style)
          .input('Price', sql.Decimal(18, 2), d.Price)
          .input('Image', sql.NVarChar, d.Image)
          .query('UPDATE Designs SET Title = @Title, Style = @Style, EstimatedCost = @Price, Image = @Image WHERE DesignId = @Id');
      } else {
        await pool.request()
          .input('Id', sql.Int, d.id)
          .input('Title', sql.NVarChar, d.Title)
          .input('Style', sql.NVarChar, d.Style)
          .input('Price', sql.Decimal(18, 2), d.Price)
          .input('Image', sql.NVarChar, d.Image)
          .query(`
            SET IDENTITY_INSERT Designs ON;
            INSERT INTO Designs (DesignId, ArchitectId, Title, Style, EstimatedCost, Image)
            VALUES (@Id, 1, @Title, @Style, @Price, @Image);
            SET IDENTITY_INSERT Designs OFF;
          `);
      }
    }

    console.log('Seed completed successfully with 8 designs!');
  } catch (err) {
    console.error('Error seeding:', err);
  }
  process.exit(0);
};

seedData();
