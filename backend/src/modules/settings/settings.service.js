const { getDb } = require('../../config/database');

const getSettings = async () => {
  const pool = await getDb();
  
  const res = await pool.request().query(`SELECT SettingKey, SettingValue FROM SystemSettings`);
  
  // Transform from array of {SettingKey, SettingValue} to a single object
  const settings = {};
  res.recordset.forEach(row => {
    settings[row.SettingKey] = row.SettingValue;
  });
  
  return settings;
};

const updateSettings = async (settingsObject) => {
  const pool = await getDb();
  
  // Update each key
  for (const [key, value] of Object.entries(settingsObject)) {
    await pool.request()
      .input('key', key)
      .input('value', value)
      .query(`
        IF EXISTS (SELECT * FROM SystemSettings WHERE SettingKey = @key)
          UPDATE SystemSettings SET SettingValue = @value, UpdatedAt = GETDATE() WHERE SettingKey = @key
        ELSE
          INSERT INTO SystemSettings (SettingKey, SettingValue) VALUES (@key, @value)
      `);
  }
  
  return true;
};

module.exports = {
  getSettings,
  updateSettings
};
