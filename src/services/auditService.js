const API_URL = 'http://localhost:5000/api/v1/audit';

const getHeaders = () => {
  const token = localStorage.getItem('hm_token');
  return {
    'Content-Type': 'application/json',
    'Authorization': token ? `Bearer ${token}` : ''
  };
};

export const auditService = {
  async getAuditLogs() {
    const res = await fetch(`${API_URL}`, {
      method: 'GET',
      headers: getHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi tải lịch sử hệ thống');
    return data.data;
  }
};
