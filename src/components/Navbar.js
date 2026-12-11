// components/Navbar.js
import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  Home,
  Briefcase,
  Sparkles,
  Film,
  User,
  ExternalLink,
} from "lucide-react";
import { logNavigationClick, logSocialLinkClick } from "../firebaseUtils";

const navItems = [
  {
    label: "Home",
    path: "/",
    icon: Home,
    match: (pathname) => pathname === "/",
  },
  {
    label: "Professional",
    path: "/category/professional",
    logLabel: "Professional Experience",
    icon: Briefcase,
    match: (pathname) => pathname === "/category/professional",
  },
  {
    label: "Personal",
    path: "/category/personal",
    logLabel: "Personal Projects",
    icon: Sparkles,
    match: (pathname) =>
      pathname.startsWith("/category/") && pathname !== "/category/professional",
  },
  {
    label: "Film Minor",
    path: "/film-minor",
    icon: Film,
    match: (pathname) => pathname === "/film-minor",
  },
  {
    label: "About Me",
    path: "/about",
    icon: User,
    match: (pathname) => pathname === "/about",
  },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  // Close mobile menu on Escape key
  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isMenuOpen]);

  return (
    <>
      {/* Subtle Backdrop Dim when Mobile Drawer is Open */}
      {isMenuOpen && (
        <div
          aria-hidden="true"
          onClick={() => setIsMenuOpen(false)}
          className="md:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity"
        />
      )}

      <nav
        className={`fixed top-0 w-full z-50 px-4 md:px-10 transition-all duration-300 ${
          isScrolled || isMenuOpen
            ? "h-16 bg-[#090b13]/95 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_10px_30px_rgba(0,0,0,0.65)]"
            : "h-[68px] md:h-[72px] bg-gradient-to-b from-[#090b13]/95 via-[#090b13]/65 to-transparent"
        }`}
      >
        <div className="h-full max-w-[1600px] mx-auto flex items-center justify-between">
          {/* Left: Brand Logo + Disney+ Style Navigation Items */}
          <div className="flex items-center space-x-8 lg:space-x-10">
            <Link
              to="/"
              className="group relative flex items-center select-none flex-shrink-0"
              onClick={() => logNavigationClick("WBRH+ Logo", "/", "navbar")}
            >
              <span
                className="text-2xl md:text-[26px] font-extrabold tracking-tight text-white"
                style={{
                  fontFamily: "'Montserrat', 'Plus Jakarta Sans', sans-serif",
                }}
              >
                WBRH
              </span>
              <span className="text-2xl md:text-[28px] font-light text-[#38bdf8] ml-0.5 drop-shadow-[0_0_10px_rgba(56,189,248,0.65)] group-hover:scale-110 transition-transform">
                +
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = item.match(location.pathname);

                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() =>
                      logNavigationClick(
                        item.logLabel || item.label,
                        item.path,
                        "navbar_desktop"
                      )
                    }
                    className="group relative flex items-center gap-2 py-2 text-[13px] font-bold uppercase tracking-[0.12em] text-gray-200 hover:text-white transition-colors whitespace-nowrap"
                  >
                    <Icon
                      size={15}
                      className={`transition-colors duration-200 ${
                        isActive
                          ? "text-[#38bdf8]"
                          : "text-gray-400 group-hover:text-white"
                      }`}
                    />
                    <span className={isActive ? "text-white" : ""}>
                      {item.label}
                    </span>
                    {/* Disney+ Sliding Underline */}
                    <span
                      className={`absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full bg-gradient-to-r from-white via-white to-[#38bdf8] transition-all duration-300 origin-left ${
                        isActive
                          ? "scale-x-100 opacity-100"
                          : "scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100"
                      }`}
                    />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Right: Disney+ Profile Switcher Pill & Mobile Menu Toggle */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <Link
              to="/about"
              onClick={() =>
                logNavigationClick("Profile Avatar", "/about", "navbar")
              }
              className="flex items-center gap-2.5 p-1 sm:pl-3 sm:pr-1.5 sm:py-1 rounded-full bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 hover:border-white/25 transition-all duration-200 group"
              title="Bailey Harrell · About Me"
            >
              <span className="text-xs font-semibold text-gray-300 group-hover:text-white transition-colors hidden lg:inline">
                Bailey Harrell
              </span>
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#00b4d8] via-[#0284c7] to-[#1e3a8a] flex items-center justify-center text-xs font-extrabold text-white shadow-[0_0_12px_rgba(0,180,216,0.4)] ring-2 ring-white/20 group-hover:ring-white/60 transition-all">
                BH
              </div>
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-white p-2 rounded-lg bg-white/[0.06] hover:bg-white/15 border border-white/15 transition-colors"
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden mt-2.5 py-3.5 px-3.5 bg-[#0d111e]/98 backdrop-blur-2xl rounded-2xl border border-white/15 shadow-[0_24px_50px_rgba(0,0,0,0.85)]">
            <div className="flex flex-col space-y-1.5">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = item.match(location.pathname);

                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => {
                      setIsMenuOpen(false);
                      logNavigationClick(
                        item.logLabel || item.label,
                        item.path,
                        "navbar_mobile"
                      );
                    }}
                    className={`flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-bold uppercase tracking-[0.08em] transition-all ${
                      isActive
                        ? "bg-[#00b4d8]/15 text-white border border-[#00b4d8]/35 shadow-[0_0_16px_rgba(0,180,216,0.12)]"
                        : "text-gray-300 hover:bg-white/5 hover:text-white border border-transparent"
                    }`}
                  >
                    <Icon
                      size={18}
                      className={isActive ? "text-[#38bdf8]" : "text-gray-400"}
                    />
                    <span className="flex-grow">
                      {item.logLabel || item.label}
                    </span>
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-[#38bdf8] shadow-[0_0_8px_rgba(56,189,248,0.8)]" />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Quick Social Row inside Mobile Menu */}
            <div className="mt-3.5 pt-3 border-t border-white/10 grid grid-cols-2 gap-2">
              <a
                href="https://www.linkedin.com/in/william-bailey-rankin-harrell/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  setIsMenuOpen(false);
                  logSocialLinkClick(
                    "LinkedIn",
                    "https://www.linkedin.com/in/william-bailey-rankin-harrell/",
                    "mobile_menu"
                  );
                }}
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/10 border border-white/10 text-xs font-bold text-gray-200 transition-colors"
              >
                <span>LinkedIn</span>
                <ExternalLink size={12} className="text-gray-400" />
              </a>
              <a
                href="https://github.com/bharrell1013"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  setIsMenuOpen(false);
                  logSocialLinkClick(
                    "GitHub",
                    "https://github.com/bharrell1013",
                    "mobile_menu"
                  );
                }}
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/10 border border-white/10 text-xs font-bold text-gray-200 transition-colors"
              >
                <span>GitHub</span>
                <ExternalLink size={12} className="text-gray-400" />
              </a>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
