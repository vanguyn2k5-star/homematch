const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });
const sql = require('mssql');

if (!process.env.DB_USER || !process.env.DB_PASSWORD || !process.env.DB_SERVER) {
  console.error('Thiếu DB_USER, DB_PASSWORD hoặc DB_SERVER trong backend/.env');
  process.exit(1);
}

const dbConfig = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: process.env.DB_SERVER,
  database: process.env.DB_DATABASE || 'HomeMatch',
  port: parseInt(process.env.DB_PORT, 10) || 1433,
  options: {
    encrypt: false,
    trustServerCertificate: true,
  },
  pool: {
    max: 2,
    min: 0,
    idleTimeoutMillis: 5000,
  }
};

async function fix() {
  console.log('Connecting to SQL Server...');
  const pool = await sql.connect(dbConfig);
  console.log('Connected!');

  // Fix Property 1 -> nha-1
  await pool.request().query(`
    UPDATE Properties 
    SET Image = '/images/muanha/nha-1.jpg',
        Title = N'Nhà phố 3 tầng hiện đại'
    WHERE PropertyId = 1;

    DELETE FROM PropertyImages WHERE PropertyId = 1;
    INSERT INTO PropertyImages (PropertyId, ImageUrl, IsPrimary, OrderIndex) VALUES
    (1, '/images/muanha/preview/nha-1.1.png', 1, 1),
    (1, '/images/muanha/preview/nha-1.2.png', 0, 2),
    (1, '/images/muanha/preview/nha-1.3.png', 0, 3),
    (1, '/images/muanha/preview/nha-1.4.png', 0, 4),
    (1, '/images/muanha/preview/nha-1.5.png', 0, 5),
    (1, '/images/muanha/preview/nha-1.6.png', 0, 6),
    (1, '/images/muanha/preview/nha-1.7.png', 0, 7),
    (1, '/images/muanha/preview/nha-1.8.png', 0, 8),
    (1, '/images/muanha/preview/nha-1.9.png', 0, 9),
    (1, '/images/muanha/preview/nha-1.10.png', 0, 10);
  `);
  console.log('Fixed Property 1 -> nha-1');

  // Fix Property 2 -> nha-2
  await pool.request().query(`
    UPDATE Properties 
    SET Image = '/images/muanha/nha-2.jpg',
        Title = N'Biệt thự song lập cao cấp'
    WHERE PropertyId = 2;

    DELETE FROM PropertyImages WHERE PropertyId = 2;
    INSERT INTO PropertyImages (PropertyId, ImageUrl, IsPrimary, OrderIndex) VALUES
    (2, '/images/muanha/preview/nha-2.1.png', 1, 1),
    (2, '/images/muanha/preview/nha-2.2.png', 0, 2),
    (2, '/images/muanha/preview/nha-2.3.png', 0, 3),
    (2, '/images/muanha/preview/nha-2.4.png', 0, 4),
    (2, '/images/muanha/preview/nha-2.5.png', 0, 5),
    (2, '/images/muanha/preview/nha-2.6.png', 0, 6),
    (2, '/images/muanha/preview/nha-2.7.png', 0, 7),
    (2, '/images/muanha/preview/nha-2.8.png', 0, 8),
    (2, '/images/muanha/preview/nha-2.9.png', 0, 9),
    (2, '/images/muanha/preview/nha-2.10.png', 0, 10);
  `);
  console.log('Fixed Property 2 -> nha-2');

  // Fix Property 5 -> nha-3
  await pool.request().query(`
    UPDATE Properties 
    SET Image = '/images/muanha/nha-3.jpg',
        Title = N'Nhà phố liền kề hiện đại'
    WHERE PropertyId = 5;

    DELETE FROM PropertyImages WHERE PropertyId = 5;
    INSERT INTO PropertyImages (PropertyId, ImageUrl, IsPrimary, OrderIndex) VALUES
    (5, '/images/muanha/preview/nha-3.1.png', 1, 1),
    (5, '/images/muanha/preview/nha-3.2.png', 0, 2),
    (5, '/images/muanha/preview/nha-3.3.png', 0, 3),
    (5, '/images/muanha/preview/nha-3.4.png', 0, 4),
    (5, '/images/muanha/preview/nha-3.5.png', 0, 5),
    (5, '/images/muanha/preview/nha-3.6.png', 0, 6),
    (5, '/images/muanha/preview/nha-3.7.png', 0, 7),
    (5, '/images/muanha/preview/nha-3.8.png', 0, 8),
    (5, '/images/muanha/preview/nha-3.9.png', 0, 9),
    (5, '/images/muanha/preview/nha-3.10.png', 0, 10);
  `);
  console.log('Fixed Property 5 -> nha-3');

  // Fix Property 6 -> nha-4
  await pool.request().query(`
    UPDATE Properties 
    SET Image = '/images/muanha/nha-4.jpg',
        Title = N'Shophouse thương mại mặt tiền'
    WHERE PropertyId = 6;

    DELETE FROM PropertyImages WHERE PropertyId = 6;
    INSERT INTO PropertyImages (PropertyId, ImageUrl, IsPrimary, OrderIndex) VALUES
    (6, '/images/muanha/preview/nha-4.1.png', 1, 1),
    (6, '/images/muanha/preview/nha-4.2.png', 0, 2),
    (6, '/images/muanha/preview/nha-4.3.png', 0, 3),
    (6, '/images/muanha/preview/nha-4.4.png', 0, 4),
    (6, '/images/muanha/preview/nha-4.5.png', 0, 5),
    (6, '/images/muanha/preview/nha-4.6.png', 0, 6),
    (6, '/images/muanha/preview/nha-4.7.png', 0, 7),
    (6, '/images/muanha/preview/nha-4.8.png', 0, 8),
    (6, '/images/muanha/preview/nha-4.9.png', 0, 9),
    (6, '/images/muanha/preview/nha-4.10.png', 0, 10);
  `);
  console.log('Fixed Property 6 -> nha-4');

  await pool.close();
  console.log('ALL PROPERTIES AND PREVIEWS FIXED SUCCESSFULLY IN SQL SERVER!');
  process.exit(0);
}

fix().catch(err => {
  console.error('Error fixing properties:', err);
  process.exit(1);
});
