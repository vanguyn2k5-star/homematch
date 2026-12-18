const { connectDB } = require('./src/config/database');

async function migrate() {
  const pool = await connectDB();
  try {
    console.log('Adding CurrentChallenge to Users table...');
    await pool.request().query('ALTER TABLE Users ADD CurrentChallenge NVARCHAR(255) NULL;');
    console.log('Done.');
  } catch(e) {
    console.log('Column might already exist or error:', e.message);
  }

  try {
    console.log('Creating WebAuthnCredentials table...');
    await pool.request().query(`
      CREATE TABLE WebAuthnCredentials (
          CredentialID NVARCHAR(500) PRIMARY KEY,
          UserId INT NOT NULL FOREIGN KEY REFERENCES Users(UserId),
          PublicKey NVARCHAR(MAX) NOT NULL,
          Counter INT NOT NULL DEFAULT 0,
          DeviceType NVARCHAR(255),
          Transports NVARCHAR(255),
          CreatedAt DATETIME DEFAULT GETDATE()
      );
    `);
    console.log('Done.');
  } catch(e) {
    console.log('Table might already exist or error:', e.message);
  }
  process.exit(0);
}
migrate();
