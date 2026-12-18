const API_URL = 'http://localhost:5000/api/v1/architects';

const getHeaders = () => {
  const token = localStorage.getItem('hm_token');
  return {
    'Content-Type': 'application/json',
    'Authorization': token ? `Bearer ${token}` : ''
  };
};

export const architectService = {
  async getFollowedArchitects() {
    const res = await fetch(`${API_URL}/following`, {
      method: 'GET',
      headers: getHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Không thể tải danh sách kiến trúc sư đang theo dõi');
    return data;
  },

  async followArchitect(id) {
    const res = await fetch(`${API_URL}/${id}/follow`, {
      method: 'POST',
      headers: getHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Không thể theo dõi kiến trúc sư');
    return data;
  },

  async unfollowArchitect(id) {
    const res = await fetch(`${API_URL}/${id}/follow`, {
      method: 'DELETE',
      headers: getHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Không thể bỏ theo dõi kiến trúc sư');
    return data;
  },

  async getAllArchitectsAdmin(search = '', status = '', specialty = '') {
    const query = new URLSearchParams();
    if (search) query.append('search', search);
    if (status && status !== 'All') query.append('status', status);
    if (specialty && specialty !== 'All') query.append('specialty', specialty);
    
    const res = await fetch(`${API_URL}/admin/list?${query.toString()}`, {
      method: 'GET',
      headers: getHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi tải danh sách Kiến trúc sư');
    return data.data;
  },

  async getArchitectById(id) {
    const res = await fetch(`${API_URL}/${id}`, {
      method: 'GET',
      headers: getHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi lấy chi tiết Kiến trúc sư');
    return data.data;
  },

  async addArchitect(architectData) {
    const res = await fetch(`${API_URL}/admin`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(architectData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi thêm mới Kiến trúc sư');
    return data;
  },

  async updateArchitect(id, architectData) {
    const res = await fetch(`${API_URL}/admin/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(architectData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi cập nhật Kiến trúc sư');
    return data;
  },

  async changeArchitectStatusAdmin(id, status) {
    const res = await fetch(`${API_URL}/admin/${id}/status`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({ status })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi cập nhật trạng thái');
    return data;
  },

  async deleteArchitectAdmin(id) {
    const res = await fetch(`${API_URL}/admin/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi xóa Kiến trúc sư');
    return data;
  },

  async uploadAvatar(file) {
    const formData = new FormData();
    formData.append('images', file);
    const token = localStorage.getItem('hm_token');
    const res = await fetch(`http://localhost:5000/api/v1/upload/multiple?type=architect`, {
      method: 'POST',
      headers: {
        'Authorization': token ? `Bearer ${token}` : ''
      },
      body: formData
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi tải ảnh lên');
    return data.data && data.data.length > 0 ? data.data[0] : null;
  }
};
