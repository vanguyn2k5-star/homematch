const API_URL = 'http://localhost:5000/api/v1/areas';

const request = async (url) => {
  const response = await fetch(url);
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(payload.message || 'Không thể tải dữ liệu khu vực');
  return payload.data;
};

export const searchAreas = (query = '') => request(`${API_URL}?q=${encodeURIComponent(query)}`);
export const getAreaDetails = (slug, params = {}) => {
  const query = new URLSearchParams(params).toString();
  return request(`${API_URL}/${encodeURIComponent(slug)}${query ? `?${query}` : ''}`);
};
