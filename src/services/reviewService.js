const API_URL = 'http://localhost:5000/api/v1/reviews';

const getHeaders = () => {
  const token = localStorage.getItem('hm_token');
  return {
    'Content-Type': 'application/json',
    'Authorization': token ? `Bearer ${token}` : ''
  };
};

export const reviewService = {
  async getAllReviewsAdmin(search = '') {
    const query = new URLSearchParams();
    if (search) query.append('search', search);
    
    const res = await fetch(`${API_URL}/admin/list?${query.toString()}`, {
      method: 'GET',
      headers: getHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi tải danh sách đánh giá');
    return data.data;
  },

  async deleteReviewAdmin(id) {
    const res = await fetch(`${API_URL}/admin/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi xóa đánh giá');
    return data;
  }
};
