const API_URL = 'http://localhost:5000/api/v1/notifications';

const getHeaders = () => {
  const token = localStorage.getItem('hm_token');
  return {
    'Content-Type': 'application/json',
    'Authorization': token ? `Bearer ${token}` : ''
  };
};

export const notificationService = {
  async sendAdminNotification(title, message, targetType = 'All') {
    const res = await fetch(`${API_URL}/admin/send`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ title, message, targetType })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi gửi thông báo');
    return data;
  }
};
