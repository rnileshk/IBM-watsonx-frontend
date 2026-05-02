import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Loader2,
  AlertCircle,
  Download,
  RefreshCw,
  Clock,
  FileCode,
  BarChart3,
} from "lucide-react";

import { getJobStatus, getAnalysisResult } from "../services/api";
import FindingsPanel from "../components/FindingsPanel";

const ResultsPage = () => {
  const { jobId } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [polling, setPolling] = useState(true);
  const [error, setError] = useState("");
  const [jobStatus, setJobStatus] = useState(null);
  const [result, setResult] = useState(null);
  const [activeTab, setActiveTab] = useState("findings");

  useEffect(() => {
    if (!jobId) {
      navigate("/analyze");
      return;
    }
    fetchJobStatus();
  }, [jobId]);

  useEffect(() => {
    if (!polling) return;

    const interval = setInterval(() => {
      fetchJobStatus();
    }, 3000);

    return () => clearInterval(interval);
  }, [polling, jobId]);

  const fetchJobStatus = async () => {
    try {
      const statusResponse = await getJobStatus(jobId);
      setJobStatus(statusResponse);

      if (statusResponse?.status === "COMPLETED") {
        setPolling(false);
        await fetchResult();
      } else if (statusResponse?.status === "FAILED") {
        setPolling(false);
        setError("Analysis failed. Please try again.");
        setLoading(false);
      }
    } catch (err) {
      console.error("Error fetching job status:", err);
      setError("Failed to fetch job status");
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
      console.error("Error fetching result:", err);
      setError("Failed to fetch analysis results");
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

    const blob = new Blob([JSON.stringify(reportData, null, 2)], {
      type: "application/json",
    });

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `code-analysis-${jobId}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const getStatusClass = (status) => {
    switch (status?.toUpperCase()) {
      case "COMPLETED":
        return "border-green-600 bg-green-50 text-green-700";
      case "FAILED":
        return "border-red-600 bg-red-50 text-red-700";
      case "PROCESSING":
        return "border-blue-600 bg-blue-50 text-blue-700";
      case "QUEUED":
        return "border-yellow-600 bg-yellow-50 text-yellow-700";
      default:
        return "border-gray-400 bg-gray-100 text-gray-700";
    }
  };

  const tabClass = (tab) =>
    `flex-1 flex items-center justify-center px-6 py-4 text-sm font-semibold border-b-2 transition ${
      activeTab === tab
        ? "border-[#0f62fe] bg-white text-[#161616]"
        : "border-transparent bg-[#f4f4f4] text-[#525252] hover:bg-[#e8e8e8] hover:text-[#161616]"
    }`;

  const primaryButton =
    "inline-flex items-center justify-center bg-[#0f62fe] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0353e9] disabled:opacity-50";

  const secondaryButton =
    "inline-flex items-center justify-center border border-[#8d8d8d] bg-white px-5 py-3 text-sm font-semibold text-[#161616] transition hover:bg-[#e8e8e8]";

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f4f4f4] px-4">
        <div className="w-full max-w-lg border border-[#e0e0e0] bg-white p-8 text-center">
          <Loader2 className="mx-auto mb-5 h-14 w-14 animate-spin text-[#0f62fe]" />

          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.25em] text-[#0f62fe]">
            IBM watsonx
          </p>

          <h2 className="mb-2 text-2xl font-semibold text-[#161616]">
            Analyzing your code
          </h2>

          <p className="mb-5 text-[#525252]">
            {jobStatus?.status === "QUEUED" && "Your analysis is queued..."}
            {jobStatus?.status === "PROCESSING" && "Processing your code..."}
            {!jobStatus && "Initializing analysis..."}
          </p>

          {jobStatus?.progress !== undefined && (
            <>
              <div className="mb-2 h-2 w-full bg-[#e0e0e0]">
                <div
                  className="h-2 bg-[#0f62fe] transition-all duration-300"
                  style={{ width: `${jobStatus.progress}%` }}
                />
              </div>
              <p className="text-sm text-[#525252]">
                {jobStatus.progress}% complete
              </p>
            </>
          )}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f4f4f4] px-4">
        <div className="w-full max-w-md border border-[#e0e0e0] bg-white p-8 text-center">
          <AlertCircle className="mx-auto mb-4 h-14 w-14 text-red-600" />

          <h2 className="mb-2 text-2xl font-semibold text-[#161616]">
            Analysis error
          </h2>

          <p className="mb-6 text-[#525252]">{error}</p>

          <button onClick={() => navigate("/analyze")} className={primaryButton}>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f4f4f4] py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 border border-[#e0e0e0] bg-white">
          <div className="border-b border-[#e0e0e0] bg-[#161616] px-6 py-5">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.25em] text-[#78a9ff]">
              IBM watsonx Code Intelligence
            </p>

            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h1 className="text-3xl font-semibold text-white">
                  Analysis Results
                </h1>

                <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-[#c6c6c6]">
                  <span className="flex items-center">
                    <Clock className="mr-2 h-4 w-4" />
                    Job ID: {jobId}
                  </span>

                  <span
                    className={`border px-3 py-1 text-xs font-semibold ${getStatusClass(
                      jobStatus?.status
                    )}`}
                  >
                    {jobStatus?.status || "UNKNOWN"}
                  </span>
                </div>
              </div>

              <div className="flex gap-3">
                <button onClick={fetchResult} className={secondaryButton}>
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Refresh
                </button>

                <button onClick={handleDownloadReport} className={primaryButton}>
                  <Download className="mr-2 h-4 w-4" />
                  Download Report
                </button>
              </div>
            </div>
          </div>

          {result && (
            <div className="grid grid-cols-1 border-t border-[#e0e0e0] md:grid-cols-4">
              <div className="border-b border-r border-[#e0e0e0] bg-white p-5 md:border-b-0">
                <p className="mb-2 text-sm text-[#525252]">Total Findings</p>
                <p className="text-4xl font-semibold text-[#0f62fe]">
                  {result.totalFindings || 0}
                </p>
              </div>

              <div className="border-b border-r border-[#e0e0e0] bg-white p-5 md:border-b-0">
                <p className="mb-2 text-sm text-[#525252]">Critical Issues</p>
                <p className="text-4xl font-semibold text-red-600">
                  {result.criticalCount || 0}
                </p>
              </div>

              <div className="border-b border-r border-[#e0e0e0] bg-white p-5 md:border-b-0">
                <p className="mb-2 text-sm text-[#525252]">High Issues</p>
                <p className="text-4xl font-semibold text-orange-600">
                  {result.highCount || 0}
                </p>
              </div>

              <div className="bg-white p-5">
                <p className="mb-2 text-sm text-[#525252]">Files Scanned</p>
                <p className="text-4xl font-semibold text-[#161616]">
                  {result.totalFilesScanned || 0}
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="mb-6 overflow-hidden border border-[#e0e0e0] bg-white">
          <div className="flex border-b border-[#e0e0e0]">
            <button
              onClick={() => setActiveTab("findings")}
              className={tabClass("findings")}
            >
              <AlertCircle className="mr-2 h-5 w-5" />
              Findings
            </button>

            <button
              onClick={() => setActiveTab("metrics")}
              className={tabClass("metrics")}
            >
              <BarChart3 className="mr-2 h-5 w-5" />
              Metrics
            </button>

            <button
              onClick={() => setActiveTab("insights")}
              className={tabClass("insights")}
            >
              <FileCode className="mr-2 h-5 w-5" />
              AI Insights
            </button>
          </div>
        </div>

        {activeTab === "findings" && (
          <FindingsPanel
            findings={[
              ...(result?.securityFindings || []),
              ...(result?.qualityFindings || []),
              ...(result?.architectureFindings || []),
            ]}
          />
        )}

        {activeTab === "metrics" && (
          <div className="border border-[#e0e0e0] bg-white p-6">
            <h2 className="mb-6 text-2xl font-semibold text-[#161616]">
              Code Metrics
            </h2>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="border border-[#e0e0e0] bg-[#f4f4f4] p-5">
                <h3 className="mb-4 text-lg font-semibold text-[#161616]">
                  Code Statistics
                </h3>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between border-b border-[#e0e0e0] pb-2">
                    <span className="text-[#525252]">Total Files</span>
                    <span className="font-semibold text-[#161616]">
                      {result?.totalFilesScanned || 0}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-[#525252]">Lines of Code</span>
                    <span className="font-semibold text-[#161616]">
                      {result?.totalLinesOfCode || 0}
                    </span>
                  </div>
                </div>
              </div>

              {result?.filesByLanguage &&
                Object.keys(result.filesByLanguage).length > 0 && (
                  <div className="border border-[#e0e0e0] bg-[#f4f4f4] p-5">
                    <h3 className="mb-4 text-lg font-semibold text-[#161616]">
                      Files by Language
                    </h3>

                    <div className="space-y-3 text-sm">
                      {Object.entries(result.filesByLanguage).map(
                        ([lang, count]) => (
                          <div
                            key={lang}
                            className="flex justify-between border-b border-[#e0e0e0] pb-2 last:border-b-0"
                          >
                            <span className="text-[#525252]">{lang}</span>
                            <span className="font-semibold text-[#161616]">
                              {count}
                            </span>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                )}
            </div>
          </div>
        )}

        {activeTab === "insights" && (
          <div className="border border-[#e0e0e0] bg-white p-6">
            <h2 className="mb-5 text-2xl font-semibold text-[#161616]">
              AI-Powered Insights
            </h2>

            {result?.executiveSummary ||
            result?.architecturalAssessment ||
            result?.topRecommendations ? (
              <div className="space-y-5">
                {result.executiveSummary && (
                  <div className="border-l-4 border-[#0f62fe] bg-[#f4f4f4] p-5">
                    <h3 className="mb-2 text-lg font-semibold text-[#161616]">
                      Executive Summary
                    </h3>
                    <p className="whitespace-pre-wrap text-[#393939]">
                      {result.executiveSummary}
                    </p>
                  </div>
                )}

                {result.architecturalAssessment && (
                  <div className="border-l-4 border-purple-600 bg-[#f4f4f4] p-5">
                    <h3 className="mb-2 text-lg font-semibold text-[#161616]">
                      Architectural Assessment
                    </h3>
                    <p className="whitespace-pre-wrap text-[#393939]">
                      {result.architecturalAssessment}
                    </p>
                  </div>
                )}

                {result.topRecommendations &&
                  result.topRecommendations.length > 0 && (
                    <div className="border-l-4 border-green-600 bg-[#f4f4f4] p-5">
                      <h3 className="mb-2 text-lg font-semibold text-[#161616]">
                        Top Recommendations
                      </h3>

                      <ul className="list-disc space-y-2 pl-5 text-[#393939]">
                        {result.topRecommendations.map((rec, index) => (
                          <li key={index}>{rec}</li>
                        ))}
                      </ul>
                    </div>
                  )}
              </div>
            ) : (
              <div className="border border-[#e0e0e0] bg-[#f4f4f4] py-14 text-center">
                <FileCode className="mx-auto mb-4 h-14 w-14 text-[#8d8d8d]" />
                <p className="text-[#525252]">
                  No AI insights available for this analysis
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ResultsPage;