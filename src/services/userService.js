const API_URL = 'http://localhost:5000/api/v1/users';

const getHeaders = () => {
  const token = localStorage.getItem('hm_token');
  return {
    'Content-Type': 'application/json',
    'Authorization': token ? `Bearer ${token}` : ''
  };
};

export const userService = {
  async getProfile() {
    const res = await fetch(`${API_URL}/profile`, {
      method: 'GET',
      headers: getHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi lấy thông tin hồ sơ');
    return data.data;
  },

  async updateProfile(profileData) {
    const res = await fetch(`${API_URL}/profile`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(profileData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi cập nhật hồ sơ');
    return data.data;
  },

  async changePassword(currentPassword, newPassword) {
    const res = await fetch(`${API_URL}/profile/password`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({ currentPassword, newPassword })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi đổi mật khẩu');
    return data;
  },

  async uploadAvatar(avatarBase64) {
    const res = await fetch(`${API_URL}/profile/avatar`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ avatarBase64 })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi tải lên ảnh đại diện');
    return data.data;
  },

  async deleteAccount(password) {
    const res = await fetch(`${API_URL}/profile`, {
      method: 'DELETE',
      headers: getHeaders(),
      body: JSON.stringify({ password })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi xóa tài khoản');
    return data;
  },

  // ================= ADMIN METHODS =================
  async getAllUsersAdmin(search = '', role = '', status = '') {
    const query = new URLSearchParams();
    if (search) query.append('search', search);
    if (role && role !== 'All') query.append('role', role);
    if (status && status !== 'All') query.append('status', status);
    
    const res = await fetch(`${API_URL}/admin?${query.toString()}`, {
      method: 'GET',
      headers: getHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi tải danh sách người dùng');
    return data.data; // array of users
  },

  async changeUserStatusAdmin(id, status) {
    const res = await fetch(`${API_URL}/admin/${id}/status`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({ status })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi cập nhật trạng thái');
    return data;
  },

  async deleteUserAdmin(id) {
    const res = await fetch(`${API_URL}/admin/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi xóa người dùng');
    return data;
  }
};
