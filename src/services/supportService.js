const API_URL = 'http://localhost:5000/api/v1/support';

const getHeaders = () => {
  const token = localStorage.getItem('hm_token');
  return {
    'Content-Type': 'application/json',
    'Authorization': token ? `Bearer ${token}` : ''
  };
};

export const supportService = {
  async getAllTicketsAdmin(search = '', status = '') {
    const query = new URLSearchParams();
    if (search) query.append('search', search);
    if (status && status !== 'All') query.append('status', status);
    
    const res = await fetch(`${API_URL}/admin/list?${query.toString()}`, {
      method: 'GET',
      headers: getHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi tải danh sách yêu cầu hỗ trợ');
    return data.data;
  },

  async changeTicketStatusAdmin(id, status) {
    const res = await fetch(`${API_URL}/admin/${id}/status`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({ status })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi cập nhật trạng thái');
    return data;
  },

  async replyToTicket(id, replyContent) {
    const res = await fetch(`${API_URL}/admin/${id}/reply`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ replyContent })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi gửi phản hồi');
    return data;
  }
};
