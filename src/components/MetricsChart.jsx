import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const MetricsChart = ({ metrics = {} }) => {
  const qualityScore = metrics.qualityScore || 0;

  const complexityData = [
    { name: "Cyclomatic", value: metrics.cyclomaticComplexity || 0 },
    { name: "Cognitive", value: metrics.cognitiveComplexity || 0 },
  ];

  const codeMetricsData = [
    { name: "Lines of Code", value: metrics.linesOfCode || 0 },
    { name: "Comment Lines", value: metrics.commentLines || 0 },
    { name: "Blank Lines", value: metrics.blankLines || 0 },
  ];

  const qualityData = [
    { name: "Quality Score", value: qualityScore },
    { name: "Remaining", value: Math.max(0, 100 - qualityScore) },
  ];

  const metricCards = [
    ["Functions", metrics.functionCount || 0],
    ["Classes", metrics.classCount || 0],
    ["Maintainability", `${metrics.maintainabilityIndex || 0}%`],
    ["Test Coverage", `${metrics.testCoverage || 0}%`],
    ["Duplication", `${metrics.duplicationPercentage || 0}%`],
    ["Technical Debt", `${metrics.technicalDebtRatio || 0}%`],
  ];

  const tooltipStyle = {
    backgroundColor: "#ffffff",
    border: "1px solid #e0e0e0",
    color: "#161616",
  };

  return (
    <div className="space-y-6">
      <div className="border border-[#e0e0e0] bg-white">
        <div className="border-b border-[#e0e0e0] bg-[#161616] px-6 py-4">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#78a9ff]">
            IBM Code Metrics
          </p>
          <h3 className="mt-1 text-xl font-semibold text-white">
            Overall Quality Score
          </h3>
        </div>

        <div className="p-6">
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={qualityData}
                cx="50%"
                cy="50%"
                innerRadius={65}
                outerRadius={85}
                dataKey="value"
                startAngle={90}
                endAngle={-270}
              >
                <Cell fill="#0f62fe" />
                <Cell fill="#e0e0e0" />
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
            </PieChart>
          </ResponsiveContainer>

          <div className="text-center">
            <p className="text-5xl font-semibold text-[#161616]">
              {qualityScore}%
            </p>
            <p className="mt-1 text-sm text-[#525252]">Code Quality Score</p>
          </div>
        </div>
      </div>

      <div className="border border-[#e0e0e0] bg-white p-6">
        <h3 className="mb-4 text-xl font-semibold text-[#161616]">
          Complexity Metrics
        </h3>

        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={complexityData}>
            <CartesianGrid stroke="#e0e0e0" />
            <XAxis dataKey="name" stroke="#525252" />
            <YAxis stroke="#525252" />
            <Tooltip contentStyle={tooltipStyle} />
            <Bar dataKey="value" fill="#0f62fe" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="border border-[#e0e0e0] bg-white p-6">
        <h3 className="mb-4 text-xl font-semibold text-[#161616]">
          Code Metrics
        </h3>

        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={codeMetricsData}>
            <CartesianGrid stroke="#e0e0e0" />
            <XAxis dataKey="name" stroke="#525252" />
            <YAxis stroke="#525252" />
            <Tooltip contentStyle={tooltipStyle} />
            <Bar dataKey="value" fill="#24a148" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {metricCards.map(([label, value]) => (
          <div key={label} className="border border-[#e0e0e0] bg-white p-5">
            <p className="mb-2 text-sm text-[#525252]">{label}</p>
            <p className="text-3xl font-semibold text-[#161616]">{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MetricsChart;