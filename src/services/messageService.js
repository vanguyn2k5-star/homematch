const API_URL = 'http://localhost:5000/api/v1/messages';

const getHeaders = () => {
  const token = localStorage.getItem('hm_token');
  return {
    'Content-Type': 'application/json',
    'Authorization': token ? `Bearer ${token}` : ''
  };
};

export const messageService = {
  async getConversations() {
    const res = await fetch(`${API_URL}/conversations`, {
      method: 'GET',
      headers: getHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi tải danh sách hội thoại');
    return data.data;
  },

  async getMessagesWithUser(partnerId) {
    const res = await fetch(`${API_URL}/${partnerId}`, {
      method: 'GET',
      headers: getHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi tải tin nhắn');
    return data.data;
  },

  async sendMessage(receiverId, content) {
    const res = await fetch(`${API_URL}/`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ receiverId, content })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi gửi tin nhắn');
    return data.data;
  }
};
