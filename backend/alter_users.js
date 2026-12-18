const { connectDB } = require('./src/config/database');

async function run() {
  try {
    const pool = await connectDB();
    await pool.request().query("ALTER TABLE Users ADD Status NVARCHAR(50) DEFAULT 'Active';");
    await pool.request().query("UPDATE Users SET Status = 'Active' WHERE Status IS NULL;");
    console.log("Successfully added Status column to Users table.");
    process.exit(0);
  } catch (error) {
    console.error("Error:", error.message);
    process.exit(1);
  }
}

run();
