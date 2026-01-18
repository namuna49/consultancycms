import { useState, useCallback } from 'react';
import axios from 'axios';

// Create axios instance with base config
const api = axios.create({
  baseURL: 'YOUR_BASE_API_URL', // Replace with your API base URL
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor for auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token'); // Or your auth method
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

const useApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const get = useCallback(async (endpoint, config = {}) => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get(endpoint, config);
      return response.data;
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const post = useCallback(async (endpoint, data, config = {}) => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.post(endpoint, data, config);
      return response.data;
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const put = useCallback(async (endpoint, data, config = {}) => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.put(endpoint, data, config);
      return response.data;
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const patch = useCallback(async (endpoint, data, config = {}) => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.patch(endpoint, data, config);
      return response.data;
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const del = useCallback(async (endpoint, config = {}) => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.delete(endpoint, config);
      return response.data;
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const uploadFile = useCallback(async (endpoint, file, fieldName = 'image') => {
    try {
      setLoading(true);
      setError(null);
      const formData = new FormData();
      formData.append(fieldName, file);
      
      const response = await api.post(endpoint, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const resetError = useCallback(() => {
    setError(null);
  }, []);

  return {
    get,
    post,
    put,
    patch,
    delete: del,
    uploadFile,
    loading,
    error,
    resetError,
  };
};

export default useApi;