import React from "react";
import { Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#e0e0e0] bg-[#161616] text-[#c6c6c6] mt-10">
      <div className="max-w-7xl mx-auto px-6 py-5">

        {/* TOP SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">

          {/* BRAND */}
          <div>
            <h2 className="text-white text-lg font-semibold mb-3">
              IBM Code Analyzer
            </h2>
            <p className="text-sm text-[#8d8d8d]">
              AI-powered code analysis using IBM watsonx.ai.  
              Detect issues, improve quality, and get intelligent insights.
            </p>
          </div>

          {/* LINKS */}
          <div>
            <h3 className="text-white font-semibold mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/" className="hover:text-white transition">
                  Home
                </a>
              </li>
              <li>
                <a href="/analyze" className="hover:text-white transition">
                  Analyze
                </a>
              </li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-white font-semibold mb-3">Connect</h3>

            <div className="flex items-center gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition"
              >
                <Github size={20} />
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition"
              >
                <Linkedin size={20} />
              </a>

              <a
                href="mailto:your@email.com"
                className="hover:text-white transition"
              >
                <Mail size={20} />
              </a>
            </div>

            <p className="text-sm text-[#8d8d8d] mt-3">
              Contact for queries & collaboration
            </p>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="border-t border-[#393939] pt-5 flex flex-col md:flex-row justify-between items-center text-sm text-[#8d8d8d]">
          <p>© {year} IBM Code Analyzer. All rights reserved.</p>

          <p className="mt-2 md:mt-0">
            Built with React + Spring Boot + watsonx.ai
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;