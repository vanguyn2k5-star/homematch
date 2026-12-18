const API_URL = 'http://localhost:5000/api/v1/settings';

const getHeaders = () => {
  const token = localStorage.getItem('hm_token');
  return {
    'Content-Type': 'application/json',
    'Authorization': token ? `Bearer ${token}` : ''
  };
};

export const settingService = {
  async getSettings() {
    const res = await fetch(`${API_URL}`, {
      method: 'GET',
      headers: getHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi tải cài đặt');
    return data.data;
  },
  
  async updateSettings(settingsData) {
    const res = await fetch(`${API_URL}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(settingsData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi lưu cài đặt');
    return data.message;
  }
};
