const sql = require('mssql');
const config = require('./env');

const dbConfig = {
  user: config.db.user,
  password: config.db.password,
  server: config.db.server,
  database: config.db.database,
  port: config.db.port,
  options: config.db.options,
  pool: {
    max: 10,
    min: 0,
    idleTimeoutMillis: 30000
  }
};

let dbPool = null;

const connectDB = async () => {
  try {
    console.log('Connecting to SQL Server with config:', {
      server: dbConfig.server,
      port: dbConfig.port,
      database: dbConfig.database,
      user: dbConfig.user
    });
    dbPool = await sql.connect(dbConfig);
    console.log(`Connected to SQL Server: ${config.db.server}\\${config.db.database}`);
    return dbPool;
  } catch (err) {
    console.error('SQL Server Connection Error: ', err.message);
    process.exit(1);
  }
};

const getPool = () => dbPool;

const getDb = async () => {
  if (!dbPool) {
    await connectDB();
  }
  return dbPool;
};

module.exports = {
  connectDB,
  getPool,
  getDb,
  sql
};

