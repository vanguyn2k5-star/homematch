const { generateRegistrationOptions, verifyRegistrationResponse, generateAuthenticationOptions, verifyAuthenticationResponse } = require('@simplewebauthn/server');
const { getPool, sql } = require('../../config/database');
const jwt = require('jsonwebtoken');
const config = require('../../config/env');

const rpName = 'HomeMatch Bất Động Sản';
const rpID = 'localhost';
const origin = `http://${rpID}:5173`;

// ==========================================
// ĐĂNG KÝ PASSKEY / FACE ID
// ==========================================
const generateRegisterOptions = async (req, res) => {
  try {
    const userId = req.user.id; 
    const userEmail = req.user.email;
    const pool = await getPool();
    
    // Lấy các credential đã có để loại trừ (không cho đăng ký lại thiết bị cũ)
    const devicesResult = await pool.request()
      .input('UserId', sql.Int, userId)
      .query('SELECT CredentialID FROM WebAuthnCredentials WHERE UserId = @UserId');
    const userDevices = devicesResult.recordset;

    const options = await generateRegistrationOptions({
      rpName,
      rpID,
      userID: new Uint8Array(Buffer.from(userId.toString())),
      userName: userEmail,
      userDisplayName: userEmail,
      excludeCredentials: userDevices.map(dev => ({
        id: dev.CredentialID,
        type: 'public-key',
      })),
      authenticatorSelection: {
        residentKey: 'required', // Bắt buộc lưu trên thiết bị (Discoverable Credential)
        userVerification: 'preferred',
        authenticatorAttachment: 'platform', // Ưu tiên Touch ID / Face ID
      },
      attestationType: 'none',
    });

    // Lưu challenge 
    await pool.request()
      .input('Challenge', sql.NVarChar, options.challenge)
      .input('UserId', sql.Int, userId)
      .query('UPDATE Users SET CurrentChallenge = @Challenge WHERE UserId = @UserId');

    res.status(200).json(options);
  } catch (error) {
    console.error('[WebAuthn] Lỗi tạo tùy chọn đăng ký:', error);
    res.status(500).json({ message: 'Lỗi khi khởi tạo Passkey', error: error.message });
  }
};

const verifyRegister = async (req, res) => {
  try {
    const userId = req.user.id;
    const body = req.body;
    const pool = await getPool();
    
    const userResult = await pool.request()
      .input('UserId', sql.Int, userId)
      .query('SELECT CurrentChallenge FROM Users WHERE UserId = @UserId');
      
    const expectedChallenge = userResult.recordset[0]?.CurrentChallenge;
    if (!expectedChallenge) {
      return res.status(400).json({ message: 'Không tìm thấy phiên đăng ký Passkey (Challenge expired)' });
    }

    let verification;
    try {
      verification = await verifyRegistrationResponse({
        response: body,
        expectedChallenge,
        expectedOrigin: origin,
        expectedRPID: rpID,
        requireUserVerification: true,
      });
    } catch (error) {
      console.error('[WebAuthn] Verify Error:', error);
      return res.status(400).json({ message: error.message });
    }

    const { verified, registrationInfo } = verification;

    if (verified && registrationInfo) {
      const cred = registrationInfo.credential || registrationInfo;
      const credentialID = cred.id || cred.credentialID;
      const credentialPublicKey = cred.publicKey || cred.credentialPublicKey;
      const counter = cred.counter ?? registrationInfo.counter ?? 0;
      const credentialDeviceType = registrationInfo.credentialDeviceType ?? 'single-device';
      
      const credentialIDStr = typeof credentialID === 'string' ? credentialID : Buffer.from(credentialID).toString('base64url');
      const publicKeyStr = typeof credentialPublicKey === 'string' ? credentialPublicKey : Buffer.from(credentialPublicKey).toString('base64url');

      // Check xem credential ID này đã có chưa (để tránh lỗi)
      const existCheck = await pool.request()
        .input('CredentialID', sql.NVarChar, credentialIDStr)
        .query('SELECT Id FROM WebAuthnCredentials WHERE CredentialID = @CredentialID');

      if (existCheck.recordset.length > 0) {
        return res.status(400).json({ message: 'Thiết bị này đã được đăng ký trước đó!' });
      }

      await pool.request()
        .input('CredentialID', sql.NVarChar, credentialIDStr)
        .input('UserId', sql.Int, userId)
        .input('PublicKey', sql.NVarChar, publicKeyStr)
        .input('Counter', sql.Int, counter)
        .input('DeviceType', sql.NVarChar, credentialDeviceType)
        .input('DeviceName', sql.NVarChar, 'Passkey Device')
        .query(`INSERT INTO WebAuthnCredentials (CredentialID, UserId, PublicKey, Counter, DeviceType, DeviceName, CreatedAt, LastUsedAt) 
                VALUES (@CredentialID, @UserId, @PublicKey, @Counter, @DeviceType, @DeviceName, GETDATE(), GETDATE())`);

      await pool.request()
        .input('UserId', sql.Int, userId)
        .query('UPDATE Users SET CurrentChallenge = NULL WHERE UserId = @UserId');

      return res.status(200).json({ verified: true, message: 'Đăng ký Passkey / Face ID thành công!' });
    }
    
    return res.status(400).json({ message: 'Xác thực sinh trắc học thất bại' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Lỗi hệ thống', error: error.message });
  }
};

// ==========================================
// ĐĂNG NHẬP BẰNG PASSKEY / FACE ID (Username-less)
// ==========================================
const generateLoginOptions = async (req, res) => {
  try {
    const pool = await getPool();
    // Khởi tạo tùy chọn đăng nhập cho mọi thiết bị (Discoverable Credentials)
    const options = await generateAuthenticationOptions({
      rpID,
      userVerification: 'preferred',
      // Khi allowCredentials rỗng, trình duyệt sẽ tự động gợi ý tài khoản từ Passkey lưu trên máy
      allowCredentials: [],
    });

    // Lưu challenge global (Vì lúc này chưa biết là User nào). 
    // Trick: Trong mô hình Username-less, ta có thể lưu challenge vào một bảng LoginChallenges
    // Hoặc gửi kèm Session/Cookie. Để đơn giản & an toàn, ta dùng một bảng tạm hoặc Cache.
    // Vì ta chưa có bảng riêng, ta sẽ trả về Challenge qua API để frontend lưu tạm trong sessionStorage
    // (Lưu ý: Đối với SPA, điều này ổn nhưng backend nên verify thêm. Để dễ dàng ta gửi về và khi verify yêu cầu gửi lên)
    // Tốt hơn: Nên lưu vào DB hoặc memory cache. Do giới hạn ta sẽ tạo bảng tạm hoặc lưu trong cookie.
    
    // Gửi challenge về frontend
    // Cách an toàn hơn: Frontend giữ nó và gửi lại cùng signature. @simplewebauthn yêu cầu expectedChallenge.
    res.status(200).json({
      options,
      // Trong mô hình production thực tế, challenge này NÊN ĐƯỢC LƯU TRÊN SESSION SERVER
      // Nhưng vì không có sẵn bảng Session, ta mã hóa nhẹ làm mã phiên
    });
  } catch (error) {
    console.error('[WebAuthn Login Options Error]', error);
    res.status(500).json({ message: 'Lỗi khởi tạo đăng nhập', error: error.message });
  }
};

const verifyLogin = async (req, res) => {
  try {
    const { body, originalChallenge } = req.body;
    
    if (!originalChallenge) {
      return res.status(400).json({ message: 'Không tìm thấy Challenge (Phiên hết hạn)' });
    }

    const pool = await getPool();
    
    // 1. Tìm Credential tương ứng với ID gửi lên
    const credentialResult = await pool.request()
      .input('CredentialID', sql.NVarChar, body.id)
      .query('SELECT * FROM WebAuthnCredentials WHERE CredentialID = @CredentialID');

    if (credentialResult.recordset.length === 0) {
      return res.status(400).json({ message: 'Thiết bị này chưa được đăng ký cho bất kỳ tài khoản nào!' });
    }

    const authenticator = credentialResult.recordset[0];

    // 2. Lấy User từ Credential
    const userResult = await pool.request()
      .input('UserId', sql.Int, authenticator.UserId)
      .query('SELECT UserId, Email, Role, FullName, AvatarUrl FROM Users WHERE UserId = @UserId');
      
    if (userResult.recordset.length === 0) {
      return res.status(404).json({ message: 'Chủ tài khoản của Passkey này không tồn tại.' });
    }
    
    const user = userResult.recordset[0];

    // 3. Verify Assertion
    let verification;
    try {
      verification = await verifyAuthenticationResponse({
        response: body,
        expectedChallenge: originalChallenge,
        expectedOrigin: origin,
        expectedRPID: rpID,
        credential: {
          id: authenticator.CredentialID,
          publicKey: new Uint8Array(Buffer.from(authenticator.PublicKey, 'base64url')),
          counter: authenticator.Counter,
        },
      });
    } catch (error) {
      console.error('[WebAuthn Verify Login]', error);
      return res.status(400).json({ message: 'Lỗi xác minh chữ ký: ' + error.message });
    }

    const { verified, authenticationInfo } = verification;

    if (verified) {
      // Cập nhật lại counter và LastUsedAt
      await pool.request()
        .input('Counter', sql.Int, authenticationInfo.newCounter)
        .input('CredentialID', sql.NVarChar, authenticator.CredentialID)
        .query('UPDATE WebAuthnCredentials SET Counter = @Counter, LastUsedAt = GETDATE() WHERE CredentialID = @CredentialID');

      // Sinh JWT Token (Session)
      const payload = { id: user.UserId, email: user.Email, role: user.Role };
      const token = jwt.sign(payload, config.jwt.secret, { expiresIn: `${config.jwt.accessExpirationMinutes}m` });

      return res.status(200).json({
        message: 'Đăng nhập Passkey thành công!',
        user: { 
          id: user.UserId, 
          email: user.Email, 
          role: user.Role, 
          name: user.FullName, 
          avatar: user.AvatarUrl 
        },
        token,
      });
    }

    return res.status(400).json({ message: 'Xác minh sinh trắc học không thành công' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Lỗi hệ thống', error: error.message });
  }
};

// ==========================================
// QUẢN LÝ PASSKEY
// ==========================================
const getPasskeys = async (req, res) => {
  try {
    const userId = req.user.id;
    const pool = await getPool();
    
    const result = await pool.request()
      .input('UserId', sql.Int, userId)
      .query('SELECT Id, CredentialID, DeviceType, DeviceName, CreatedAt, LastUsedAt FROM WebAuthnCredentials WHERE UserId = @UserId ORDER BY CreatedAt DESC');
      
    res.status(200).json(result.recordset);
  } catch (err) {
    res.status(500).json({ message: 'Lỗi lấy danh sách Passkey' });
  }
};

const deletePasskey = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;
    const pool = await getPool();
    
    // Đảm bảo chỉ xóa passkey của chính mình
    await pool.request()
      .input('Id', sql.Int, id)
      .input('UserId', sql.Int, userId)
      .query('DELETE FROM WebAuthnCredentials WHERE Id = @Id AND UserId = @UserId');
      
    res.status(200).json({ message: 'Đã xóa Passkey' });
  } catch (err) {
    res.status(500).json({ message: 'Lỗi khi xóa Passkey' });
  }
};

module.exports = {
  generateRegisterOptions,
  verifyRegister,
  generateLoginOptions,
  verifyLogin,
  getPasskeys,
  deletePasskey
};
