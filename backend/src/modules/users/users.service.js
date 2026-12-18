const { connectDB, getDb } = require('../../config/database');
const bcrypt = require('bcryptjs');
const fs = require('fs');
const path = require('path');

const getProfileById = async (userId) => {
  const pool = await connectDB();
  const result = await pool.request()
    .input('UserId', userId)
    .query('SELECT UserId, Email, FullName, Phone, Role, AvatarUrl, CreatedAt FROM Users WHERE UserId = @UserId');
  
  if (result.recordset.length === 0) {
    throw new Error('User not found');
  }
  return result.recordset[0];
};

const updateProfile = async (userId, data) => {
  const pool = await connectDB();
  
  // We'll only update allowed fields
  const allowedFields = ['FullName', 'Phone', 'AvatarUrl'];
  let updateQuery = 'UPDATE Users SET UpdatedAt = GETDATE()';
  
  for (const key of Object.keys(data)) {
    if (allowedFields.includes(key) && data[key] !== undefined) {
      updateQuery += `, ${key} = @${key}`;
    }
  }
  
  updateQuery += ' WHERE UserId = @UserId';
  
  const request = pool.request().input('UserId', userId);
  
  if (data.FullName !== undefined) request.input('FullName', data.FullName);
  if (data.Phone !== undefined) request.input('Phone', data.Phone);
  if (data.AvatarUrl !== undefined) request.input('AvatarUrl', data.AvatarUrl);
  
  await request.query(updateQuery);
  
  return await getProfileById(userId);
};

const changePassword = async (userId, currentPassword, newPassword) => {
  const pool = await connectDB();
  const userResult = await pool.request()
    .input('UserId', userId)
    .query('SELECT PasswordHash FROM Users WHERE UserId = @UserId');
    
  if (userResult.recordset.length === 0) {
    throw new Error('User not found');
  }
  
  const user = userResult.recordset[0];
  const isValid = await bcrypt.compare(currentPassword, user.PasswordHash);
  
  if (!isValid) {
    throw new Error('Mật khẩu hiện tại không chính xác');
  }
  
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(newPassword, salt);
  
  await pool.request()
    .input('UserId', userId)
    .input('PasswordHash', hashedPassword)
    .query('UPDATE Users SET PasswordHash = @PasswordHash, UpdatedAt = GETDATE() WHERE UserId = @UserId');
    
  return true;
};

const uploadAvatar = async (userId, base64Data) => {
  // Extract base64 part if it contains data URI prefix
  const matches = base64Data.match(/^data:image\/([A-Za-z-+\/]+);base64,(.+)$/);
  if (!matches || matches.length !== 3) {
    throw new Error('Invalid image base64 format');
  }
  
  const ext = matches[1] === 'jpeg' ? 'jpg' : matches[1];
  const imageBuffer = Buffer.from(matches[2], 'base64');
  
  const fileName = `avatar_${userId}_${Date.now()}.${ext}`;
  const dirPath = path.join(__dirname, '../../../public/uploads/avatars');
  const filePath = path.join(dirPath, fileName);
  
  // Save file
  fs.writeFileSync(filePath, imageBuffer);
  
  const avatarUrl = `/uploads/avatars/${fileName}`;
  
  // Update user avatar
  return await updateProfile(userId, { AvatarUrl: avatarUrl });
};

const deleteAccount = async (userId, password) => {
  const pool = await connectDB();
  const userResult = await pool.request()
    .input('UserId', userId)
    .query('SELECT PasswordHash FROM Users WHERE UserId = @UserId');
    
  if (userResult.recordset.length === 0) {
    throw new Error('User not found');
  }
  
  const user = userResult.recordset[0];
  const isValid = await bcrypt.compare(password, user.PasswordHash);
  
  if (!isValid) {
    throw new Error('Mật khẩu không chính xác');
  }
  
  // Here we would typically soft delete or anonymize.
  // We'll perform a basic deletion for the scope of this project.
  // Note: we'd need to delete foreign keys first, so this might fail if they have orders/properties
  // For safety, let's just anonymize the user
  await pool.request()
    .input('UserId', userId)
    .query("UPDATE Users SET Email = 'deleted_' + CAST(UserId AS VARCHAR) + '@deleted.com', FullName = 'Deleted User', Phone = NULL, AvatarUrl = NULL, PasswordHash = 'DELETED' WHERE UserId = @UserId");
    
  return true;
};

module.exports = {
  getProfileById,
  updateProfile,
  changePassword,
  uploadAvatar,
  deleteAccount,
  getAllUsersAdmin: async (search, role, status) => {
    const pool = await getDb();
    let query = `
      SELECT UserId, Email, FullName, Phone, Role, Status, CreatedAt, AvatarUrl
      FROM Users
      WHERE 1=1
    `;
    
    if (search) query += ` AND (FullName LIKE N'%${search}%' OR Email LIKE '%${search}%' OR Phone LIKE '%${search}%')`;
    if (role && role !== 'All') query += ` AND Role = '${role}'`;
    if (status && status !== 'All') query += ` AND Status = '${status}'`;
    
    query += ` ORDER BY CreatedAt DESC`;
    
    const result = await pool.request().query(query);
    return result.recordset;
  },
  changeUserStatusAdmin: async (id, status) => {
    const pool = await getDb();
    await pool.request()
      .input('UserId', id)
      .input('Status', status)
      .query("UPDATE Users SET Status = @Status WHERE UserId = @UserId");
  },
  deleteUserAdmin: async (id) => {
    const pool = await getDb();
    // basic anonymize for safety
    await pool.request()
      .input('UserId', id)
      .query("UPDATE Users SET Email = 'deleted_' + CAST(UserId AS VARCHAR) + '@deleted.com', FullName = 'Deleted User', Phone = NULL, AvatarUrl = NULL, PasswordHash = 'DELETED', Status = 'Locked' WHERE UserId = @UserId");
  }
};
