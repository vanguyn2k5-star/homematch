const { getDb } = require('../../config/database');

const getAboutStats = async () => {
  const pool = await getDb();
  
  const usersCount = await pool.request().query("SELECT COUNT(*) as count FROM Users");
  const designsCount = await pool.request().query("SELECT COUNT(*) as count FROM Designs");
  const archCount = await pool.request().query("SELECT COUNT(*) as count FROM Users WHERE Role='Architect'");
  const citiesCount = await pool.request().query("SELECT COUNT(DISTINCT City) as count FROM Properties");
  
  // Calculate satisfaction rate
  let satisfactionRate = 98; // Fallback
  try {
    const reviews = await pool.request().query("SELECT AVG(CAST(Rating as float)) as avgRating, COUNT(*) as count FROM Reviews");
    if (reviews.recordset[0] && reviews.recordset[0].count > 0 && reviews.recordset[0].avgRating) {
      // Convert 5-star scale to percentage
      satisfactionRate = Math.round((reviews.recordset[0].avgRating / 5) * 100);
    }
  } catch (error) {
    // Keep fallback if table doesn't exist or query fails
    console.log("Error calculating satisfaction rate:", error.message);
  }

  return {
    users: usersCount.recordset[0].count || 0,
    designs: designsCount.recordset[0].count || 0,
    architects: archCount.recordset[0].count || 0,
    cities: citiesCount.recordset[0].count || 0,
    satisfactionRate: satisfactionRate
  };
};

module.exports = {
  getAboutStats
};
