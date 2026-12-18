const API_URL = 'http://localhost:5000/api/v1/lands';

const getHeaders = () => {
  const token = localStorage.getItem('hm_token');
  return {
    'Content-Type': 'application/json',
    'Authorization': token ? `Bearer ${token}` : ''
  };
};

export const landService = {
  async getAllLandsAdmin(search = '', type = '', approvalStatus = '') {
    const query = new URLSearchParams();
    if (search) query.append('search', search);
    if (type && type !== 'All') query.append('type', type);
    if (approvalStatus && approvalStatus !== 'All') query.append('approvalStatus', approvalStatus);
    
    const res = await fetch(`${API_URL}/admin/list?${query.toString()}`, {
      method: 'GET',
      headers: getHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi tải danh sách Đất đai');
    return data.data;
  },

  async addLand(landData) {
    const res = await fetch(`${API_URL}/admin`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(landData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi thêm đất đai');
    return data;
  },

  async changeLandStatusAdmin(id, status) {
    const res = await fetch(`${API_URL}/admin/${id}/status`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({ status })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi cập nhật trạng thái');
    return data;
  },

  async updateLand(id, landData) {
    const res = await fetch(`${API_URL}/admin/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(landData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi cập nhật đất đai');
    return data;
  },

  async deleteLandAdmin(id) {
    const res = await fetch(`${API_URL}/admin/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi xóa Đất đai');
    return data;
  },

  async uploadImages(files) {
    const formData = new FormData();
    for (let i = 0; i < files.length; i++) {
      formData.append('images', files[i]);
    }
    const token = localStorage.getItem('hm_token');
    const res = await fetch(`http://localhost:5000/api/v1/upload/multiple?type=land`, {
      method: 'POST',
      headers: {
        'Authorization': token ? `Bearer ${token}` : ''
      },
      body: formData
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi tải ảnh lên');
    return data.data;
  }
};
