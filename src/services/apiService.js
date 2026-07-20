import toast from 'react-hot-toast';
import config from '../config';

class ApiService {
  constructor() {
    this.baseURL = config.API_URL;
    this.timeout = 120000;
  }

  getAuthToken() {
    try {
      const token = localStorage.getItem('TharBnk_token');
      return token;
    } catch (error) {
      console.error('Error getting auth token:', error);
      return null;
    }
  }

  saveAuthTokens(accessToken) {
    try {
      localStorage.setItem('TharBnk_token', accessToken);
    } catch (error) {
      console.error('Error saving auth tokens:', error);
    }
  }

  removeAuthTokens() {
    try {
      localStorage.removeItem('TharBnk_token');
      localStorage.removeItem('TharBnk_user');
    } catch (error) {
      console.error('Error removing auth tokens:', error);
    }
  }

  getDeviceHeaders() {
    // Generate a persistent device ID for the web browser
    let deviceId = localStorage.getItem('deviceId');
    if (!deviceId) {
      deviceId = 'WEB-' + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
      localStorage.setItem('deviceId', deviceId);
    }

    return {
      'x-device-id': deviceId,
      'x-device-model': navigator.userAgent || 'Web Browser',
      'x-device-os': navigator.platform || 'Unknown',
      'x-device-app-version': '1.0.0', // Web version
      // IP is usually extracted on the backend, but we can pass a placeholder if strictly required by IPay
      'x-device-ip': '127.0.0.1' 
    };
  }

  async makeRequest(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const token = this.getAuthToken();
    const deviceHeaders = this.getDeviceHeaders();

    const isFormData = options.body instanceof FormData;

    const defaultOptions = {
      timeout: this.timeout,
      headers: {
        Accept: 'application/json',
        ...deviceHeaders,
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
    };

    if (!isFormData && defaultOptions.headers) {
      defaultOptions.headers['Content-Type'] = 'application/json';
    }

    if (isFormData && defaultOptions.headers) {
      Object.keys(defaultOptions.headers).forEach(key => {
        if (key.toLowerCase() === 'content-type') {
          delete defaultOptions.headers[key];
        }
      });
    }

    const requestOptions = {
      ...defaultOptions,
      ...options,
      headers: defaultOptions.headers,
    };

    try {
      console.log(`🚀 API Request: ${options.method || 'GET'} ${url}`);

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), requestOptions.timeout);

      const fetchOptions = { ...requestOptions };
      fetchOptions.signal = options.signal || controller.signal;

      const response = await fetch(url, fetchOptions);

      clearTimeout(timeoutId);

      const responseText = await response.text();
      
      let responseData;
      try {
        responseData = JSON.parse(responseText);
      } catch (jsonError) {
        if (responseText.trim().startsWith('<')) {
          const err = new Error(`Server error. Status: ${response.status}.`);
          err.status = response.status;
          err.isHtmlError = true;
          throw err;
        }
        const err = new Error('Invalid JSON response from server');
        err.status = response.status;
        err.data = responseText;
        throw err;
      }

      if (!response.ok) {
        const err = new Error(responseData.message || 'Request failed');
        err.status = response.status;
        err.data = responseData;
        throw err;
      }

      return responseData;
    } catch (error) {
      console.error(`❌ API Error: ${endpoint}`, error);

      if (error.name === 'AbortError') {
        const err = new Error('Request timeout');
        err.status = 408;
        throw err;
      }

      if (error.status === 401 && token) {
        const errorCode = error.data?.code;
        const errorMessage = error.message?.toLowerCase() || '';

        const isTokenExpired =
          errorCode === 'AUTH_003' ||
          errorCode === 'TOKEN_EXPIRED' ||
          errorMessage.includes('token expired') ||
          errorMessage.includes('jwt expired');

        if (isTokenExpired) {
          console.log('🔐 Token expired, logging out...');
          this.removeAuthTokens();
          // Ideally trigger a context logout here or reload
          window.location.href = '/login';
        }

        if (errorCode === 'CASHBOOK_PENDING_APPROVAL') {
          setTimeout(() => {
            toast.dismiss();
            toast.info("Your cashbook register is pending admin approval.", { duration: 5000, id: 'cashbook_pending' });
          }, 50);
        } else if (errorCode === 'CASHBOOK_BLOCKED') {
          setTimeout(() => {
            toast.dismiss();
            toast((t) => (
              <div className="flex flex-col items-center">
                 <p className="font-bold text-gray-800 text-center mb-3">{error.message || 'Please update your cashbook register.'}</p>
                 <button 
                    onClick={() => {
                       toast.dismiss(t.id);
                       const dateParam = error.data?.oldestUnapprovedDate ? '?date=' + error.data.oldestUnapprovedDate : '';
                       window.location.href = '/merchant/cashbook' + dateParam;
                    }}
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg text-sm font-bold shadow-md hover:bg-blue-700 w-full"
                 >
                    Proceed to Cashbook
                 </button>
              </div>
            ), { duration: 10000, id: 'cashbook_blocked', icon: '⚠️' });
          }, 50);
        }
      }

      throw error;
    }
  }

  get(endpoint, params = {}, options = {}) {
    const queryString = new URLSearchParams(params).toString();
    const url = queryString ? `${endpoint}?${queryString}` : endpoint;
    return this.makeRequest(url, { method: 'GET', ...options });
  }

  post(endpoint, data = {}, options = {}) {
    const isFormData = data instanceof FormData;
    return this.makeRequest(endpoint, {
      method: 'POST',
      body: isFormData ? data : JSON.stringify(data),
      ...options,
    });
  }

  put(endpoint, data = {}) {
    const isFormData = data instanceof FormData;
    return this.makeRequest(endpoint, {
      method: 'PUT',
      body: isFormData ? data : JSON.stringify(data),
    });
  }

  delete(endpoint, data = {}) {
    return this.makeRequest(endpoint, {
      method: 'DELETE',
      body: JSON.stringify(data),
    });
  }
}

const apiService = new ApiService();
export default apiService;
