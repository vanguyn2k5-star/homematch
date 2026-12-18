const API_URL = 'http://localhost:5000/api/v1/designs';

const getHeaders = () => {
  const token = localStorage.getItem('hm_token');
  return {
    'Content-Type': 'application/json',
    'Authorization': token ? `Bearer ${token}` : ''
  };
};

export const designService = {
  async getAllDesignsAdmin(search = '', style = '', approvalStatus = '', category = '') {
    const query = new URLSearchParams();
    if (search) query.append('search', search);
    if (style && style !== 'All') query.append('style', style);
    if (category && category !== 'All') query.append('category', category);
    if (approvalStatus && approvalStatus !== 'All') query.append('approvalStatus', approvalStatus);
    
    const res = await fetch(`${API_URL}/admin/list?${query.toString()}`, {
      method: 'GET',
      headers: getHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi tải danh sách Thiết kế');
    return data.data;
  },

  async getDesignById(id) {
    const res = await fetch(`${API_URL}/${id}`, {
      method: 'GET',
      headers: getHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi lấy thông tin thiết kế');
    return data.data;
  },

  async addDesign(designData) {
    const res = await fetch(`${API_URL}/admin`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(designData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi thêm thiết kế mới');
    return data;
  },

  async updateDesign(id, designData) {
    const res = await fetch(`${API_URL}/admin/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(designData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi cập nhật thiết kế');
    return data;
  },

  async changeDesignStatusAdmin(id, status) {
    const res = await fetch(`${API_URL}/admin/${id}/status`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({ status })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi cập nhật trạng thái');
    return data;
  },

  async deleteDesignAdmin(id) {
    const res = await fetch(`${API_URL}/admin/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi xóa thiết kế');
    return data;
  },

  async uploadImages(files, type = 'design') {
    const formData = new FormData();
    for (let i = 0; i < files.length; i++) {
      formData.append('images', files[i]);
    }
    const token = localStorage.getItem('hm_token');
    const res = await fetch(`http://localhost:5000/api/v1/upload/multiple?type=${type}`, {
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
