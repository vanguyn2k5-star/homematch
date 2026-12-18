const API_URL = 'http://localhost:5000/api/v1/orders';

const getAuthToken = () => {
  return localStorage.getItem('hm_token');
};

const getHeaders = () => {
  const token = getAuthToken();
  return {
    'Content-Type': 'application/json',
    'Authorization': token ? `Bearer ${token}` : ''
  };
};

// ================= USER METHODS =================
export const checkoutOrder = async (checkoutData) => {
  const res = await fetch(`${API_URL}/checkout`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(checkoutData)
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || 'Lỗi khi tạo đơn hàng');
  }

  return data.data;
};

export const getMyOrders = async () => {
  const res = await fetch(`${API_URL}/my-orders`, {
    method: 'GET',
    headers: getHeaders()
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || 'Lỗi khi tải danh sách đơn hàng');
  }

  return data.data;
};

export const getOrderById = async (orderId) => {
  const res = await fetch(`${API_URL}/${orderId}`, {
    method: 'GET',
    headers: getHeaders()
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || 'Lỗi khi tải chi tiết đơn hàng');
  }

  return data.data;
};

export const payOrder = async (orderId) => {
  const res = await fetch(`${API_URL}/${orderId}/pay`, {
    method: 'POST',
    headers: getHeaders()
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || 'Thanh toán thất bại');
  }

  return data.data;
};

export const cancelOrder = async (orderId, reason) => {
  const res = await fetch(`${API_URL}/${orderId}/cancel`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ reason })
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || 'Hủy đơn hàng thất bại');
  }

  return data.data;
};

export const verifyPayment = async (orderId) => {
  const res = await fetch(`${API_URL}/${orderId}/verify-payment`, {
    method: 'GET',
    headers: getHeaders()
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || 'Không thể xác minh trạng thái thanh toán');
  }

  return data.data;
};

export const validateVoucher = async (code, totalAmount) => {
  const res = await fetch(`${API_URL}/validate-voucher`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ code, totalAmount })
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || 'Mã giảm giá không hợp lệ');
  }

  return data.data;
};

// ================= ADMIN METHODS =================
export const getOrderStats = async () => {
  const res = await fetch(`${API_URL}/admin/stats`, {
    method: 'GET',
    headers: getHeaders()
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || 'Lỗi tải thống kê đơn hàng');
  }

  const data = await res.json();
  return data.data;
};

export const getAllOrdersAdmin = async (search = '', status = '', page = 1, limit = 20) => {
  const query = new URLSearchParams();
  if (search) query.append('search', search);
  if (status && status !== 'All') query.append('status', status);
  if (page) query.append('page', page);
  if (limit) query.append('limit', limit);

  const res = await fetch(`${API_URL}/admin/list?${query.toString()}`, {
    method: 'GET',
    headers: getHeaders()
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || 'Lỗi tải danh sách đơn hàng');
  }

  const data = await res.json();
  return {
    orders: data.data || [],
    pagination: data.pagination || { total: 0, page: 1, limit: 20, totalPages: 1 }
  };
};

export const getOrderByIdAdmin = async (id) => {
  const res = await fetch(`${API_URL}/admin/${id}`, {
    method: 'GET',
    headers: getHeaders()
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || 'Lỗi tải chi tiết đơn hàng');
  }

  const data = await res.json();
  return data.data;
};

export const changeOrderStatusAdmin = async (id, status, notes = '') => {
  const res = await fetch(`${API_URL}/admin/${id}/status`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify({ status, notes })
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || 'Lỗi cập nhật trạng thái');
  }

  const data = await res.json();
  return data;
};

export const addOrderNote = async (id, notes) => {
  const res = await fetch(`${API_URL}/admin/${id}/notes`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ notes })
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || 'Lỗi thêm ghi chú');
  }

  const data = await res.json();
  return data;
};

export const deleteOrderAdmin = async (id) => {
  const res = await fetch(`${API_URL}/admin/${id}`, {
    method: 'DELETE',
    headers: getHeaders()
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || 'Lỗi xóa đơn hàng');
  }

  const data = await res.json();
  return data;
};
