const fs = require('fs');
const path = require('path');
const { connectDB, getPool } = require('./src/config/database');

const run = async () => {
  try {
    await connectDB();
    const script = fs.readFileSync(path.join(__dirname, 'database', 'migration_areas.sql'), 'utf8');
    const batches = script.split(/^GO\s*$/im).map(batch => batch.trim()).filter(Boolean);
    for (const batch of batches) await getPool().request().query(batch);
    console.log('Areas migration completed.');
    process.exit(0);
  } catch (error) {
    console.error('Areas migration failed:', error.message);
    process.exit(1);
  }
};

run();
