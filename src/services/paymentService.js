const API_URL = 'http://localhost:5000/api/v1/payments';

const getHeaders = () => {
  const token = localStorage.getItem('hm_token');
  return {
    'Content-Type': 'application/json',
    'Authorization': token ? `Bearer ${token}` : ''
  };
};

export const paymentService = {
  async getPaymentStats() {
    const res = await fetch(`${API_URL}/admin/stats`, {
      method: 'GET',
      headers: getHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi tải thống kê thanh toán');
    return data.data;
  },

  async getAllPaymentsAdmin(search = '', status = '', method = '', page = 1, limit = 20) {
    const query = new URLSearchParams();
    if (search) query.append('search', search);
    if (status && status !== 'All') query.append('status', status);
    if (method && method !== 'All') query.append('method', method);
    if (page) query.append('page', page);
    if (limit) query.append('limit', limit);
    
    const res = await fetch(`${API_URL}/admin/list?${query.toString()}`, {
      method: 'GET',
      headers: getHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi tải danh sách thanh toán');
    return {
      payments: data.data || [],
      pagination: data.pagination || { total: 0, page: 1, limit: 20, totalPages: 1 }
    };
  },

  async getPaymentByIdAdmin(id) {
    const res = await fetch(`${API_URL}/admin/${id}`, {
      method: 'GET',
      headers: getHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi tải chi tiết giao dịch');
    return data.data;
  },

  async changePaymentStatusAdmin(id, status) {
    const res = await fetch(`${API_URL}/admin/${id}/status`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({ status })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi cập nhật trạng thái');
    return data;
  },

  async refundPaymentAdmin(id, reason = '') {
    const res = await fetch(`${API_URL}/admin/${id}/refund`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ reason })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi hoàn tiền giao dịch');
    return data;
  },

  async exportPaymentsAdmin(search = '', status = '', method = '') {
    const query = new URLSearchParams();
    if (search) query.append('search', search);
    if (status && status !== 'All') query.append('status', status);
    if (method && method !== 'All') query.append('method', method);
    
    const res = await fetch(`${API_URL}/admin/export?${query.toString()}`, {
      method: 'GET',
      headers: getHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Lỗi xuất dữ liệu thanh toán');
    return data.data;
  }
};
