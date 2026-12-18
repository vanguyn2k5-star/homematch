require('dotenv').config();
const { connectDB, getPool } = require('../src/config/database');

async function main() {
  await connectDB();
  const pool = getPool();
  const props = await pool.request().query('SELECT PropertyId, Title, Image, PropertyType FROM Properties ORDER BY PropertyId');
  console.log('=== PROPERTIES ===');
  console.log(JSON.stringify(props.recordset, null, 2));

  const pImgs = await pool.request().query('SELECT PropertyId, ImageUrl, IsPrimary, OrderIndex FROM PropertyImages ORDER BY PropertyId, OrderIndex');
  console.log('=== PROPERTY IMAGES ===');
  console.log(JSON.stringify(pImgs.recordset, null, 2));

  process.exit(0);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
