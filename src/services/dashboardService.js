const API_URL = 'http://localhost:5000/api/v1/dashboard';

const getHeaders = () => {
  const token = localStorage.getItem('hm_token');
  return {
    'Content-Type': 'application/json',
    'Authorization': token ? `Bearer ${token}` : ''
  };
};

export const dashboardService = {
  async getDashboardStats() {
    const res = await fetch(`${API_URL}/admin/stats`, {
      method: 'GET',
      headers: getHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi tải thống kê');
    return data.data;
  },
  async getAdvancedReports() {
    const res = await fetch(`${API_URL}/admin/reports`, {
      method: 'GET',
      headers: getHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi tải báo cáo');
    return data.data;
  }
};
