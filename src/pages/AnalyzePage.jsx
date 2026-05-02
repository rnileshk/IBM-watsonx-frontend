import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GitBranch, Code, Upload, Loader2, AlertCircle } from 'lucide-react';
import { analyzeGitRepository, analyzeRawCode, analyzeUpload } from '../services/api';

const AnalyzePage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('git');
  const [gitUrl, setGitUrl] = useState('');
  const [branch, setBranch] = useState('main');
  const [rawCode, setRawCode] = useState('');
  const [fileName, setFileName] = useState('code.java');
  const [projectName, setProjectName] = useState('');
  const [includeLlmAnalysis, setIncludeLlmAnalysis] = useState(true);
  const [uploadFile, setUploadFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGitAnalysis = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await analyzeGitRepository(gitUrl, branch, projectName, includeLlmAnalysis);
      if (response.jobId) {
        navigate(`/results/${response.jobId}`);
      } else {
        setError('Failed to start analysis. Please try again.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to analyze repository. Please check the URL and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleRawCodeAnalysis = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await analyzeRawCode(rawCode, fileName, projectName, includeLlmAnalysis);
      if (response.jobId) {
        navigate(`/results/${response.jobId}`);
      } else {
        setError('Failed to start analysis. Please try again.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to analyze code. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleUploadAnalysis = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await analyzeUpload(uploadFile, projectName, includeLlmAnalysis);
      if (response.jobId) {
        navigate(`/results/${response.jobId}`);
      } else {
        setError('Failed to start analysis. Please try again.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to analyze file. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Analyze Your Code
          </h1>
          <p className="text-lg text-gray-600">
            Choose your input method and let AI analyze your code for security and quality issues
          </p>
        </div>

        {/* Tab Selection */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('git')}
              className={`flex-1 flex items-center justify-center px-6 py-4 font-medium transition-colors ${
                activeTab === 'git'
                  ? 'bg-primary-50 text-primary-700 border-b-2 border-primary-600'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <GitBranch className="h-5 w-5 mr-2" />
              Git Repository
            </button>
            <button
              onClick={() => setActiveTab('raw')}
              className={`flex-1 flex items-center justify-center px-6 py-4 font-medium transition-colors ${
                activeTab === 'raw'
                  ? 'bg-primary-50 text-primary-700 border-b-2 border-primary-600'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Code className="h-5 w-5 mr-2" />
              Raw Code
            </button>
            <button
              onClick={() => setActiveTab('upload')}
              className={`flex-1 flex items-center justify-center px-6 py-4 font-medium transition-colors ${
                activeTab === 'upload'
                  ? 'bg-primary-50 text-primary-700 border-b-2 border-primary-600'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Upload className="h-5 w-5 mr-2" />
              Upload File
            </button>
          </div>

          <div className="p-6">
            {error && (
              <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 flex items-start">
                <AlertCircle className="h-5 w-5 text-red-600 mr-3 mt-0.5 flex-shrink-0" />
                <p className="text-red-800">{error}</p>
              </div>
            )}

            {activeTab === 'git' && (
              <form onSubmit={handleGitAnalysis}>
                <div className="mb-4">
                  <label htmlFor="gitUrl" className="block text-sm font-medium text-gray-700 mb-2">
                    Git Repository URL *
                  </label>
                  <input
                    type="url"
                    id="gitUrl"
                    value={gitUrl}
                    onChange={(e) => setGitUrl(e.target.value)}
                    placeholder="https://github.com/username/repository.git"
                    className="input-field"
                    required
                    disabled={loading}
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="branch" className="block text-sm font-medium text-gray-700 mb-2">
                    Branch
                  </label>
                  <input
                    type="text"
                    id="branch"
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                    placeholder="main"
                    className="input-field"
                    disabled={loading}
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="projectName" className="block text-sm font-medium text-gray-700 mb-2">
                    Project Name (Optional)
                  </label>
                  <input
                    type="text"
                    id="projectName"
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                    placeholder="My Project"
                    className="input-field"
                    disabled={loading}
                  />
                </div>

                <div className="mb-6">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={includeLlmAnalysis}
                      onChange={(e) => setIncludeLlmAnalysis(e.target.checked)}
                      className="mr-2"
                      disabled={loading}
                    />
                    <span className="text-sm text-gray-700">Include AI-powered analysis (IBM watsonx.ai)</span>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={loading || !gitUrl}
                  className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin h-5 w-5 mr-2" />
                      Analyzing...
                    </>
                  ) : (
                    'Start Analysis'
                  )}
                </button>
              </form>
            )}

            {activeTab === 'raw' && (
              <form onSubmit={handleRawCodeAnalysis}>
                <div className="mb-4">
                  <label htmlFor="fileName" className="block text-sm font-medium text-gray-700 mb-2">
                    File Name
                  </label>
                  <input
                    type="text"
                    id="fileName"
                    value={fileName}
                    onChange={(e) => setFileName(e.target.value)}
                    placeholder="code.java"
                    className="input-field"
                    disabled={loading}
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="rawCode" className="block text-sm font-medium text-gray-700 mb-2">
                    Code *
                  </label>
                  <textarea
                    id="rawCode"
                    value={rawCode}
                    onChange={(e) => setRawCode(e.target.value)}
                    placeholder="Paste your code here..."
                    rows={12}
                    className="input-field font-mono text-sm"
                    required
                    disabled={loading}
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="projectNameRaw" className="block text-sm font-medium text-gray-700 mb-2">
                    Project Name (Optional)
                  </label>
                  <input
                    type="text"
                    id="projectNameRaw"
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                    placeholder="My Project"
                    className="input-field"
                    disabled={loading}
                  />
                </div>

                <div className="mb-6">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={includeLlmAnalysis}
                      onChange={(e) => setIncludeLlmAnalysis(e.target.checked)}
                      className="mr-2"
                      disabled={loading}
                    />
                    <span className="text-sm text-gray-700">Include AI-powered analysis (IBM watsonx.ai)</span>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={loading || !rawCode}
                  className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin h-5 w-5 mr-2" />
                      Analyzing...
                    </>
                  ) : (
                    'Start Analysis'
                  )}
                </button>
              </form>
            )}

            {activeTab === 'upload' && (
              <form onSubmit={handleUploadAnalysis}>
                <div className="mb-4">
                  <label htmlFor="uploadFile" className="block text-sm font-medium text-gray-700 mb-2">
                    Upload File *
                  </label>
                  <input
                    type="file"
                    id="uploadFile"
                    onChange={(e) => setUploadFile(e.target.files[0])}
                    accept=".java,.zip"
                    className="input-field"
                    required
                    disabled={loading}
                  />
                  <p className="mt-2 text-sm text-gray-500">
                    Upload a .java file or .zip archive (max 50MB)
                  </p>
                </div>

                <div className="mb-4">
                  <label htmlFor="projectNameUpload" className="block text-sm font-medium text-gray-700 mb-2">
                    Project Name (Optional)
                  </label>
                  <input
                    type="text"
                    id="projectNameUpload"
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                    placeholder="My Project"
                    className="input-field"
                    disabled={loading}
                  />
                </div>

                <div className="mb-6">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={includeLlmAnalysis}
                      onChange={(e) => setIncludeLlmAnalysis(e.target.checked)}
                      className="mr-2"
                      disabled={loading}
                    />
                    <span className="text-sm text-gray-700">Include AI-powered analysis (IBM watsonx.ai)</span>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={loading || !uploadFile}
                  className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin h-5 w-5 mr-2" />
                      Analyzing...
                    </>
                  ) : (
                    'Start Analysis'
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">
            What happens during analysis?
          </h3>
          <ul className="space-y-2 text-blue-800">
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Security vulnerability detection using pattern matching and AI</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Code quality metrics including complexity and maintainability</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>AI-powered insights and recommendations from IBM watsonx.ai</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Detailed findings with severity levels and remediation guidance</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AnalyzePage;

// Made with Bob
