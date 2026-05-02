import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for logging
api.interceptors.request.use(
  (config) => {
    console.log(`[API Request] ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('[API Request Error]', error);
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    console.log(`[API Response] ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('[API Response Error]', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// API Methods
export const analyzeGitRepository = async (gitUrl, branch = 'main', projectName = '', includeLlmAnalysis = true) => {
  const response = await api.post('/analyze/git', {
    gitUrl,
    branch,
    projectName,
    includeLlmAnalysis
  });
  return response.data;
};

export const analyzeRawCode = async (code, fileName = 'code.java', projectName = '', includeLlmAnalysis = true) => {
  const response = await api.post('/analyze/raw', {
    code,
    fileName,
    projectName,
    includeLlmAnalysis
  });
  return response.data;
};

export const analyzeUpload = async (file, projectName = '', includeLlmAnalysis = true) => {
  const formData = new FormData();
  formData.append('file', file);
  if (projectName) formData.append('projectName', projectName);
  formData.append('includeLlmAnalysis', includeLlmAnalysis);
  
  const response = await api.post('/analyze/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export const getJobStatus = async (jobId) => {
  const response = await api.get(`/analyze/status/${jobId}`);
  return response.data;
};

export const getAnalysisResult = async (jobId) => {
  const response = await api.get(`/analyze/result/${jobId}`);
  return response.data;
};

export const cancelJob = async (jobId) => {
  const response = await api.post(`/analyze/cancel/${jobId}`);
  return response.data;
};

// Health check
export const healthCheck = async () => {
  try {
    const response = await api.get('/health');
    return response.data;
  } catch (error) {
    return { status: 'DOWN', error: error.message };
  }
};

export default api;

// Made with Bob
