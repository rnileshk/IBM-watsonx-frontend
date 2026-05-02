import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const MetricsChart = ({ metrics = {} }) => {
  const COLORS = ['#0ea5e9', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  // Prepare data for complexity chart
  const complexityData = [
    { name: 'Cyclomatic', value: metrics.cyclomaticComplexity || 0 },
    { name: 'Cognitive', value: metrics.cognitiveComplexity || 0 },
  ];

  // Prepare data for code metrics
  const codeMetricsData = [
    { name: 'Lines of Code', value: metrics.linesOfCode || 0 },
    { name: 'Comment Lines', value: metrics.commentLines || 0 },
    { name: 'Blank Lines', value: metrics.blankLines || 0 },
  ];

  // Prepare data for quality score pie chart
  const qualityData = [
    { name: 'Quality Score', value: metrics.qualityScore || 0 },
    { name: 'Remaining', value: 100 - (metrics.qualityScore || 0) },
  ];

  return (
    <div className="space-y-6">
      {/* Quality Score */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Overall Quality Score</h3>
        <div className="flex items-center justify-center">
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={qualityData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                startAngle={90}
                endAngle={-270}
              >
                <Cell fill="#10b981" />
                <Cell fill="#e5e7eb" />
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="text-center">
          <p className="text-4xl font-bold text-gray-900">{metrics.qualityScore || 0}%</p>
          <p className="text-sm text-gray-600 mt-1">Code Quality Score</p>
        </div>
      </div>

      {/* Complexity Metrics */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Complexity Metrics</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={complexityData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="value" fill="#0ea5e9" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Code Metrics */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Code Metrics</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={codeMetricsData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="value" fill="#10b981" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Additional Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow-md p-4">
          <p className="text-sm text-gray-600 mb-1">Functions</p>
          <p className="text-2xl font-bold text-gray-900">{metrics.functionCount || 0}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4">
          <p className="text-sm text-gray-600 mb-1">Classes</p>
          <p className="text-2xl font-bold text-gray-900">{metrics.classCount || 0}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4">
          <p className="text-sm text-gray-600 mb-1">Maintainability</p>
          <p className="text-2xl font-bold text-gray-900">{metrics.maintainabilityIndex || 0}%</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4">
          <p className="text-sm text-gray-600 mb-1">Test Coverage</p>
          <p className="text-2xl font-bold text-gray-900">{metrics.testCoverage || 0}%</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4">
          <p className="text-sm text-gray-600 mb-1">Duplication</p>
          <p className="text-2xl font-bold text-gray-900">{metrics.duplicationPercentage || 0}%</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4">
          <p className="text-sm text-gray-600 mb-1">Technical Debt</p>
          <p className="text-2xl font-bold text-gray-900">{metrics.technicalDebtRatio || 0}%</p>
        </div>
      </div>
    </div>
  );
};

export default MetricsChart;

// Made with Bob
