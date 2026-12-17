import axios from 'axios';

const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 15000,
});

http.interceptors.response.use(
  (response) => response,
  (error) => {
    const data = error.response && error.response.data;
    let message;

    if (data && data.message) {
      message = data.message;
      if (Array.isArray(data.details) && data.details.length) {
        message += `: ${data.details.join(', ')}`;
      }
    } else if (error.code === 'ECONNABORTED') {
      message = 'The server took too long to respond';
    } else if (!error.response) {
      message = 'Cannot reach the server. Is the backend running?';
    } else {
      message = 'Something went wrong. Please try again.';
    }

    error.message = message;
    return Promise.reject(error);
  }
);

export default http;