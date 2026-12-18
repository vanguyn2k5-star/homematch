import { startRegistration, startAuthentication } from '@simplewebauthn/browser';

const API_URL = 'http://localhost:5000/api/v1/auth';

export const authService = {
  async register(nameOrData, email, password, role = 'User') {
    try {
      let data = {};
      if (typeof nameOrData === 'object') {
        data = {
          fullName: nameOrData.fullName || nameOrData.name,
          email: nameOrData.email,
          password: nameOrData.password,
          phone: nameOrData.phone,
          role: nameOrData.role || 'User'
        };
      } else {
        data = { fullName: nameOrData, email, password, role };
      }

      const res = await fetch(`${API_URL}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      const resData = await res.json();
      if (!res.ok) throw new Error(resData.message || 'Lỗi đăng ký');
      
      return true;
    } catch (error) {
      if (error.message === 'Failed to fetch' || (error.message && error.message.includes('fetch'))) {
        console.warn("Backend API is down. Using mock register.");
        
        // Lấy danh sách email đã đăng ký giả lập
        const registeredEmailsStr = localStorage.getItem('hm_mock_registered_emails');
        let registeredEmails = [];
        if (registeredEmailsStr) {
          try {
            registeredEmails = JSON.parse(registeredEmailsStr);
          } catch (e) {}
        }
        
        // Kiểm tra trùng email
        if (registeredEmails.includes(email)) {
          throw new Error('Email hoặc số điện thoại này đã được đăng ký!');
        }
        
        // Thêm vào danh sách và lưu lại
        registeredEmails.push(email);
        localStorage.setItem('hm_mock_registered_emails', JSON.stringify(registeredEmails));
        
        // Lưu thông tin người dùng hiện tại
        localStorage.setItem('hm_mock_name', name);
        localStorage.setItem('hm_mock_email', email);
        return true;
      }
      throw error;
    }
  },

  async login(email, password) {
    try {
      const res = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const responseData = await res.json();
      if (!res.ok) throw new Error(responseData.message || 'Lỗi đăng nhập');
      
      // auth.controller.js trả về: { status: 'success', data: { user: {...}, token: '...' } }
      const { user, token } = responseData.data;
      
      localStorage.setItem('hm_token', token);
      return {
        user: {
          id: user.id || user.Id,
          name: user.FullName || user.email, 
          email: user.email || user.Email,
          role: user.Role || user.role
        },
        token: token
      };
    } catch (error) {
      if (error.message === 'Failed to fetch' || error.message.includes('fetch')) {
        console.warn("Backend API is down. Using mock login.");
        const mockToken = 'mock_token_' + Date.now();
        localStorage.setItem('hm_token', mockToken);
        
        // Lấy tên đã đăng ký từ localStorage nếu có
        const mockName = localStorage.getItem('hm_mock_name') || 'Nguyễn Văn An (Demo)';
        
        return {
          user: { id: 'demo123', name: mockName, email: email, role: 'User' },
          token: mockToken
        };
      }
      throw error;
    }
  },

  async googleLogin(idToken) {
    try {
      const res = await fetch(`${API_URL}/google`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: idToken })
      });
      const responseData = await res.json();
      if (!res.ok) throw new Error(responseData.message || 'Lỗi đăng nhập Google');
      
      const { user, token } = responseData.data;
      localStorage.setItem('hm_token', token);
      
      return {
        user: {
          id: user.id || user.Id,
          name: user.FullName || user.email, 
          email: user.email || user.Email,
          role: user.Role || user.role,
          avatar: user.Avatar || user.AvatarUrl,
          provider: 'google'
        },
        token: token
      };
    } catch (error) {
      if (error.message === 'Failed to fetch' || (error.message && error.message.includes('fetch'))) {
        throw new Error('Không thể kết nối đến máy chủ. Vui lòng thử lại sau.');
      }
      throw error;
    }
  },

  async facebookLogin(accessToken) {
    try {
      const res = await fetch(`${API_URL}/facebook`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: accessToken })
      });
      const responseData = await res.json();
      if (!res.ok) throw new Error(responseData.message || 'Lỗi đăng nhập Facebook');
      
      const { user, token } = responseData.data;
      localStorage.setItem('hm_token', token);
      
      return {
        user: {
          id: user.id || user.Id,
          name: user.FullName || user.email, 
          email: user.email || user.Email,
          role: user.Role || user.role,
          avatar: user.Avatar || user.AvatarUrl,
          provider: 'facebook'
        },
        token: token
      };
    } catch (error) {
      if (error.message === 'Failed to fetch' || (error.message && error.message.includes('fetch'))) {
        throw new Error('Không thể kết nối đến máy chủ. Vui lòng thử lại sau.');
      }
      throw error;
    }
  },

  // --- PASSKEY / WEBAUTHN REAL API ---
  async checkBiometricSupport() {
    if (!window.PublicKeyCredential) return false;
    try {
      return await window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
    } catch (e) {
      return false;
    }
  },

  async registerPasskey() {
    const token = localStorage.getItem('hm_token');
    if (!token) throw new Error('Vui lòng đăng nhập bằng mật khẩu trước!');

    // 1. Get options
    const res = await fetch(`${API_URL}/faceid/register-options`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const options = await res.json();
    
    // Auto-logout if token is expired
    if (res.status === 401) {
      this.logout();
      window.location.href = '/login';
      throw new Error('Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.');
    }
    
    if (!res.ok) throw new Error((options.message || 'Lỗi lấy cấu hình Face ID') + (options.error ? ': ' + options.error : ''));

    try {
      // 2. Scan face/fingerprint
      const attResp = await startRegistration(options);
      
      // 3. Verify on server
      const verifyRes = await fetch(`${API_URL}/faceid/register-verify`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(attResp)
      });
      const verifyData = await verifyRes.json();
      if (!verifyRes.ok || !verifyData.verified) {
        throw new Error((verifyData.message || 'Xác thực khuôn mặt thất bại') + (verifyData.error ? ': ' + verifyData.error : ''));
      }
      return true;
    } catch (err) {
      console.error(err);
      if (err.name === 'NotAllowedError' || err.code === 0) {
        throw new Error('Bạn đã hủy hoặc trình duyệt chặn Face ID');
      }
      throw new Error('Lỗi Face ID: ' + err.message);
    }
  },

  async loginWithPasskey() {
    try {
      // 1. Get login options (Username-less)
      const res = await fetch(`${API_URL}/faceid/login-options`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Lỗi khởi tạo đăng nhập bằng Passkey');

      // 2. Scan face/fingerprint
      const asseResp = await startAuthentication(data.options);
      
      // 3. Verify on server
      const verifyRes = await fetch(`${API_URL}/faceid/login-verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          body: asseResp, 
          originalChallenge: data.options.challenge 
        })
      });
      const verifyData = await verifyRes.json();
      
      if (!verifyRes.ok) {
        throw new Error(verifyData.message || 'Đăng nhập Passkey thất bại');
      }

      localStorage.setItem('hm_token', verifyData.token);
      return {
        user: {
          id: verifyData.user.id || verifyData.user.Id,
          name: verifyData.user.name || verifyData.user.FullName || verifyData.user.email,
          email: verifyData.user.email || verifyData.user.Email,
          role: verifyData.user.role || verifyData.user.Role,
          avatar: verifyData.user.avatar || verifyData.user.AvatarUrl
        },
        token: verifyData.token
      };
    } catch (err) {
      if (err.message === 'Failed to fetch' || (err.message && err.message.includes('fetch'))) {
        throw new Error('Không thể kết nối đến máy chủ.');
      }
      if (err.name === 'NotAllowedError' || err.code === 0) {
        throw new Error('CANCELLED');
      }
      throw new Error('Lỗi quét Face ID / Passkey: ' + err.message);
    }
  },

  async getPasskeys() {
    const token = localStorage.getItem('hm_token');
    if (!token) throw new Error('Vui lòng đăng nhập.');
    const res = await fetch(`${API_URL}/passkeys`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (!res.ok) throw new Error('Lỗi lấy danh sách Passkey');
    return await res.json();
  },

  async deletePasskey(id) {
    const token = localStorage.getItem('hm_token');
    if (!token) throw new Error('Vui lòng đăng nhập.');
    const res = await fetch(`${API_URL}/passkeys/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (!res.ok) throw new Error('Lỗi khi xóa Passkey');
    return true;
  },

  logout() {
    localStorage.removeItem('hm_token');
  }
};
