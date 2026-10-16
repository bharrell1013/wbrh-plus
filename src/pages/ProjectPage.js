// pages/ProjectPage.js
import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  ExternalLink,
  Github,
  Download,
  Sparkles,
  Layers,
  CheckCircle2,
  ZoomIn,
  X,
  ChevronLeft,
  ChevronRight,
  Lock,
  Cpu,
} from "lucide-react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebaseConfig";
import { localProjects } from "../data/localProjects";

const isContainedHeroArtwork = (project) => {
  if (!project) return false;
  if (project.imageFit === "contain") return true;
  const key = `${project.id || ""} ${project.title || ""} ${
    project.imageUrl || ""
  }`.toLowerCase();
  return (
    key.includes("wbrh") ||
    key.includes("ourshelves") ||
    key.includes("pokemon") ||
    key.includes("gamequill") ||
    key.includes("stardew") ||
    key.includes("hailey") ||
    key.includes("dotnetmaui") ||
    key.includes("traffic")
  );
};

// Tab Button Component (Disney+ Underline Style)
const TabButton = ({ active, children, badge, onClick }) => (
  <button
    onClick={onClick}
    className={`relative py-4 text-sm md:text-base font-extrabold uppercase tracking-[0.14em] transition-colors flex items-center gap-2 ${
      active ? "text-white" : "text-gray-400 hover:text-gray-200"
    }`}
  >
    <span>{children}</span>
    {badge !== undefined && (
      <span
        className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
          active
            ? "bg-[#38bdf8]/20 text-[#38bdf8] border border-[#38bdf8]/40"
            : "bg-white/[0.06] text-gray-400"
        }`}
      >
        {badge}
      </span>
    )}
    <span
      className={`absolute bottom-0 left-0 right-0 h-[3px] rounded-t-full bg-white transition-all duration-300 ${
        active ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
      }`}
    />
  </button>
);

const ProjectPage = () => {
  const { projectId } = useParams();
  const [activeTab, setActiveTab] = useState("details");
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    const fetchProject = async () => {
      try {
        setLoading(true);
        setError(null);

        // Check local projects first (including any slug aliases)
        const localProject = localProjects.find(
          (p) => p.id === projectId || p.aliases?.includes(projectId)
        );
        if (localProject) {
          setProject(localProject);
          const hasImages =
            Array.isArray(localProject.images) &&
            localProject.images.length > 0;
          setActiveTab(hasImages ? "images" : "details");
          setLoading(false);
          return;
        }

        const projectRef = doc(db, "projects", projectId);
        const projectSnap = await getDoc(projectRef);

        if (projectSnap.exists()) {
          const data = projectSnap.data();
          const normalizedTitle =
            typeof data.title === "string" && data.title.includes("Trafflic")
              ? data.title.replace("Trafflic", "Traffic")
              : data.title;

          const projectData = {
            id: projectSnap.id,
            ...data,
            title: normalizedTitle,
            createdAt: data.createdAt?.toDate
              ? data.createdAt.toDate()
              : data.createdAt,
          };
          setProject(projectData);
          const hasImages =
            Array.isArray(projectData.images) && projectData.images.length > 0;
          setActiveTab(hasImages ? "images" : "details");
        } else {
          setError("Project not found");
        }
      } catch (err) {
        console.error("Error fetching project:", err);
        setError("Error loading project");
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [projectId]);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    if (lightboxIndex === null || !project?.images?.length) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev + 1) % project.images.length);
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex(
          (prev) => (prev - 1 + project.images.length) % project.images.length
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, project]);

  const needsContain = isContainedHeroArtwork(project);

  if (loading) {
    return (
      <div className="min-h-screen pt-24 px-6 md:px-12 max-w-7xl mx-auto space-y-8 animate-pulse">
        <div className="h-[460px] rounded-2xl bg-white/[0.04] border border-white/10" />
        <div className="h-12 w-64 rounded-lg bg-white/[0.04]" />
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
        <h1 className="text-2xl font-bold text-white mb-3">
          {error || "Project not found"}
        </h1>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white text-[#090b13] font-bold text-sm hover:bg-[#38bdf8] transition-colors"
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>
      </div>
    );
  }

  const projectYear = project.createdAt
    ? new Date(project.createdAt).getFullYear()
    : null;
  const isProfessional = project.categoryId === "professional";
  const imageCount = Array.isArray(project.images) ? project.images.length : 0;
  const backLink = isProfessional
    ? "/category/professional"
    : "/category/personal";
  const backLabel = isProfessional
    ? "Professional Experience"
    : "Personal Projects";

  return (
    <div className="min-h-screen pt-16">
      {/* Disney+ Feature Title Hero Section */}
      <div className="relative w-full min-h-[520px] md:min-h-[600px] flex flex-col justify-end overflow-hidden border-b border-white/[0.08] bg-[#090b13]">
        {/* Background Artwork Stage */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          {/* Ambient Blurred Color Backdrop */}
          {project.imageUrl && (
            <img
              src={project.imageUrl}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover scale-125 blur-3xl opacity-30 select-none pointer-events-none"
            />
          )}

          {/* Main Right-Biased Artwork */}
          <div className="absolute inset-y-0 right-0 w-full md:w-[65%] h-full flex items-center justify-center">
            <img
              src={project.imageUrl || "/api/placeholder/1200/600"}
              alt={project.title}
              className={`w-full h-full ${
                needsContain
                  ? "object-contain p-8 md:p-16"
                  : "object-cover object-center"
              }`}
            />
          </div>

          {/* Multi-layer Disney+ Vignettes */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#090b13] via-[#090b13]/95 via-42% to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0e111a] via-[#090b13]/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#090b13]/70 via-transparent to-transparent" />
        </div>

        {/* Hero Foreground Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pt-10 pb-12 w-full">
          {/* Breadcrumb Back Link */}
          <Link
            to={backLink}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back to {backLabel}</span>
          </Link>

          <div className="max-w-3xl">
            {/* Disney+ Metadata Badges */}
            <div className="flex flex-wrap items-center gap-2.5 mb-3.5">
              {project.role ? (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#00b4d8]/20 border border-[#00b4d8]/40 rounded-md text-xs font-extrabold uppercase tracking-wider text-[#38bdf8]">
                  <Sparkles size={12} />
                  {project.role}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#00b4d8]/20 border border-[#00b4d8]/40 rounded-md text-xs font-extrabold uppercase tracking-wider text-[#38bdf8]">
                  <Sparkles size={12} />
                  WBRH+ Original
                </span>
              )}

              {projectYear && (
                <span className="px-2.5 py-1 bg-white/10 border border-white/15 rounded text-xs font-bold text-white">
                  {projectYear}
                </span>
              )}

              {project.features?.length > 0 && (
                <span className="px-2.5 py-1 bg-white/[0.06] border border-white/10 rounded text-xs font-semibold text-gray-300">
                  {project.features.length}{" "}
                  {isProfessional ? "Engineered Modules" : "Key Features"}
                </span>
              )}
            </div>

            {/* Title */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-extrabold text-white mb-2.5 leading-[1.08] tracking-tight drop-shadow-lg">
              {project.title}
            </h1>

            {/* Subtitle */}
            {project.subtitle && (
              <p className="text-[#38bdf8] text-sm md:text-base font-semibold mb-4 tracking-wide">
                {project.subtitle}
              </p>
            )}

            {/* Description */}
            <p className="text-gray-200 text-base md:text-lg mb-6 leading-relaxed max-w-2xl">
              {project.description}
            </p>

            {/* Compact Tech Pill Row (No duplicate bullet text line!) */}
            {project.technologies?.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-7">
                {project.technologies.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-white/[0.07] border border-white/15 rounded-md text-xs font-semibold text-gray-200 backdrop-blur-md"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Disney+ Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5">
              {project.links?.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-white text-[#090b13] font-extrabold text-xs md:text-sm uppercase tracking-wider rounded-lg hover:bg-[#38bdf8] transition-colors shadow-[0_8px_25px_rgba(0,0,0,0.5)]"
                >
                  <ExternalLink size={16} />
                  <span>Launch Live Site</span>
                </a>
              )}

              {project.links?.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-extrabold text-xs md:text-sm uppercase tracking-wider rounded-lg backdrop-blur-md transition-all"
                >
                  <Github size={16} />
                  <span>Source Code</span>
                </a>
              )}

              {project.downloadUrl && (
                <a
                  href={project.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#00b4d8] hover:bg-[#38bdf8] text-[#090b13] font-extrabold text-xs md:text-sm uppercase tracking-wider rounded-lg transition-colors shadow-lg"
                >
                  <Download size={16} />
                  <span>Download Build</span>
                </a>
              )}

              {project.links?.collectr && (
                <a
                  href={project.links.collectr}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-gradient-to-r from-sky-500 to-cyan-400 text-[#090b13] font-extrabold text-xs md:text-sm uppercase tracking-wider rounded-lg hover:from-sky-400 hover:to-cyan-300 transition-all shadow-lg"
                >
                  <Sparkles size={16} />
                  <span>Bonus: My Collection</span>
                </a>
              )}

              {!project.links?.live &&
                !project.links?.github &&
                !project.downloadUrl && (
                  <button
                    onClick={() => {
                      setActiveTab("details");
                      document
                        .getElementById("project-tabs-anchor")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-white text-[#090b13] font-extrabold text-xs md:text-sm uppercase tracking-wider rounded-lg hover:bg-[#38bdf8] transition-colors shadow-[0_8px_25px_rgba(0,0,0,0.5)]"
                  >
                    <Layers size={16} />
                    <span>Explore Architecture</span>
                  </button>
                )}
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div
        id="project-tabs-anchor"
        className="border-b border-white/10 bg-[#0b0e17]/60 backdrop-blur-md sticky top-16 z-30"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex space-x-8">
            {imageCount > 0 ? (
              <>
                <TabButton
                  active={activeTab === "images"}
                  badge={imageCount}
                  onClick={() => setActiveTab("images")}
                >
                  Screenshots &amp; Media
                </TabButton>
                <TabButton
                  active={activeTab === "details"}
                  onClick={() => setActiveTab("details")}
                >
                  Details &amp; Architecture
                </TabButton>
              </>
            ) : (
              <>
                <TabButton
                  active={activeTab === "details"}
                  onClick={() => setActiveTab("details")}
                >
                  Details &amp; Architecture
                </TabButton>
                <TabButton
                  active={activeTab === "images"}
                  onClick={() => setActiveTab("images")}
                >
                  Screenshots &amp; Media
                </TabButton>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-10">
        {activeTab === "images" && (
          <>
            {project.imagesNote ? (
              <div className="flex flex-col items-center justify-center py-16 px-6 bg-gradient-to-b from-[#181c2b]/80 to-[#10131e]/80 rounded-2xl border border-white/10 max-w-3xl mx-auto text-center disney-card-shadow">
                <div className="w-12 h-12 rounded-full bg-[#38bdf8]/15 border border-[#38bdf8]/30 flex items-center justify-center text-[#38bdf8] mb-4">
                  <Lock size={22} />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">
                  Internal Enterprise Platform
                </h3>
                <p className="text-gray-300 text-base mb-6 max-w-xl leading-relaxed">
                  {project.imagesNote}
                </p>
                <button
                  onClick={() => setActiveTab("details")}
                  className="px-6 py-3 bg-white text-[#090b13] hover:bg-[#38bdf8] font-extrabold text-xs uppercase tracking-wider rounded-lg transition-colors"
                >
                  View Technical Details &amp; Highlights
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {project.images?.map((image, index) => (
                  <div
                    key={index}
                    onClick={() => setLightboxIndex(index)}
                    className="group cursor-pointer bg-gradient-to-b from-[#1a1f30] to-[#111420] rounded-2xl overflow-hidden border border-white/10 hover:border-[#38bdf8]/60 transition-all duration-300 disney-card-shadow hover:disney-card-shadow-hover flex flex-col"
                  >
                    {/* Taller Media Stage with Blurred Ambient Backdrop so Portrait Mobile Screenshots Shine */}
                    <div className="relative h-72 sm:h-80 w-full overflow-hidden bg-[#0b0e17] flex items-center justify-center p-3">
                      {image.url && (
                        <img
                          src={image.url}
                          alt=""
                          aria-hidden="true"
                          className="absolute inset-0 w-full h-full object-cover scale-125 blur-2xl opacity-35 select-none pointer-events-none"
                        />
                      )}
                      <img
                        src={image.url || "/api/placeholder/300/200"}
                        alt={image.title || `Project screenshot ${index + 1}`}
                        loading="lazy"
                        decoding="async"
                        className="relative z-10 max-h-full max-w-full object-contain rounded-lg shadow-2xl transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <div className="absolute top-3 right-3 z-20 p-2 rounded-full bg-black/60 border border-white/15 text-white opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-md">
                        <ZoomIn size={16} />
                      </div>
                    </div>

                    {(image.title || image.description) && (
                      <div className="p-5 border-t border-white/[0.06] flex-grow flex flex-col justify-between">
                        <div>
                          {image.title && (
                            <h3 className="text-white font-bold text-base mb-1 group-hover:text-[#38bdf8] transition-colors">
                              {image.title}
                            </h3>
                          )}
                          {image.description && (
                            <p className="text-gray-400 text-sm leading-relaxed">
                              {image.description}
                            </p>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
                {(!project.images || project.images.length === 0) && (
                  <div className="text-gray-400">No screenshots available.</div>
                )}
              </div>
            )}
          </>
        )}

        {activeTab === "details" && (
          <div className="text-white space-y-12">
            {/* Key Features / Engineering Highlights */}
            {project.features && project.features.length > 0 && (
              <div>
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#00b4d8]/15 border border-[#00b4d8]/35 text-[#38bdf8] text-[11px] font-extrabold uppercase tracking-[0.14em]">
                    <Layers size={12} />
                    {isProfessional ? "System Modules" : "Highlights"}
                  </span>
                </div>
                <h2 className="text-2xl md:text-3xl font-extrabold mb-6 tracking-tight">
                  {isProfessional
                    ? "Engineering Highlights & Sub-Projects"
                    : "Key Features"}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {project.features.map((feature, idx) => {
                    const colonIndex = feature.indexOf(":");
                    const hasLabel = colonIndex > 0 && colonIndex < 65;

                    if (hasLabel) {
                      const label = feature.slice(0, colonIndex);
                      const body = feature.slice(colonIndex + 1).trim();
                      return (
                        <div
                          key={idx}
                          className="bg-gradient-to-b from-[#1a1f30]/90 to-[#121622]/90 border border-white/10 hover:border-[#38bdf8]/40 transition-colors rounded-xl p-5 md:p-6 flex flex-col space-y-2.5 shadow-lg"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <h3 className="text-base md:text-lg font-extrabold text-[#38bdf8] leading-snug">
                              {label}
                            </h3>
                            <span className="text-xs font-bold text-gray-500 bg-white/[0.04] px-2 py-0.5 rounded border border-white/[0.06]">
                              0{idx + 1}
                            </span>
                          </div>
                          <p className="text-gray-300 text-sm md:text-[15px] leading-relaxed">
                            {body}
                          </p>
                        </div>
                      );
                    }

                    return (
                      <div
                        key={idx}
                        className="bg-gradient-to-b from-[#1a1f30]/90 to-[#121622]/90 border border-white/10 rounded-xl p-5 flex items-start gap-3.5 shadow-lg"
                      >
                        <CheckCircle2
                          size={18}
                          className="text-[#38bdf8] flex-shrink-0 mt-0.5"
                        />
                        <span className="text-gray-200 text-sm md:text-[15px] leading-relaxed">
                          {feature}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Feature Case Studies */}
            {project.caseStudies && project.caseStudies.length > 0 && (
              <div className="pt-4">
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-sky-500/15 border border-sky-400/30 text-sky-300 text-[11px] font-extrabold uppercase tracking-[0.14em]">
                    <Cpu size={12} />
                    Deep Dives
                  </span>
                </div>
                <h2 className="text-2xl md:text-3xl font-extrabold mb-6 tracking-tight">
                  Feature Case Studies
                </h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {project.caseStudies.map((cs) => (
                    <div
                      key={cs.id || cs.title}
                      className="bg-gradient-to-b from-[#1a1f30]/90 to-[#121521]/90 border border-white/10 rounded-2xl p-6 md:p-7 space-y-4 disney-card-shadow"
                    >
                      <div>
                        {cs.subtitle && (
                          <div className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#38bdf8] mb-1.5">
                            {cs.subtitle}
                          </div>
                        )}
                        <h3 className="text-xl font-extrabold text-white">
                          {cs.title}
                        </h3>
                      </div>
                      <div className="p-3.5 rounded-xl bg-black/25 border border-white/[0.06]">
                        <h4 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1">
                          Problem Statement
                        </h4>
                        <p className="text-gray-200 text-sm leading-relaxed">
                          {cs.problem}
                        </p>
                      </div>
                      {cs.architecture && cs.architecture.length > 0 && (
                        <div>
                          <h4 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">
                            Architecture &amp; Implementation
                          </h4>
                          <ul className="space-y-2 text-gray-300 text-sm leading-relaxed">
                            {cs.architecture.map((point, i) => (
                              <li key={i} className="flex items-start gap-2.5">
                                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#38bdf8] flex-shrink-0" />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Download Section if applicable */}
            {project.downloadUrl && (
              <div className="bg-gradient-to-r from-[#1a1f30] to-[#121622] border border-white/10 rounded-2xl p-6 md:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold mb-1">
                    Run Locally on Your Machine
                  </h2>
                  <p className="text-gray-300 text-sm">
                    Download the packaged project archive to explore and run it
                    locally.
                  </p>
                </div>
                <a
                  href={project.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#00b4d8] hover:bg-[#38bdf8] text-[#090b13] font-extrabold text-xs uppercase tracking-wider rounded-lg transition-colors flex-shrink-0"
                >
                  <Download size={16} />
                  <span>Download ZIP</span>
                </a>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox Modal for Screenshots */}
      {lightboxIndex !== null && project.images?.[lightboxIndex] && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 md:p-10"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            onClick={() => setLightboxIndex(null)}
            aria-label="Close preview"
            className="absolute top-5 right-5 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-colors"
          >
            <X size={22} />
          </button>

          {project.images.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex(
                    (prev) =>
                      (prev - 1 + project.images.length) % project.images.length
                  );
                }}
                aria-label="Previous image"
                className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-colors"
              >
                <ChevronLeft size={26} />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex(
                    (prev) => (prev + 1) % project.images.length
                  );
                }}
                aria-label="Next image"
                className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-colors"
              >
                <ChevronRight size={26} />
              </button>
            </>
          )}

          <div
            className="max-w-5xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={project.images[lightboxIndex].url}
              alt={
                project.images[lightboxIndex].title ||
                `Screenshot ${lightboxIndex + 1}`
              }
              className="max-h-[75vh] max-w-full object-contain rounded-xl border border-white/15 shadow-2xl"
            />
            {(project.images[lightboxIndex].title ||
              project.images[lightboxIndex].description) && (
              <div className="mt-4 text-center max-w-2xl">
                {project.images[lightboxIndex].title && (
                  <h3 className="text-lg font-bold text-white">
                    {project.images[lightboxIndex].title}
                  </h3>
                )}
                {project.images[lightboxIndex].description && (
                  <p className="text-sm text-gray-300 mt-1">
                    {project.images[lightboxIndex].description}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectPage;
