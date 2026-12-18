const API_URL = 'http://localhost:5000/api/v1/articles';

const getAuthToken = () => localStorage.getItem('hm_token');

const getHeaders = () => {
  const token = getAuthToken();
  return {
    'Content-Type': 'application/json',
    'Authorization': token ? `Bearer ${token}` : ''
  };
};

export const articleService = {
  async getAllArticles(category = '', search = '') {
    const query = new URLSearchParams();
    if (category) query.append('category', category);
    if (search) query.append('search', search);

    const res = await fetch(`${API_URL}?${query.toString()}`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi tải danh sách bài viết');
    return data.data;
  },

  async getArticleById(id) {
    const res = await fetch(`${API_URL}/${id}`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi tải bài viết');
    return data.data;
  },

  async getAllArticlesAdmin(search = '', status = '', category = '') {
    const query = new URLSearchParams();
    if (search) query.append('search', search);
    if (status && status !== 'All') query.append('status', status);
    if (category && category !== 'All') query.append('category', category);

    const res = await fetch(`${API_URL}/admin/list?${query.toString()}`, {
      headers: getHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi tải danh sách quản trị');
    return data.data;
  },

  async createArticleAdmin(articleData) {
    const res = await fetch(`${API_URL}/admin`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(articleData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi tạo bài viết');
    return data.data;
  },

  async updateArticleAdmin(id, articleData) {
    const res = await fetch(`${API_URL}/admin/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(articleData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi cập nhật bài viết');
    return data;
  },

  async changeArticleStatusAdmin(id, status) {
    const res = await fetch(`${API_URL}/admin/${id}/status`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({ status })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi cập nhật trạng thái');
    return data;
  },

  async deleteArticleAdmin(id) {
    const res = await fetch(`${API_URL}/admin/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi xóa bài viết');
    return data;
  }
};
