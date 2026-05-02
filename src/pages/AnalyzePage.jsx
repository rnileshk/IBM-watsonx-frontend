import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  GitBranch,
  Code,
  Upload,
  Loader2,
  AlertCircle,
  Sparkles,
  ShieldCheck,
  FileCode,
} from "lucide-react";
import {
  analyzeGitRepository,
  analyzeRawCode,
  analyzeUpload,
} from "../services/api";

const AnalyzePage = () => {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("git");
  const [gitUrl, setGitUrl] = useState("");
  const [branch, setBranch] = useState("main");
  const [rawCode, setRawCode] = useState("");
  const [fileName, setFileName] = useState("code.java");
  const [projectName, setProjectName] = useState("");
  const [includeLlmAnalysis, setIncludeLlmAnalysis] = useState(true);
  const [uploadFile, setUploadFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const inputClass =
    "w-full border border-[#8d8d8d] bg-white px-4 py-3 text-[#161616] outline-none transition focus:border-[#0f62fe] focus:ring-2 focus:ring-[#0f62fe]/20 disabled:cursor-not-allowed disabled:bg-[#f4f4f4] disabled:text-[#8d8d8d]";

  const labelClass = "mb-2 block text-sm font-semibold text-[#393939]";

  const tabClass = (tab) =>
    `flex-1 flex items-center justify-center px-6 py-4 text-sm font-semibold border-b-2 transition ${
      activeTab === tab
        ? "border-[#0f62fe] bg-white text-[#161616]"
        : "border-transparent bg-[#f4f4f4] text-[#525252] hover:bg-[#e8e8e8] hover:text-[#161616]"
    }`;

  const primaryButton =
    "flex w-full items-center justify-center bg-[#0f62fe] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0353e9] disabled:cursor-not-allowed disabled:opacity-50";

  const handleGitAnalysis = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await analyzeGitRepository(
        gitUrl,
        branch,
        projectName,
        includeLlmAnalysis
      );

      if (response.jobId) {
        navigate(`/results/${response.jobId}`);
      } else {
        setError("Failed to start analysis. Please try again.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to analyze repository. Please check the URL and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleRawCodeAnalysis = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await analyzeRawCode(
        rawCode,
        fileName,
        projectName,
        includeLlmAnalysis
      );

      if (response.jobId) {
        navigate(`/results/${response.jobId}`);
      } else {
        setError("Failed to start analysis. Please try again.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to analyze code. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleUploadAnalysis = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await analyzeUpload(
        uploadFile,
        projectName,
        includeLlmAnalysis
      );

      if (response.jobId) {
        navigate(`/results/${response.jobId}`);
      } else {
        setError("Failed to start analysis. Please try again.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to analyze file. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f4f4] py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6 border border-[#e0e0e0] bg-white">
          <div className="border-b border-[#e0e0e0] bg-[#161616] px-6 py-6">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.25em] text-[#78a9ff]">
              IBM watsonx Code Intelligence
            </p>

            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h1 className="text-3xl font-semibold text-white">
                  Analyze Your Code
                </h1>
                <p className="mt-3 max-w-3xl text-sm text-[#c6c6c6]">
                  Submit a Git repository, paste raw code, or upload a Java/ZIP
                  file for AI-powered security, quality, and architecture
                  analysis.
                </p>
              </div>

              <div className="border border-[#393939] bg-[#262626] px-4 py-3">
                <p className="text-xs uppercase tracking-[0.2em] text-[#8d8d8d]">
                  Analysis Engine
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  IBM watsonx.ai enabled
                </p>
              </div>
            </div>
          </div>

          {/* Summary cards */}
          <div className="grid grid-cols-1 md:grid-cols-3">
            <div className="border-b border-r border-[#e0e0e0] bg-white p-5 md:border-b-0">
              <ShieldCheck className="mb-3 h-6 w-6 text-[#0f62fe]" />
              <p className="text-sm font-semibold text-[#161616]">
                Security Analysis
              </p>
              <p className="mt-1 text-sm text-[#525252]">
                Detect vulnerabilities and risky patterns.
              </p>
            </div>

            <div className="border-b border-r border-[#e0e0e0] bg-white p-5 md:border-b-0">
              <FileCode className="mb-3 h-6 w-6 text-[#0f62fe]" />
              <p className="text-sm font-semibold text-[#161616]">
                Code Quality
              </p>
              <p className="mt-1 text-sm text-[#525252]">
                Review complexity and maintainability.
              </p>
            </div>

            <div className="bg-white p-5">
              <Sparkles className="mb-3 h-6 w-6 text-[#0f62fe]" />
              <p className="text-sm font-semibold text-[#161616]">
                AI Recommendations
              </p>
              <p className="mt-1 text-sm text-[#525252]">
                Generate actionable improvement guidance.
              </p>
            </div>
          </div>
        </div>

        {/* Main form panel */}
        <div className="mb-6 overflow-hidden border border-[#e0e0e0] bg-white">
          {/* Tabs */}
          <div className="flex border-b border-[#e0e0e0]">
            <button
              type="button"
              onClick={() => setActiveTab("git")}
              className={tabClass("git")}
              disabled={loading}
            >
              <GitBranch className="mr-2 h-5 w-5" />
              Git Repository
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("raw")}
              className={tabClass("raw")}
              disabled={loading}
            >
              <Code className="mr-2 h-5 w-5" />
              Raw Code
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("upload")}
              className={tabClass("upload")}
              disabled={loading}
            >
              <Upload className="mr-2 h-5 w-5" />
              Upload File
            </button>
          </div>

          <div className="p-6">
            {error && (
              <div className="mb-6 flex items-start border border-red-300 bg-red-50 p-4">
                <AlertCircle className="mr-3 mt-0.5 h-5 w-5 flex-shrink-0 text-red-600" />
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            {/* Git URL Section */}
            {activeTab === "git" && (
              <form onSubmit={handleGitAnalysis}>
                <div className="mb-6 border-l-4 border-[#0f62fe] bg-[#f4f4f4] p-5">
                  <h2 className="text-xl font-semibold text-[#161616]">
                    Git Repository Analysis
                  </h2>
                  <p className="mt-1 text-sm text-[#525252]">
                    Analyze a complete repository by providing its Git URL and
                    branch name.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div className="md:col-span-2">
                    <label htmlFor="gitUrl" className={labelClass}>
                      Git Repository URL *
                    </label>
                    <input
                      type="url"
                      id="gitUrl"
                      value={gitUrl}
                      onChange={(e) => setGitUrl(e.target.value)}
                      placeholder="https://github.com/username/repository.git"
                      className={inputClass}
                      required
                      disabled={loading}
                    />
                  </div>

                  <div>
                    <label htmlFor="branch" className={labelClass}>
                      Branch
                    </label>
                    <input
                      type="text"
                      id="branch"
                      value={branch}
                      onChange={(e) => setBranch(e.target.value)}
                      placeholder="main"
                      className={inputClass}
                      disabled={loading}
                    />
                  </div>

                  <div>
                    <label htmlFor="projectName" className={labelClass}>
                      Project Name Optional
                    </label>
                    <input
                      type="text"
                      id="projectName"
                      value={projectName}
                      onChange={(e) => setProjectName(e.target.value)}
                      placeholder="My Project"
                      className={inputClass}
                      disabled={loading}
                    />
                  </div>
                </div>

                <div className="mt-6 border border-[#e0e0e0] bg-[#f4f4f4] p-4">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={includeLlmAnalysis}
                      onChange={(e) =>
                        setIncludeLlmAnalysis(e.target.checked)
                      }
                      className="mr-3 h-4 w-4 accent-[#0f62fe]"
                      disabled={loading}
                    />
                    <span className="text-sm text-[#393939]">
                      Include AI-powered analysis using IBM watsonx.ai
                    </span>
                  </label>
                </div>

                <div className="mt-6 border-t border-[#e0e0e0] pt-6">
                  <button
                    type="submit"
                    disabled={loading || !gitUrl}
                    className={primaryButton}
                  >
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Analyzing Repository...
                      </>
                    ) : (
                      "Start Repository Analysis"
                    )}
                  </button>
                </div>
              </form>
            )}

            {/* Raw Code Section */}
            {activeTab === "raw" && (
              <form onSubmit={handleRawCodeAnalysis}>
                <div className="mb-6 border-l-4 border-[#0f62fe] bg-[#f4f4f4] p-5">
                  <h2 className="text-xl font-semibold text-[#161616]">
                    Raw Code Analysis
                  </h2>
                  <p className="mt-1 text-sm text-[#525252]">
                    Paste source code directly and analyze it as a single file.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div>
                    <label htmlFor="fileName" className={labelClass}>
                      File Name
                    </label>
                    <input
                      type="text"
                      id="fileName"
                      value={fileName}
                      onChange={(e) => setFileName(e.target.value)}
                      placeholder="code.java"
                      className={inputClass}
                      disabled={loading}
                    />
                  </div>

                  <div>
                    <label htmlFor="projectNameRaw" className={labelClass}>
                      Project Name Optional
                    </label>
                    <input
                      type="text"
                      id="projectNameRaw"
                      value={projectName}
                      onChange={(e) => setProjectName(e.target.value)}
                      placeholder="My Project"
                      className={inputClass}
                      disabled={loading}
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label htmlFor="rawCode" className={labelClass}>
                      Code *
                    </label>
                    <textarea
                      id="rawCode"
                      value={rawCode}
                      onChange={(e) => setRawCode(e.target.value)}
                      placeholder="Paste your code here..."
                      rows={14}
                      className={`${inputClass} font-mono text-sm`}
                      required
                      disabled={loading}
                    />
                  </div>
                </div>

                <div className="mt-6 border border-[#e0e0e0] bg-[#f4f4f4] p-4">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={includeLlmAnalysis}
                      onChange={(e) =>
                        setIncludeLlmAnalysis(e.target.checked)
                      }
                      className="mr-3 h-4 w-4 accent-[#0f62fe]"
                      disabled={loading}
                    />
                    <span className="text-sm text-[#393939]">
                      Include AI-powered analysis using IBM watsonx.ai
                    </span>
                  </label>
                </div>

                <div className="mt-6 border-t border-[#e0e0e0] pt-6">
                  <button
                    type="submit"
                    disabled={loading || !rawCode}
                    className={primaryButton}
                  >
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Analyzing Code...
                      </>
                    ) : (
                      "Start Code Analysis"
                    )}
                  </button>
                </div>
              </form>
            )}

            {/* Upload Section */}
            {activeTab === "upload" && (
              <form onSubmit={handleUploadAnalysis}>
                <div className="mb-6 border-l-4 border-[#0f62fe] bg-[#f4f4f4] p-5">
                  <h2 className="text-xl font-semibold text-[#161616]">
                    Upload File Analysis
                  </h2>
                  <p className="mt-1 text-sm text-[#525252]">
                    Upload a Java file or ZIP archive for full analysis.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div className="md:col-span-2">
                    <label htmlFor="uploadFile" className={labelClass}>
                      Upload File *
                    </label>
                    <input
                      type="file"
                      id="uploadFile"
                      onChange={(e) => setUploadFile(e.target.files[0])}
                      accept=".java,.zip"
                      className={inputClass}
                      required
                      disabled={loading}
                    />
                    <p className="mt-2 text-sm text-[#6f6f6f]">
                      Supported formats: .java and .zip. Maximum file size: 50MB.
                    </p>
                  </div>

                  <div className="md:col-span-2">
                    <label htmlFor="projectNameUpload" className={labelClass}>
                      Project Name Optional
                    </label>
                    <input
                      type="text"
                      id="projectNameUpload"
                      value={projectName}
                      onChange={(e) => setProjectName(e.target.value)}
                      placeholder="My Project"
                      className={inputClass}
                      disabled={loading}
                    />
                  </div>
                </div>

                <div className="mt-6 border border-[#e0e0e0] bg-[#f4f4f4] p-4">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={includeLlmAnalysis}
                      onChange={(e) =>
                        setIncludeLlmAnalysis(e.target.checked)
                      }
                      className="mr-3 h-4 w-4 accent-[#0f62fe]"
                      disabled={loading}
                    />
                    <span className="text-sm text-[#393939]">
                      Include AI-powered analysis using IBM watsonx.ai
                    </span>
                  </label>
                </div>

                <div className="mt-6 border-t border-[#e0e0e0] pt-6">
                  <button
                    type="submit"
                    disabled={loading || !uploadFile}
                    className={primaryButton}
                  >
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Analyzing File...
                      </>
                    ) : (
                      "Start File Analysis"
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Info section */}
        <div className="border border-[#e0e0e0] bg-white p-6">
          <h3 className="mb-4 text-lg font-semibold text-[#161616]">
            What happens during analysis?
          </h3>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
            <div className="border-l-4 border-[#0f62fe] bg-[#f4f4f4] p-4">
              <p className="text-sm font-semibold text-[#161616]">
                Vulnerability Scan
              </p>
              <p className="mt-1 text-sm text-[#525252]">
                Detect risky patterns and security issues.
              </p>
            </div>

            <div className="border-l-4 border-[#0f62fe] bg-[#f4f4f4] p-4">
              <p className="text-sm font-semibold text-[#161616]">
                Quality Metrics
              </p>
              <p className="mt-1 text-sm text-[#525252]">
                Review maintainability and complexity.
              </p>
            </div>

            <div className="border-l-4 border-[#0f62fe] bg-[#f4f4f4] p-4">
              <p className="text-sm font-semibold text-[#161616]">
                AI Insights
              </p>
              <p className="mt-1 text-sm text-[#525252]">
                Generate recommendations using watsonx.ai.
              </p>
            </div>

            <div className="border-l-4 border-[#0f62fe] bg-[#f4f4f4] p-4">
              <p className="text-sm font-semibold text-[#161616]">
                Report Output
              </p>
              <p className="mt-1 text-sm text-[#525252]">
                View severity levels and remediation guidance.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyzePage;