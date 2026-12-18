const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { OAuth2Client } = require('google-auth-library');
const config = require('../../config/env');
const { getPool, sql } = require('../../config/database');

// Google OAuth client - verify ID tokens
const googleClient = new OAuth2Client(config.google.clientId);

// ============================================================
// HELPER: Generate JWT token for HomeMatch session
// ============================================================
const generateToken = (user) => {
  const payload = {
    id: user.UserId,
    email: user.Email,
    role: user.Role,
  };
  return jwt.sign(payload, config.jwt.secret, {
    expiresIn: `${config.jwt.accessExpirationMinutes}m`,
  });
};

// ============================================================
// HELPER: Format user response (no sensitive data)
// ============================================================
const formatUserResponse = (user) => ({
  id: user.UserId,
  email: user.Email,
  role: (user.Role || 'User').trim(),
  FullName: user.FullName,
  Avatar: user.AvatarUrl,
  provider: user.Provider || 'email',
});

// ============================================================
// HELPER: Update LastLoginAt
// ============================================================
const updateLastLogin = async (pool, userId) => {
  await pool.request()
    .input('UserId', sql.Int, userId)
    .query('UPDATE Users SET LastLoginAt = GETDATE() WHERE UserId = @UserId');
};

// ============================================================
// 1. REGISTER (email/password)
// ============================================================
const registerUser = async (userData) => {
  const pool = await getPool();

  // Validate email uniqueness
  const existingUserResult = await pool.request()
    .input('Email', sql.NVarChar, userData.email)
    .query('SELECT UserId FROM Users WHERE Email = @Email');

  if (existingUserResult.recordset.length > 0) {
    throw new Error('Email đã được sử dụng!');
  }

  // Hash password
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(userData.password, salt);

  const role = userData.role || 'User';

  const insertResult = await pool.request()
    .input('Email', sql.NVarChar, userData.email)
    .input('PasswordHash', sql.NVarChar, hashedPassword)
    .input('FullName', sql.NVarChar, userData.fullName)
    .input('Role', sql.NVarChar, role)
    .input('Provider', sql.NVarChar, 'email')
    .query(`INSERT INTO Users (Email, PasswordHash, FullName, Role, Provider) 
            OUTPUT INSERTED.UserId, INSERTED.Email, INSERTED.FullName, INSERTED.Role 
            VALUES (@Email, @PasswordHash, @FullName, @Role, @Provider)`);

  const newUser = insertResult.recordset[0];

  return {
    id: newUser.UserId,
    email: newUser.Email,
    fullName: newUser.FullName,
    role: newUser.Role,
  };
};

// ============================================================
// 2. LOGIN (email/password)
// ============================================================
const loginUser = async (email, password) => {
  const pool = await getPool();

  const userResult = await pool.request()
    .input('Email', sql.NVarChar, email)
    .query('SELECT UserId, Email, PasswordHash, Role, FullName, AvatarUrl, Provider FROM Users WHERE Email = @Email');

  if (userResult.recordset.length === 0) {
    throw new Error('Email hoặc mật khẩu không chính xác!');
  }

  const user = userResult.recordset[0];

  // Social-only users can't login with password
  if (!user.PasswordHash || user.PasswordHash.startsWith('SOCIAL_')) {
    throw new Error('Tài khoản này sử dụng đăng nhập bằng ' + (user.Provider || 'mạng xã hội') + '. Vui lòng sử dụng phương thức đó.');
  }

  const isMatch = await bcrypt.compare(password, user.PasswordHash);
  if (!isMatch) {
    throw new Error('Email hoặc mật khẩu không chính xác!');
  }

  await updateLastLogin(pool, user.UserId);

  const token = generateToken(user);

  return {
    user: formatUserResponse(user),
    token,
  };
};

// ============================================================
// 3. GOOGLE LOGIN — Verify ID Token from Google Sign-In
// ============================================================
const googleLogin = async (accessToken) => {
  const pool = await getPool();

  // ---- STEP 1: Fetch User Profile from Google ----
  let payload;
  try {
    const response = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
      headers: { Authorization: `Bearer ${accessToken}` }
    });
    
    if (!response.ok) {
      const errText = await response.text();
      console.error('[GoogleLogin] API error:', errText);
      throw new Error('Token Google không hợp lệ');
    }
    
    payload = await response.json();
  } catch (err) {
    console.error('[GoogleLogin] Userinfo fetch failed:', err.message);
    throw new Error('Không thể xác thực với Google. Vui lòng thử lại.');
  }

  // ---- STEP 2: Extract verified profile ----
  const googleId = payload.sub; // Google Subject ID — primary identity key
  const email = payload.email;
  const emailVerified = payload.email_verified || false;
  const fullName = payload.name || `${payload.given_name || ''} ${payload.family_name || ''}`.trim();
  const avatarUrl = payload.picture || null;

  if (!googleId) {
    throw new Error('Không thể xác định tài khoản Google.');
  }

  console.log(`[GoogleLogin] Verified: sub=${googleId}, email=${email}, name=${fullName}`);

  // ---- STEP 3: Find or create user ----
  // Priority: GoogleId > Email match

  // 3a. Check by GoogleId first (fastest, most reliable)
  let userResult = await pool.request()
    .input('GoogleId', sql.NVarChar, googleId)
    .query('SELECT UserId, Email, Role, FullName, AvatarUrl, Provider, GoogleId FROM Users WHERE GoogleId = @GoogleId');

  let user;
  let isNewUser = false;

  if (userResult.recordset.length > 0) {
    // ---- CASE 1: Google identity exists → login ----
    user = userResult.recordset[0];
    console.log(`[GoogleLogin] Existing user found by GoogleId: UserId=${user.UserId}`);

    // Update avatar and name from provider if user hasn't customized
    await pool.request()
      .input('UserId', sql.Int, user.UserId)
      .input('AvatarUrl', sql.NVarChar, avatarUrl || user.AvatarUrl || '')
      .input('LastLoginAt', sql.DateTime, new Date())
      .query('UPDATE Users SET AvatarUrl = CASE WHEN AvatarUrl IS NULL OR AvatarUrl = \'\' THEN @AvatarUrl ELSE AvatarUrl END, LastLoginAt = @LastLoginAt WHERE UserId = @UserId');

    // Refresh user data
    user.AvatarUrl = user.AvatarUrl || avatarUrl;
  } else {
    // 3b. Check by email
    userResult = await pool.request()
      .input('Email', sql.NVarChar, email)
      .query('SELECT UserId, Email, Role, FullName, AvatarUrl, Provider, GoogleId FROM Users WHERE Email = @Email');

    if (userResult.recordset.length > 0) {
      // ---- CASE 2: Email exists but no GoogleId → link Google identity ----
      user = userResult.recordset[0];
      console.log(`[GoogleLogin] Linking Google identity to existing user: UserId=${user.UserId}`);

      await pool.request()
        .input('UserId', sql.Int, user.UserId)
        .input('GoogleId', sql.NVarChar, googleId)
        .input('EmailVerified', sql.Bit, emailVerified ? 1 : 0)
        .input('AvatarUrl', sql.NVarChar, avatarUrl || user.AvatarUrl || '')
        .input('LastLoginAt', sql.DateTime, new Date())
        .query(`UPDATE Users SET 
                GoogleId = @GoogleId, 
                EmailVerified = @EmailVerified,
                AvatarUrl = CASE WHEN AvatarUrl IS NULL OR AvatarUrl = '' THEN @AvatarUrl ELSE AvatarUrl END,
                LastLoginAt = @LastLoginAt,
                Provider = CASE WHEN Provider = 'email' OR Provider IS NULL THEN 'google' ELSE Provider END
                WHERE UserId = @UserId`);

      user.AvatarUrl = user.AvatarUrl || avatarUrl;
      user.GoogleId = googleId;
    } else {
      // ---- CASE 3: Completely new user → create ----
      isNewUser = true;
      console.log(`[GoogleLogin] Creating new user: email=${email}`);

      const insertResult = await pool.request()
        .input('Email', sql.NVarChar, email)
        .input('FullName', sql.NVarChar, fullName || email.split('@')[0])
        .input('Role', sql.NVarChar, 'User')
        .input('AvatarUrl', sql.NVarChar, avatarUrl || '')
        .input('GoogleId', sql.NVarChar, googleId)
        .input('Provider', sql.NVarChar, 'google')
        .input('EmailVerified', sql.Bit, emailVerified ? 1 : 0)
        .input('LastLoginAt', sql.DateTime, new Date())
        .query(`INSERT INTO Users (Email, FullName, Role, AvatarUrl, GoogleId, Provider, EmailVerified, LastLoginAt) 
                OUTPUT INSERTED.* 
                VALUES (@Email, @FullName, @Role, @AvatarUrl, @GoogleId, @Provider, @EmailVerified, @LastLoginAt)`);

      user = insertResult.recordset[0];
    }
  }

  // ---- STEP 4: Generate HomeMatch session ----
  const token = generateToken(user);

  return {
    user: formatUserResponse(user),
    token,
    isNewUser,
  };
};

// ============================================================
// 4. FACEBOOK LOGIN — Verify Access Token with Graph API
// ============================================================
const facebookLogin = async (accessToken) => {
  const pool = await getPool();

  // ---- STEP 1: Verify token with Facebook Debug Token API ----
  // First, get an app access token, then verify user token
  let fbProfile;
  try {
    // Verify the access token and get user profile in one call
    const profileUrl = `https://graph.facebook.com/me?fields=id,name,email,picture.type(large)&access_token=${encodeURIComponent(accessToken)}`;
    const response = await fetch(profileUrl);

    if (!response.ok) {
      const errData = await response.json();
      console.error('[FacebookLogin] Graph API error:', errData);
      throw new Error('Token Facebook không hợp lệ');
    }

    fbProfile = await response.json();

    // Also verify the token is for our app
    const debugUrl = `https://graph.facebook.com/debug_token?input_token=${encodeURIComponent(accessToken)}&access_token=${encodeURIComponent(config.facebook.appId)}|${encodeURIComponent(config.facebook.appSecret)}`;
    const debugResponse = await fetch(debugUrl);
    if (debugResponse.ok) {
      const debugData = await debugResponse.json();
      if (debugData.data && !debugData.data.is_valid) {
        throw new Error('Token Facebook đã hết hạn hoặc không hợp lệ');
      }
      // Verify app_id matches
      if (debugData.data && debugData.data.app_id !== config.facebook.appId) {
        throw new Error('Token không thuộc ứng dụng HomeMatch');
      }
    }
  } catch (err) {
    if (err.message.includes('Token')) throw err;
    console.error('[FacebookLogin] Verification failed:', err.message);
    throw new Error('Không thể xác thực với Facebook. Vui lòng thử lại.');
  }

  // ---- STEP 2: Extract verified profile ----
  const facebookId = fbProfile.id;
  const fullName = fbProfile.name;
  const email = fbProfile.email; // May be null if user didn't grant email permission
  const avatarUrl = fbProfile.picture?.data?.url || null;

  if (!facebookId) {
    throw new Error('Không thể xác định tài khoản Facebook.');
  }

  console.log(`[FacebookLogin] Verified: id=${facebookId}, email=${email || 'N/A'}, name=${fullName}`);

  // ---- STEP 3: Find or create user ----
  let userResult = await pool.request()
    .input('FacebookId', sql.NVarChar, facebookId)
    .query('SELECT UserId, Email, Role, FullName, AvatarUrl, Provider, FacebookId FROM Users WHERE FacebookId = @FacebookId');

  let user;
  let isNewUser = false;

  if (userResult.recordset.length > 0) {
    // CASE 1: Facebook identity exists → login
    user = userResult.recordset[0];
    console.log(`[FacebookLogin] Existing user found by FacebookId: UserId=${user.UserId}`);

    await pool.request()
      .input('UserId', sql.Int, user.UserId)
      .input('AvatarUrl', sql.NVarChar, avatarUrl || user.AvatarUrl || '')
      .input('LastLoginAt', sql.DateTime, new Date())
      .query('UPDATE Users SET AvatarUrl = CASE WHEN AvatarUrl IS NULL OR AvatarUrl = \'\' THEN @AvatarUrl ELSE AvatarUrl END, LastLoginAt = @LastLoginAt WHERE UserId = @UserId');

    user.AvatarUrl = user.AvatarUrl || avatarUrl;
  } else if (email) {
    // Check by email if Facebook provides it
    userResult = await pool.request()
      .input('Email', sql.NVarChar, email)
      .query('SELECT UserId, Email, Role, FullName, AvatarUrl, Provider, FacebookId FROM Users WHERE Email = @Email');

    if (userResult.recordset.length > 0) {
      // CASE 2: Email exists → link Facebook identity
      user = userResult.recordset[0];
      console.log(`[FacebookLogin] Linking Facebook identity to existing user: UserId=${user.UserId}`);

      await pool.request()
        .input('UserId', sql.Int, user.UserId)
        .input('FacebookId', sql.NVarChar, facebookId)
        .input('AvatarUrl', sql.NVarChar, avatarUrl || user.AvatarUrl || '')
        .input('LastLoginAt', sql.DateTime, new Date())
        .query(`UPDATE Users SET 
                FacebookId = @FacebookId,
                AvatarUrl = CASE WHEN AvatarUrl IS NULL OR AvatarUrl = '' THEN @AvatarUrl ELSE AvatarUrl END,
                LastLoginAt = @LastLoginAt,
                Provider = CASE WHEN Provider = 'email' OR Provider IS NULL THEN 'facebook' ELSE Provider END
                WHERE UserId = @UserId`);

      user.AvatarUrl = user.AvatarUrl || avatarUrl;
      user.FacebookId = facebookId;
    } else {
      // CASE 3: New user
      isNewUser = true;
      console.log(`[FacebookLogin] Creating new user: email=${email}`);

      const insertResult = await pool.request()
        .input('Email', sql.NVarChar, email)
        .input('FullName', sql.NVarChar, fullName || email.split('@')[0])
        .input('Role', sql.NVarChar, 'User')
        .input('AvatarUrl', sql.NVarChar, avatarUrl || '')
        .input('FacebookId', sql.NVarChar, facebookId)
        .input('Provider', sql.NVarChar, 'facebook')
        .input('LastLoginAt', sql.DateTime, new Date())
        .query(`INSERT INTO Users (Email, FullName, Role, AvatarUrl, FacebookId, Provider, LastLoginAt) 
                OUTPUT INSERTED.* 
                VALUES (@Email, @FullName, @Role, @AvatarUrl, @FacebookId, @Provider, @LastLoginAt)`);

      user = insertResult.recordset[0];
    }
  } else {
    // Facebook didn't provide email — create with placeholder
    isNewUser = true;
    const placeholderEmail = `fb_${facebookId}@facebook.homematch.local`;
    console.log(`[FacebookLogin] Creating new user without email: facebookId=${facebookId}`);

    const insertResult = await pool.request()
      .input('Email', sql.NVarChar, placeholderEmail)
      .input('FullName', sql.NVarChar, fullName || `Facebook User`)
      .input('Role', sql.NVarChar, 'User')
      .input('AvatarUrl', sql.NVarChar, avatarUrl || '')
      .input('FacebookId', sql.NVarChar, facebookId)
      .input('Provider', sql.NVarChar, 'facebook')
      .input('LastLoginAt', sql.DateTime, new Date())
      .query(`INSERT INTO Users (Email, FullName, Role, AvatarUrl, FacebookId, Provider, LastLoginAt) 
              OUTPUT INSERTED.* 
              VALUES (@Email, @FullName, @Role, @AvatarUrl, @FacebookId, @Provider, @LastLoginAt)`);

    user = insertResult.recordset[0];
  }

  // ---- STEP 4: Generate HomeMatch session ----
  const token = generateToken(user);

  return {
    user: formatUserResponse(user),
    token,
    isNewUser,
  };
};

module.exports = {
  registerUser,
  loginUser,
  googleLogin,
  facebookLogin,
};
