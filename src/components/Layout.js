import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import { logNavigationClick, logSocialLinkClick } from "../firebaseUtils";

const Layout = ({ children }) => {
  const { pathname } = useLocation();

  // Scroll to top smoothly on route changes
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col justify-between">
      <Navbar />
      <main className="flex-grow">{children}</main>

      {/* Disney+ Style Platform Footer */}
      <footer className="mt-20 bg-[#090b13] border-t border-white/[0.06] py-10 px-6 md:px-12 text-center text-gray-400">
        <div className="max-w-5xl mx-auto flex flex-col items-center space-y-5">
          <Link
            to="/"
            onClick={() => logNavigationClick("Footer Logo", "/")}
            className="group relative inline-flex items-center select-none"
          >
            <span
              className="text-xl font-extrabold tracking-tight text-white"
              style={{ fontFamily: "'Montserrat', 'Plus Jakarta Sans', sans-serif" }}
            >
              WBRH
            </span>
            <span className="text-xl font-light text-[#38bdf8] ml-0.5">+</span>
          </Link>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-gray-400">
            <Link
              to="/"
              className="hover:text-white transition-colors"
              onClick={() => logNavigationClick("Footer Home", "/")}
            >
              Home
            </Link>
            <Link
              to="/category/professional"
              className="hover:text-white transition-colors"
              onClick={() =>
                logNavigationClick(
                  "Footer Professional",
                  "/category/professional"
                )
              }
            >
              Professional Experience
            </Link>
            <Link
              to="/category/personal"
              className="hover:text-white transition-colors"
              onClick={() =>
                logNavigationClick("Footer Personal", "/category/personal")
              }
            >
              Personal Projects
            </Link>
            <Link
              to="/film-minor"
              className="hover:text-white transition-colors"
              onClick={() => logNavigationClick("Footer Film", "/film-minor")}
            >
              Film Minor
            </Link>
            <Link
              to="/about"
              className="hover:text-white transition-colors"
              onClick={() => logNavigationClick("Footer About", "/about")}
            >
              About Me
            </Link>
            <a
              href="https://www.linkedin.com/in/william-bailey-rankin-harrell/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
              onClick={() =>
                logSocialLinkClick(
                  "LinkedIn (Footer)",
                  "https://www.linkedin.com/in/william-bailey-rankin-harrell/"
                )
              }
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/bharrell1013"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
              onClick={() =>
                logSocialLinkClick(
                  "GitHub (Footer)",
                  "https://github.com/bharrell1013"
                )
              }
            >
              GitHub
            </a>
            <Link
              to="/privacy-policy"
              className="hover:text-white transition-colors"
              onClick={() =>
                logNavigationClick("Footer Privacy", "/privacy-policy")
              }
            >
              Privacy Policy
            </Link>
          </div>

          <p className="text-[11px] text-gray-500 max-w-md leading-relaxed">
            © {new Date().getFullYear()} Bailey Harrell · WBRH+ Streaming
            Portfolio Experience. Built with React, Tailwind CSS &amp; Firebase.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;