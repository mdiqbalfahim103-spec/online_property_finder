const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

async function request(endpoint, options = {}) {
  const url = `${BASE_URL}${endpoint}`;
  const method = (options.method || 'GET').toUpperCase();
  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    ...options.headers,
  };

  if (!['GET', 'HEAD', 'OPTIONS', 'TRACE'].includes(method)) {
    const csrfResponse = await fetch(`${BASE_URL}/csrf/`, {
      credentials: 'include',
      headers: { Accept: 'application/json' },
    });
    const csrfData = await csrfResponse.json().catch(() => null);

    if (!csrfResponse.ok || !csrfData?.csrfToken) {
      throw new Error(csrfData?.detail || 'Unable to obtain a CSRF token.');
    }

    headers['X-CSRFToken'] = csrfData.csrfToken;
  }

  const config = {
    ...options,
    method,
    credentials: 'include',
    headers,
  };

  const response = await fetch(url, config);
  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const errorMsg = data?.detail || data?.error || (typeof data === 'object' ? JSON.stringify(data) : 'Network request failed');
    throw new Error(errorMsg);
  }

  return data;
}

export const api = {
  // Auth
  register: (payload) => request('/register/', { method: 'POST', body: JSON.stringify(payload) }),
  login: (payload) => request('/login/', { method: 'POST', body: JSON.stringify(payload) }),
  logout: () => request('/logout/', { method: 'POST' }),
  getProfile: () => request('/profile/'),
  updateProfile: (payload) => request('/profile/', { method: 'PUT', body: JSON.stringify(payload) }),

  // Properties
  getProperties: (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.location) params.append('location', filters.location);
    if (filters.property_type) params.append('property_type', filters.property_type);
    if (filters.min_price) params.append('min_price', filters.min_price);
    if (filters.max_price) params.append('max_price', filters.max_price);
    const queryString = params.toString() ? `?${params.toString()}` : '';
    return request(`/properties/${queryString}`);
  },
  getProperty: (id) => request(`/properties/${id}/`),
  createProperty: (payload) => request('/properties/create/', { method: 'POST', body: JSON.stringify(payload) }),
  updateProperty: (id, payload) => request(`/properties/${id}/update/`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteProperty: (id) => request(`/properties/${id}/delete/`, { method: 'DELETE' }),

  // Tenants & Leases
  getTenants: () => request('/tenants/'),
  createTenant: (payload) => request('/tenants/', { method: 'POST', body: JSON.stringify(payload) }),
  getLeases: () => request('/leases/'),
  createLease: (payload) => request('/leases/', { method: 'POST', body: JSON.stringify(payload) }),

  // Payments
  getPayments: () => request('/payments/'),
  createPayment: (payload) => request('/payments/', { method: 'POST', body: JSON.stringify(payload) }),

  // Maintenance
  getMaintenance: () => request('/maintenance/'),
  createMaintenance: (payload) => request('/maintenance/', { method: 'POST', body: JSON.stringify(payload) }),
  updateMaintenanceStatus: (id, payload) => request(`/maintenance/${id}/`, { method: 'PUT', body: JSON.stringify(payload) }),

  // Dashboard & Reports
  getDashboard: () => request('/dashboard/'),
  getReports: () => request('/reports/'),

  // Blogs & Editorial
  getBlogs: (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.category && filters.category !== 'All') params.append('category', filters.category);
    if (filters.search) params.append('search', filters.search);
    const queryString = params.toString() ? `?${params.toString()}` : '';
    return request(`/blogs/${queryString}`);
  },
  getBlog: (id) => request(`/blogs/${id}/`),

  // Team
  getTeam: () => request('/team/'),
};
