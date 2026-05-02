import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Code2, Home, FileSearch } from "lucide-react";

const Navigation = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-[#161616] border-b border-[#393939]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between h-14 items-center">

          {/* LEFT - Logo */}
          <Link to="/" className="flex items-center gap-2">
            <Code2 className="h-7 w-7 text-[#0f62fe]" />
            <span className="text-white font-semibold text-lg tracking-wide">
              IBM Code Analyzer
            </span>
          </Link>

          {/* RIGHT - Menu */}
          <div className="flex items-center gap-6">

            {/* HOME */}
            <Link
              to="/"
              className={`relative flex items-center gap-2 text-sm font-medium transition ${
                isActive("/")
                  ? "text-white"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <Home className="h-4 w-4" />
              Home

              {isActive("/") && (
                <span className="absolute -bottom-[14px] left-0 w-full h-[2px] bg-[#0f62fe]" />
              )}
            </Link>

            {/* ANALYZE */}
            <Link
              to="/analyze"
              className={`relative flex items-center gap-2 text-sm font-medium transition ${
                isActive("/analyze")
                  ? "text-white"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <FileSearch className="h-4 w-4" />
              Analyze

              {isActive("/analyze") && (
                <span className="absolute -bottom-[14px] left-0 w-full h-[2px] bg-[#0f62fe]" />
              )}
            </Link>

          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;