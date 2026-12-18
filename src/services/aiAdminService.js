const API_URL = 'http://localhost:5000/api/v1/ai';

const getHeaders = () => {
  const token = localStorage.getItem('hm_token');
  return {
    'Content-Type': 'application/json',
    'Authorization': token ? `Bearer ${token}` : ''
  };
};

export const aiAdminService = {
  async getAiAdminStats() {
    const res = await fetch(`${API_URL}/admin/stats`, {
      headers: getHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi tải thống kê AI');
    return data.data;
  },

  async getAiPredictionsAdmin() {
    const res = await fetch(`${API_URL}/admin/predictions`, {
      headers: getHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi tải lịch sử dự đoán');
    return data.data;
  }
};
