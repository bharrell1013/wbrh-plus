import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { logProjectClick } from "../firebaseUtils";
import { ChevronLeft, ChevronRight, Play, Sparkles } from "lucide-react";

const isContainedArtwork = (project) => {
  if (!project) return false;
  if (project.imageFit === "contain") return true;
  const idAndTitle = `${project.id || ""} ${project.title || ""} ${
    project.imageUrl || ""
  }`.toLowerCase();
  return (
    idAndTitle.includes("wbrh") ||
    idAndTitle.includes("ourshelves") ||
    idAndTitle.includes("pokemon") ||
    idAndTitle.includes("gamequill") ||
    idAndTitle.includes("stardew") ||
    idAndTitle.includes("hailey") ||
    idAndTitle.includes("dotnetmaui") ||
    idAndTitle.includes("traffic")
  );
};

const HeroSlider = ({ projects = [] }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Auto-scroll functionality
  useEffect(() => {
    if (!isHovered && projects.length > 1) {
      const timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % projects.length);
      }, 6500);
      return () => clearInterval(timer);
    }
  }, [isHovered, projects.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % projects.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + projects.length) % projects.length);
  };

  if (!projects.length) return null;

  return (
    <div className="w-full max-w-[1600px] mx-auto px-4 md:px-12 pt-5 pb-6">
      <div
        className="group relative w-full rounded-2xl overflow-hidden disney-card-shadow border border-white/15 hover:border-white/30 transition-all duration-500 bg-[#0b0e17]"
        style={{ height: "clamp(340px, 52vh, 540px)" }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Slides */}
        <div className="relative w-full h-full">
          {projects.map((project, index) => {
            const needsContain = isContainedArtwork(project);
            const isProfessional = project.categoryId === "professional";
            const projectYear = project.createdAt
              ? new Date(project.createdAt).getFullYear()
              : null;

            return (
              <Link
                key={project.id}
                to={`/project/${project.id}`}
                className={`block absolute inset-0 transition-opacity duration-700 ease-out ${
                  index === currentSlide
                    ? "opacity-100 z-10 pointer-events-auto"
                    : "opacity-0 z-0 pointer-events-none"
                }`}
                onClick={() => logProjectClick(project)}
              >
                <div className="relative w-full h-full overflow-hidden bg-[#0b0e17]">
                  {/* Ambient Blurred Color Backdrop */}
                  {project.imageUrl && (
                    <img
                      src={project.imageUrl}
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 w-full h-full object-cover scale-125 blur-2xl opacity-30 select-none pointer-events-none"
                    />
                  )}

                  {/* Primary Artwork Stage (shifted top on mobile and right on desktop so left typography is always crisp) */}
                  <div className="absolute inset-x-0 top-0 h-[62%] md:inset-y-0 md:left-auto md:right-0 md:w-[66%] md:h-full flex items-center justify-center overflow-hidden">
                    <img
                      src={project.imageUrl || "/api/placeholder/1920/1080"}
                      alt={project.title}
                      className={`w-full h-full transition-transform duration-1000 ease-out group-hover:scale-[1.03] ${
                        needsContain
                          ? "object-contain p-6 md:p-12 md:object-center"
                          : "object-cover object-center"
                      }`}
                    />
                  </div>

                  {/* Multi-Stop Disney+ Vignette Gradients */}
                  <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-[#0b0e17] via-[#0b0e17]/95 via-40% to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0e17] via-[#0b0e17]/90 via-45% md:via-[#0b0e17]/30 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-b from-[#090b13]/50 via-transparent to-transparent" />

                  {/* Left Content Column */}
                  <div className="relative z-10 h-full flex flex-col justify-end md:justify-center px-6 sm:px-10 md:px-14 pb-12 md:pb-8 max-w-2xl lg:max-w-3xl">
                    {/* Metadata Pill Strip */}
                    <div className="flex flex-wrap items-center gap-2.5 mb-3">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#00b4d8]/20 border border-[#00b4d8]/40 text-[#38bdf8] text-[11px] font-extrabold uppercase tracking-[0.14em]">
                        <Sparkles size={11} />
                        {isProfessional
                          ? "D.R. Horton · Enterprise"
                          : "WBRH+ Featured"}
                      </span>
                      {projectYear && (
                        <span className="px-2 py-0.5 rounded bg-white/10 text-gray-200 text-xs font-semibold">
                          {projectYear}
                        </span>
                      )}
                      {project.subtitle && (
                        <span className="hidden sm:inline text-xs md:text-sm text-gray-300/90 font-medium truncate max-w-md">
                          {project.subtitle.split("·")[0].trim()}
                        </span>
                      )}
                    </div>

                    {/* Title */}
                    <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-white mb-2.5 md:mb-3.5 drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)] leading-[1.1] tracking-tight">
                      {project.title}
                    </h2>

                    {/* Description */}
                    <p className="text-gray-200/90 text-xs sm:text-sm md:text-base lg:text-[17px] leading-relaxed line-clamp-2 md:line-clamp-3 mb-5 md:mb-6 max-w-xl drop-shadow">
                      {project.description}
                    </p>

                    {/* Action Bar & Tech Stack Pills */}
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-2 bg-white text-[#090b13] px-5 py-2.5 md:px-6 md:py-3 rounded-lg font-extrabold text-xs md:text-sm uppercase tracking-wider hover:bg-[#38bdf8] hover:text-[#090b13] transition-colors shadow-[0_8px_20px_rgba(0,0,0,0.45)]">
                        <Play size={15} className="fill-current" />
                        Explore Project
                      </span>

                      {project.technologies?.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="hidden sm:inline-block px-3 py-2 bg-white/[0.07] border border-white/15 rounded-lg text-gray-200 text-xs font-semibold backdrop-blur-md"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Navigation Arrows */}
        {projects.length > 1 && (
          <>
            <button
              onClick={(e) => {
                e.preventDefault();
                prevSlide();
              }}
              aria-label="Previous slide"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/40 hover:bg-black/70 border border-white/10 hover:border-white/30 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 backdrop-blur-sm"
            >
              <ChevronLeft size={28} />
            </button>
            <button
              onClick={(e) => {
                e.preventDefault();
                nextSlide();
              }}
              aria-label="Next slide"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/40 hover:bg-black/70 border border-white/10 hover:border-white/30 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 backdrop-blur-sm"
            >
              <ChevronRight size={28} />
            </button>
          </>
        )}

        {/* Disney+ Pagination Pill Indicators */}
        <div className="absolute bottom-4 right-6 md:right-10 z-20 flex items-center space-x-2">
          {projects.map((proj, index) => (
            <button
              key={proj.id || index}
              aria-label={`Go to slide ${index + 1}`}
              onClick={(e) => {
                e.preventDefault();
                setCurrentSlide(index);
              }}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? "bg-white w-7 shadow-[0_0_8px_rgba(255,255,255,0.8)]"
                  : "bg-white/35 hover:bg-white/60 w-2"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default HeroSlider;
