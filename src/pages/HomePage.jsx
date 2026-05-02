import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Shield,
  Zap,
  Target,
  Code2,
  FileSearch,
  BarChart3,
  Sparkles,
} from "lucide-react";

const HomePage = () => {
  const features = [
    {
      icon: <Shield className="h-6 w-6 text-[#0f62fe]" />,
      title: "Security Analysis",
      description: "Detect vulnerabilities, risky patterns, and security issues.",
    },
    {
      icon: <Target className="h-6 w-6 text-[#0f62fe]" />,
      title: "Quality Metrics",
      description: "Analyze complexity, maintainability, and code health.",
    },
    {
      icon: <Zap className="h-6 w-6 text-[#0f62fe]" />,
      title: "AI-Powered Insights",
      description: "Generate smart recommendations using IBM watsonx.ai.",
    },
    {
      icon: <Code2 className="h-6 w-6 text-[#0f62fe]" />,
      title: "Multi-Language Support",
      description: "Analyze Java, JavaScript, Python, and more.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f4f4f4] py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Hero */}
        <div className="mb-6 border border-[#e0e0e0] bg-white">
          <div className="bg-[#161616] px-6 py-12">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#78a9ff]">
              IBM watsonx Code Intelligence
            </p>

            <div className="max-w-4xl">
              <h1 className="text-4xl font-semibold text-white md:text-5xl">
                IBM Code Analyzer
              </h1>

              <p className="mt-5 max-w-3xl text-lg text-[#c6c6c6]">
                Analyze your code using AI-powered security, quality, and
                architecture intelligence. Get findings, metrics, and
                recommendations in one professional report.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/analyze"
                  className="inline-flex items-center bg-[#0f62fe] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0353e9]"
                >
                  Start Analysis
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>

                <a
                  href="https://github.com/ibm"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center border border-[#8d8d8d] bg-white px-6 py-3 text-sm font-semibold text-[#161616] transition hover:bg-[#e8e8e8]"
                >
                  View Documentation
                </a>
              </div>
            </div>
          </div>

          {/* Hero Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3">
            <div className="border-b border-r border-[#e0e0e0] p-5 md:border-b-0">
              <FileSearch className="mb-3 h-6 w-6 text-[#0f62fe]" />
              <p className="text-sm font-semibold text-[#161616]">
                Repository Scan
              </p>
              <p className="mt-1 text-sm text-[#525252]">
                Analyze full Git repositories.
              </p>
            </div>

            <div className="border-b border-r border-[#e0e0e0] p-5 md:border-b-0">
              <BarChart3 className="mb-3 h-6 w-6 text-[#0f62fe]" />
              <p className="text-sm font-semibold text-[#161616]">
                Metrics Dashboard
              </p>
              <p className="mt-1 text-sm text-[#525252]">
                View quality and complexity data.
              </p>
            </div>

            <div className="p-5">
              <Sparkles className="mb-3 h-6 w-6 text-[#0f62fe]" />
              <p className="text-sm font-semibold text-[#161616]">
                AI Recommendations
              </p>
              <p className="mt-1 text-sm text-[#525252]">
                Get actionable improvement guidance.
              </p>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <div key={index} className="border border-[#e0e0e0] bg-white p-5">
              <div className="mb-4">{feature.icon}</div>

              <h3 className="mb-2 text-base font-semibold text-[#161616]">
                {feature.title}
              </h3>

              <p className="text-sm text-[#525252]">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* How It Works */}
        <div className="border border-[#e0e0e0] bg-white">
          <div className="border-b border-[#e0e0e0] px-6 py-5">
            <h2 className="text-2xl font-semibold text-[#161616]">
              How it works
            </h2>
            <p className="mt-1 text-sm text-[#525252]">
              A simple three-step flow from code input to AI-powered report.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3">
            <div className="border-b border-r border-[#e0e0e0] p-6 md:border-b-0">
              <p className="mb-3 text-3xl font-semibold text-[#0f62fe]">01</p>
              <h3 className="mb-2 font-semibold text-[#161616]">
                Submit Code
              </h3>
              <p className="text-sm text-[#525252]">
                Provide a Git URL, paste raw code, or upload a Java/ZIP file.
              </p>
            </div>

            <div className="border-b border-r border-[#e0e0e0] p-6 md:border-b-0">
              <p className="mb-3 text-3xl font-semibold text-[#0f62fe]">02</p>
              <h3 className="mb-2 font-semibold text-[#161616]">
                AI Analysis
              </h3>
              <p className="text-sm text-[#525252]">
                The system scans security, quality, complexity, and architecture.
              </p>
            </div>

            <div className="p-6">
              <p className="mb-3 text-3xl font-semibold text-[#0f62fe]">03</p>
              <h3 className="mb-2 font-semibold text-[#161616]">
                Review Results
              </h3>
              <p className="text-sm text-[#525252]">
                View findings, metrics, AI insights, and download your report.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default HomePage;