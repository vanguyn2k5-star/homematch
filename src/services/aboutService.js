const API_URL = 'http://localhost:5000/api/v1/about';

const getHeaders = () => {
  return {
    'Content-Type': 'application/json'
  };
};

export const aboutService = {
  async getStats() {
    const res = await fetch(`${API_URL}/stats`, {
      method: 'GET',
      headers: getHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi tải thống kê');
    return data.data;
  }
};
