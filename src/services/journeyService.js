const API_URL = 'http://localhost:5000/api/v1/journey';

export const getJourney = async ({ page = 1, pageSize = 20, type = '' } = {}) => {
  const token = localStorage.getItem('hm_token');
  if (!token) {
    const error = new Error('Vui lòng đăng nhập để xem hành trình của bạn');
    error.code = 'AUTH_REQUIRED';
    throw error;
  }

  const params = new URLSearchParams({ page: String(page), pageSize: String(pageSize) });
  if (type) params.set('type', type);
  const response = await fetch(`${API_URL}?${params.toString()}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(payload.message || 'Không thể tải hành trình của bạn');
    error.status = response.status;
    if (response.status === 401) {
      localStorage.removeItem('hm_token');
      error.code = 'AUTH_REQUIRED';
    }
    throw error;
  }
  return payload.data;
};
