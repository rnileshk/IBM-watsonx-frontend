import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Loader2, 
  AlertCircle, 
  CheckCircle, 
  Download, 
  RefreshCw,
  Clock,
  FileCode,
  BarChart3
} from 'lucide-react';
import { getJobStatus, getAnalysisResult } from '../services/api';
import FindingsPanel from '../components/FindingsPanel';
import MetricsChart from '../components/MetricsChart';
import CodeViewer from '../components/CodeViewer';

const ResultsPage = () => {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [polling, setPolling] = useState(true);
  const [error, setError] = useState('');
  const [jobStatus, setJobStatus] = useState(null);
  const [result, setResult] = useState(null);
  const [activeTab, setActiveTab] = useState('findings');

  useEffect(() => {
    if (!jobId) {
      navigate('/analyze');
      return;
    }

    fetchJobStatus();
  }, [jobId]);

  useEffect(() => {
    if (!polling) return;

    const interval = setInterval(() => {
      fetchJobStatus();
    }, 3000); // Poll every 3 seconds

    return () => clearInterval(interval);
  }, [polling, jobId]);

  const fetchJobStatus = async () => {
    try {
      const statusResponse = await getJobStatus(jobId);
      setJobStatus(statusResponse);

      if (statusResponse?.status === 'COMPLETED') {
        setPolling(false);
        await fetchResult();
      } else if (statusResponse?.status === 'FAILED') {
        setPolling(false);
        setError('Analysis failed. Please try again.');
        setLoading(false);
      }
    } catch (err) {
      console.error('Error fetching job status:', err);
      setError('Failed to fetch job status');
      setPolling(false);
      setLoading(false);
    }
  };

  const fetchResult = async () => {
    try {
      const resultResponse = await getAnalysisResult(jobId);
      setResult(resultResponse);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching result:', err);
      setError('Failed to fetch analysis results');
      setLoading(false);
    }
  };

  const handleDownloadReport = () => {
    if (!result) return;

    const reportData = {
      jobId: result.jobId,
      projectName: result.projectName,
      status: result.status,
      startedAt: result.startedAt,
      completedAt: result.completedAt,
      totalFindings: result.totalFindings,
      criticalCount: result.criticalCount,
      highCount: result.highCount,
      mediumCount: result.mediumCount,
      lowCount: result.lowCount,
      infoCount: result.infoCount,
      totalFilesScanned: result.totalFilesScanned,
      totalLinesOfCode: result.totalLinesOfCode,
      filesByLanguage: result.filesByLanguage,
      securityFindings: result.securityFindings,
      qualityFindings: result.qualityFindings,
      architectureFindings: result.architectureFindings,
      executiveSummary: result.executiveSummary,
      architecturalAssessment: result.architecturalAssessment,
      topRecommendations: result.topRecommendations,
    };

    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `code-analysis-${jobId}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const getStatusColor = (status) => {
    switch (status?.toUpperCase()) {
      case 'COMPLETED':
        return 'text-green-600 bg-green-100';
      case 'FAILED':
        return 'text-red-600 bg-red-100';
      case 'PROCESSING':
        return 'text-blue-600 bg-blue-100';
      case 'QUEUED':
        return 'text-yellow-600 bg-yellow-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-16 w-16 text-primary-600 animate-spin mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Analyzing Your Code</h2>
          <p className="text-gray-600 mb-4">
            {jobStatus?.status === 'QUEUED' && 'Your analysis is queued...'}
            {jobStatus?.status === 'PROCESSING' && 'Processing your code...'}
            {!jobStatus && 'Initializing analysis...'}
          </p>
          {jobStatus?.progress !== undefined && (
            <div className="max-w-md mx-auto">
              <div className="bg-gray-200 rounded-full h-2 mb-2">
                <div
                  className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${jobStatus.progress}%` }}
                />
              </div>
              <p className="text-sm text-gray-600">{jobStatus.progress}% complete</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="max-w-md w-full bg-white rounded-lg shadow-md p-8 text-center">
          <AlertCircle className="h-16 w-16 text-red-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Analysis Error</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={() => navigate('/analyze')}
            className="btn-primary"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Analysis Results</h1>
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <span className="flex items-center">
                  <Clock className="h-4 w-4 mr-1" />
                  Job ID: {jobId}
                </span>
                <span className={`px-3 py-1 rounded-full font-medium ${getStatusColor(jobStatus?.status)}`}>
                  {jobStatus?.status || 'UNKNOWN'}
                </span>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={fetchResult}
                className="btn-secondary flex items-center"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </button>
              <button
                onClick={handleDownloadReport}
                className="btn-primary flex items-center"
              >
                <Download className="h-4 w-4 mr-2" />
                Download Report
              </button>
            </div>
          </div>

          {/* Summary */}
          {result && (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-800 mb-1">Total Findings</p>
                <p className="text-3xl font-bold text-blue-600">{result.totalFindings || 0}</p>
              </div>
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="text-sm text-red-800 mb-1">Critical Issues</p>
                <p className="text-3xl font-bold text-red-600">{result.criticalCount || 0}</p>
              </div>
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                <p className="text-sm text-orange-800 mb-1">High Issues</p>
                <p className="text-3xl font-bold text-orange-600">{result.highCount || 0}</p>
              </div>
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <p className="text-sm text-purple-800 mb-1">Files Scanned</p>
                <p className="text-3xl font-bold text-purple-600">{result.totalFilesScanned || 0}</p>
              </div>
            </div>
          )}
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('findings')}
              className={`flex-1 flex items-center justify-center px-6 py-4 font-medium transition-colors ${
                activeTab === 'findings'
                  ? 'bg-primary-50 text-primary-700 border-b-2 border-primary-600'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <AlertCircle className="h-5 w-5 mr-2" />
              Findings
            </button>
            <button
              onClick={() => setActiveTab('metrics')}
              className={`flex-1 flex items-center justify-center px-6 py-4 font-medium transition-colors ${
                activeTab === 'metrics'
                  ? 'bg-primary-50 text-primary-700 border-b-2 border-primary-600'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <BarChart3 className="h-5 w-5 mr-2" />
              Metrics
            </button>
            <button
              onClick={() => setActiveTab('insights')}
              className={`flex-1 flex items-center justify-center px-6 py-4 font-medium transition-colors ${
                activeTab === 'insights'
                  ? 'bg-primary-50 text-primary-700 border-b-2 border-primary-600'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <FileCode className="h-5 w-5 mr-2" />
              AI Insights
            </button>
          </div>
        </div>

        {/* Tab Content */}
        <div>
          {activeTab === 'findings' && (
            <FindingsPanel
              findings={[
                ...(result?.securityFindings || []),
                ...(result?.qualityFindings || []),
                ...(result?.architectureFindings || [])
              ]}
            />
          )}

          {activeTab === 'metrics' && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Code Metrics</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Code Statistics</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total Files:</span>
                      <span className="font-semibold">{result?.totalFilesScanned || 0}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Lines of Code:</span>
                      <span className="font-semibold">{result?.totalLinesOfCode || 0}</span>
                    </div>
                  </div>
                </div>
                
                {result?.filesByLanguage && Object.keys(result.filesByLanguage).length > 0 && (
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Files by Language</h3>
                    <div className="space-y-2">
                      {Object.entries(result.filesByLanguage).map(([lang, count]) => (
                        <div key={lang} className="flex justify-between">
                          <span className="text-gray-600">{lang}:</span>
                          <span className="font-semibold">{count}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'insights' && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">AI-Powered Insights</h2>
              {result?.executiveSummary || result?.architecturalAssessment || result?.topRecommendations ? (
                <div className="space-y-4">
                  {result.executiveSummary && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <h3 className="text-lg font-semibold text-blue-900 mb-2">Executive Summary</h3>
                      <p className="text-blue-800 whitespace-pre-wrap">{result.executiveSummary}</p>
                    </div>
                  )}
                  {result.architecturalAssessment && (
                    <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                      <h3 className="text-lg font-semibold text-purple-900 mb-2">Architectural Assessment</h3>
                      <p className="text-purple-800 whitespace-pre-wrap">{result.architecturalAssessment}</p>
                    </div>
                  )}
                  {result.topRecommendations && result.topRecommendations.length > 0 && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <h3 className="text-lg font-semibold text-green-900 mb-2">Top Recommendations</h3>
                      <ul className="list-disc list-inside space-y-2 text-green-800">
                        {result.topRecommendations.map((rec, index) => (
                          <li key={index}>{rec}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-12">
                  <FileCode className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">No AI insights available for this analysis</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResultsPage;

// Made with Bob
