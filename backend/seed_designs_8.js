require('dotenv').config();
const { connectDB, getPool, sql } = require('./src/config/database');

async function seedEightDesigns() {
  await connectDB();
  const pool = getPool();

  console.log('Seeding 8 unique designs into database...');

  // Add Image column if it does not exist
  await pool.request().query(`
    IF COL_LENGTH('dbo.Designs', 'Image') IS NULL
    BEGIN
      ALTER TABLE dbo.Designs ADD Image NVARCHAR(500);
    END
  `);

  const designs = [
    {
      id: 1,
      title: 'Thiết kế nhà phố 3 tầng',
      style: 'Hiện đại',
      price: 12000000,
      image: '/images/thiet-ke/design-1.jpg'
    },
    {
      id: 2,
      title: 'Biệt thự tân cổ điển',
      style: 'Tân cổ điển',
      price: 45000000,
      image: '/images/thiet-ke/design-2.jpg'
    },
    {
      id: 3,
      title: 'Thiết kế nhà phố Japandi',
      style: 'Japandi',
      price: 18000000,
      image: '/images/thiet-ke/design-3.jpg'
    },
    {
      id: 4,
      title: 'Biệt thự Indochine Đông Dương',
      style: 'Indochine',
      price: 38000000,
      image: '/images/thiet-ke/design-4.jpg'
    },
    {
      id: 5,
      title: 'Nhà vườn nhiệt đới Tropical Garden',
      style: 'Nhiệt đới',
      price: 22000000,
      image: '/images/thiet-ke/design-5.jpg'
    },
    {
      id: 6,
      title: 'Căn hộ tương lai Cyberpunk',
      style: 'Cyberpunk',
      price: 15000000,
      image: '/images/thiet-ke/design-6.jpg'
    },
    {
      id: 7,
      title: 'Biệt thự cổ điển kiểu Pháp',
      style: 'Cổ điển Pháp',
      price: 65000000,
      image: '/images/thiet-ke/design-7.jpg'
    },
    {
      id: 8,
      title: 'Thiết kế nhà phố Wabi Sabi',
      style: 'Wabi Sabi',
      price: 25000000,
      image: '/images/thiet-ke/design-8.jpg'
    }
  ];

  for (const d of designs) {
    const existing = await pool.request()
      .input('Id', sql.Int, d.id)
      .query('SELECT DesignId FROM Designs WHERE DesignId = @Id');

    if (existing.recordset.length > 0) {
      await pool.request()
        .input('Id', sql.Int, d.id)
        .input('Title', sql.NVarChar, d.title)
        .input('Style', sql.NVarChar, d.style)
        .input('Price', sql.Decimal(18, 2), d.price)
        .input('Image', sql.NVarChar, d.image)
        .query('UPDATE Designs SET Title = @Title, Style = @Style, EstimatedCost = @Price, Image = @Image WHERE DesignId = @Id');
      console.log(`Updated Design ${d.id}: ${d.title}`);
    } else {
      await pool.request()
        .input('Id', sql.Int, d.id)
        .input('Title', sql.NVarChar, d.title)
        .input('Style', sql.NVarChar, d.style)
        .input('Price', sql.Decimal(18, 2), d.price)
        .input('Image', sql.NVarChar, d.image)
        .query(`
          SET IDENTITY_INSERT Designs ON;
          INSERT INTO Designs (DesignId, ArchitectId, Title, Style, EstimatedCost, Image)
          VALUES (@Id, 1, @Title, @Style, @Price, @Image);
          SET IDENTITY_INSERT Designs OFF;
        `);
      console.log(`Inserted Design ${d.id}: ${d.title}`);
    }

    // Upsert into DesignImages
    const imgCheck = await pool.request()
      .input('DesignId', sql.Int, d.id)
      .input('ImageUrl', sql.NVarChar, d.image)
      .query('SELECT ImageId FROM DesignImages WHERE DesignId = @DesignId AND ImageUrl = @ImageUrl');

    if (imgCheck.recordset.length === 0) {
      await pool.request()
        .input('DesignId', sql.Int, d.id)
        .input('ImageUrl', sql.NVarChar, d.image)
        .query('INSERT INTO DesignImages (DesignId, ImageUrl) VALUES (@DesignId, @ImageUrl)');
    }
  }

  const finalCheck = await pool.request().query('SELECT DesignId, Title, Style, EstimatedCost, Image FROM Designs ORDER BY DesignId ASC');
  console.log('Seeded designs:', finalCheck.recordset);
  console.log('Done!');
  process.exit(0);
}

seedEightDesigns().catch(err => {
  console.error('Seed error:', err);
  process.exit(1);
});
