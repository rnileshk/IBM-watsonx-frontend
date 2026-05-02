import React, { useState } from 'react';
import { AlertTriangle, AlertCircle, Info, CheckCircle, ChevronDown, ChevronRight } from 'lucide-react';

const FindingsPanel = ({ findings = [] }) => {
  const [expandedFindings, setExpandedFindings] = useState(new Set());
  const [filterSeverity, setFilterSeverity] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');

  const toggleFinding = (index) => {
    const newExpanded = new Set(expandedFindings);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedFindings(newExpanded);
  };

  const getSeverityIcon = (severity) => {
    switch (severity?.toUpperCase()) {
      case 'CRITICAL':
        return <AlertTriangle className="h-5 w-5 text-red-600" />;
      case 'HIGH':
        return <AlertCircle className="h-5 w-5 text-orange-600" />;
      case 'MEDIUM':
        return <AlertCircle className="h-5 w-5 text-yellow-600" />;
      case 'LOW':
        return <Info className="h-5 w-5 text-blue-600" />;
      default:
        return <Info className="h-5 w-5 text-gray-600" />;
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity?.toUpperCase()) {
      case 'CRITICAL':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'HIGH':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'MEDIUM':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'LOW':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getCategoryColor = (category) => {
    switch (category?.toUpperCase()) {
      case 'SECURITY':
        return 'bg-red-100 text-red-800';
      case 'CODE_QUALITY':
        return 'bg-blue-100 text-blue-800';
      case 'ARCHITECTURE':
        return 'bg-purple-100 text-purple-800';
      case 'PERFORMANCE':
        return 'bg-green-100 text-green-800';
      case 'DEPENDENCY':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredFindings = findings.filter((finding) => {
    const severityMatch = filterSeverity === 'all' || finding.severity?.toUpperCase() === filterSeverity.toUpperCase();
    const categoryMatch = filterCategory === 'all' || finding.category?.toUpperCase() === filterCategory.toUpperCase();
    return severityMatch && categoryMatch;
  });

  const severityCounts = findings.reduce((acc, finding) => {
    const severity = finding.severity?.toUpperCase() || 'UNKNOWN';
    acc[severity] = (acc[severity] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="space-y-4">
      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-red-800">Critical</span>
            <span className="text-2xl font-bold text-red-600">{severityCounts.CRITICAL || 0}</span>
          </div>
        </div>
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-orange-800">High</span>
            <span className="text-2xl font-bold text-orange-600">{severityCounts.HIGH || 0}</span>
          </div>
        </div>
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-yellow-800">Medium</span>
            <span className="text-2xl font-bold text-yellow-600">{severityCounts.MEDIUM || 0}</span>
          </div>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-blue-800">Low</span>
            <span className="text-2xl font-bold text-blue-600">{severityCounts.LOW || 0}</span>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-md p-4">
        <div className="flex flex-wrap gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Severity</label>
            <select
              value={filterSeverity}
              onChange={(e) => setFilterSeverity(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">All Severities</option>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">All Categories</option>
              <option value="security">Security</option>
              <option value="code_quality">Code Quality</option>
              <option value="architecture">Architecture</option>
              <option value="performance">Performance</option>
              <option value="dependency">Dependency</option>
            </select>
          </div>
        </div>
      </div>

      {/* Findings List */}
      <div className="space-y-3">
        {filteredFindings.length === 0 ? (
          <div className="bg-green-50 border border-green-200 rounded-lg p-8 text-center">
            <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-green-900 mb-2">No Issues Found</h3>
            <p className="text-green-700">
              {findings.length === 0
                ? 'Great job! No issues were detected in your code.'
                : 'No issues match the selected filters.'}
            </p>
          </div>
        ) : (
          filteredFindings.map((finding, index) => (
            <div
              key={index}
              className={`bg-white rounded-lg shadow-md border-l-4 overflow-hidden ${
                finding.severity?.toUpperCase() === 'CRITICAL'
                  ? 'border-red-500'
                  : finding.severity?.toUpperCase() === 'HIGH'
                  ? 'border-orange-500'
                  : finding.severity?.toUpperCase() === 'MEDIUM'
                  ? 'border-yellow-500'
                  : 'border-blue-500'
              }`}
            >
              <div
                className="p-4 cursor-pointer hover:bg-gray-50 transition-colors"
                onClick={() => toggleFinding(index)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3 flex-1">
                    {getSeverityIcon(finding.severity)}
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${getSeverityColor(finding.severity)}`}>
                          {finding.severity?.toUpperCase() || 'UNKNOWN'}
                        </span>
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${getCategoryColor(finding.category)}`}>
                          {finding.category?.replace('_', ' ').toUpperCase() || 'GENERAL'}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">
                        {finding.title || 'Untitled Finding'}
                      </h3>
                      <p className="text-gray-600 text-sm">{finding.description}</p>
                      {finding.filePath && (
                        <p className="text-xs text-gray-500 mt-2">
                          <span className="font-medium">File:</span> {finding.filePath}
                          {finding.lineNumber && ` (Line ${finding.lineNumber})`}
                        </p>
                      )}
                    </div>
                  </div>
                  <button className="ml-4 text-gray-400 hover:text-gray-600">
                    {expandedFindings.has(index) ? (
                      <ChevronDown className="h-5 w-5" />
                    ) : (
                      <ChevronRight className="h-5 w-5" />
                    )}
                  </button>
                </div>
              </div>

              {expandedFindings.has(index) && (
                <div className="border-t border-gray-200 bg-gray-50 p-4 space-y-4">
                  {finding.codeSnippet && (
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">Code Snippet:</h4>
                      <pre className="bg-gray-900 text-gray-100 p-3 rounded text-xs overflow-x-auto">
                        <code>{finding.codeSnippet}</code>
                      </pre>
                    </div>
                  )}
                  {finding.recommendation && (
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">Recommendation:</h4>
                      <p className="text-sm text-gray-700 bg-blue-50 border border-blue-200 rounded p-3">
                        {finding.recommendation}
                      </p>
                    </div>
                  )}
                  {finding.references && finding.references.length > 0 && (
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">References:</h4>
                      <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                        {finding.references.map((ref, refIndex) => (
                          <li key={refIndex}>
                            <a
                              href={ref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-primary-600 hover:underline"
                            >
                              {ref}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default FindingsPanel;

// Made with Bob
