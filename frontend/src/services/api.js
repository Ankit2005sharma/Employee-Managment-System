const API_BASE_URL = 'http://localhost:8080/api/v1';

const extractErrorMessage = (errorData, response) => {
  if (!errorData) {
    return `Error ${response.status}: ${response.statusText || 'Request failed'}`;
  }
  if (typeof errorData === 'string') {
    return errorData;
  }
  if (errorData.message) {
    return errorData.message;
  }
  if (errorData.errors && typeof errorData.errors === 'object') {
    return Object.values(errorData.errors).join(', ');
  }
  const values = Object.values(errorData).filter((v) => typeof v === 'string');
  if (values.length > 0) {
    return values.join(', ');
  }
  return `Error ${response.status}: ${response.statusText || 'Request failed'}`;
};

export const fetchApi = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;

  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  try {
    const response = await fetch(url, { ...options, headers });

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw new Error(extractErrorMessage(errorData, response));
    }

    if (response.status === 204) {
      return null;
    }

    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      return await response.json();
    }

    return await response.text();
  } catch (error) {
    console.error(`[API Error] ${endpoint}:`, error);
    throw error;
  }
};
