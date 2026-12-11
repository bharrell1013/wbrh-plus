// pages/CategoryPage.js
import React, { useState, useEffect } from "react";
import { useParams, Link, useLocation } from "react-router-dom";
import { ArrowLeft, Layers, Cpu, ExternalLink, Briefcase } from "lucide-react";
import {
  getCategoryByDocId,
  getProjects,
  reportResolvedPageView,
  logNavigationClick,
  logProjectClick,
} from "../firebaseUtils";
import {
  localCategories,
  localProjects,
  featureCaseStudies,
  currentRole,
} from "../data/localProjects";
import { sanitizeAssetUrl } from "../utils/security";
import ProjectTile from "../components/ProjectTile";

const CategoryPage = () => {
  const { categoryId } = useParams();
  const { pathname } = useLocation();
  const [category, setCategory] = useState(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        // 1. Check local categories first
        const localCategory = localCategories.find((c) => c.id === categoryId);
        if (localCategory) {
          setCategory(localCategory);

          if (categoryId === "professional") {
            const categoryProjects = localProjects.filter(
              (p) => p.categoryId === "professional"
            );
            setProjects(categoryProjects);
          } else if (categoryId === "personal") {
            const firebaseProjects = await getProjects();
            const allProjects = [...localProjects, ...firebaseProjects];
            const personalProjects = allProjects.filter(
              (p) => p.categoryId !== "professional"
            );
            setProjects(personalProjects);
          } else {
            const categoryProjects = localProjects.filter(
              (p) => p.categoryId === categoryId
            );
            setProjects(categoryProjects);
          }

          setLoading(false);
          return;
        }

        // 2. Fallback to Firebase
        const categoryData = await getCategoryByDocId(categoryId);
        setCategory(categoryData);

        const projectsData = await getProjects(categoryId);
        setProjects(projectsData);
      } catch (error) {
        console.error("Error fetching category data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [categoryId]);

  // Report human-readable category page title to Firebase Analytics
  useEffect(() => {
    if (category?.title) {
      reportResolvedPageView({
        pagePath: pathname,
        pageTitle: `Category: ${category.title}`,
        documentTitle: `${category.title} | WBRH+`,
        pageSection: "category",
      });
    }
  }, [category, pathname]);

  if (loading) {
    return (
      <div className="min-h-screen pt-20 md:pt-24 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto space-y-6 md:space-y-8 animate-pulse">
        <div className="h-40 md:h-44 rounded-2xl bg-white/[0.04] border border-white/10" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="aspect-[16/9] rounded-xl bg-white/[0.04] border border-white/10"
            />
          ))}
        </div>
      </div>
    );
  }

  if (!category) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
        <h1 className="text-2xl font-bold text-white mb-3">
          Category not found
        </h1>
        <Link
          to="/"
          onClick={() =>
            logNavigationClick("Back to Home (Not Found)", "/", "breadcrumb")
          }
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white text-[#090b13] font-bold text-sm hover:bg-[#38bdf8] transition-colors"
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>
      </div>
    );
  }

  const safeBannerImage = sanitizeAssetUrl(category.bannerImage);

  return (
    <div className="min-h-screen pt-16">
      {/* Disney+ Collection Hero Header */}
      <div className="relative overflow-hidden border-b border-white/[0.07] bg-gradient-to-b from-[#171d30]/90 via-[#101422] to-transparent">
        {/* Ambient Radial Spotlight */}
        <div className="pointer-events-none absolute -top-24 left-1/4 w-[520px] h-[300px] rounded-full bg-[#00b4d8]/15 blur-3xl" />

        {safeBannerImage && (
          <img
            src={safeBannerImage}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute right-12 top-1/2 -translate-y-1/2 w-56 h-56 object-contain opacity-15 blur-[1px] hidden lg:block"
          />
        )}

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-12 pt-7 pb-8 md:pt-10 md:pb-10">
          <Link
            to="/"
            onClick={() => logNavigationClick("Back to Home", "/", "breadcrumb")}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-white mb-4 md:mb-5 transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back to Home</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2 mb-2.5 md:mb-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#00b4d8]/15 border border-[#00b4d8]/35 text-[#38bdf8] text-[11px] font-extrabold uppercase tracking-[0.14em]">
              <Layers size={12} />
              WBRH+ Hub
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-white/[0.07] border border-white/10 text-xs font-semibold text-gray-300">
              {projects.length}{" "}
              {projects.length === 1 ? "Project" : "Projects"}
            </span>
          </div>

          <h1 className="text-[28px] sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-2 md:mb-2.5 leading-tight">
            {category.title}
          </h1>
          {category.description && (
            <p className="text-gray-300 text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed">
              {category.description}
            </p>
          )}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-8 md:py-10">
        {/* Current Role Spotlight on Professional Experience Page */}
        {categoryId === "professional" && currentRole && (
          <div className="mb-10 md:mb-12 relative overflow-hidden bg-gradient-to-br from-[#1b243b]/95 via-[#13192b]/95 to-[#0e1220]/95 rounded-2xl p-5 sm:p-7 md:p-8 border border-[#38bdf8]/30 disney-card-shadow">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#38bdf8]/60 to-transparent" />
            <div className="pointer-events-none absolute -right-20 -top-20 w-72 h-72 rounded-full bg-[#00b4d8]/12 blur-3xl" />

            <div className="relative z-10 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#00b4d8]/20 border border-[#00b4d8]/40 text-[#38bdf8] text-[11px] font-extrabold uppercase tracking-[0.14em]">
                  <Briefcase size={12} />
                  Current Role
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-[11px] font-bold">
                  Present
                </span>
              </div>

              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {currentRole.company}
                </h2>
                <p className="text-[#38bdf8] text-sm md:text-base font-semibold mt-0.5">
                  {currentRole.title} · Enterprise Java Web Applications
                </p>
              </div>

              <p className="text-gray-200 text-sm sm:text-base leading-relaxed max-w-3xl">
                {currentRole.summary}
              </p>

              <div className="pt-1 flex flex-wrap gap-2">
                {currentRole.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 bg-white/[0.06] border border-white/15 rounded-lg text-xs font-semibold text-gray-100"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {categoryId === "professional" && (
          <div className="mb-6">
            <h2 className="text-xl md:text-2xl font-extrabold text-white tracking-tight">
              Prior Enterprise Portfolio — D.R. Horton
            </h2>
            <p className="text-gray-400 text-sm mt-1">
              Selected enterprise platforms and modules engineered in my
              previous role at D.R. Horton.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-7 md:gap-y-8">
          {projects.map((project) => (
            <div key={project.id}>
              <ProjectTile
                project={project}
                sourceSection={`category_grid_${categoryId}`}
              />
            </div>
          ))}
        </div>

        {projects.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 md:py-20 bg-white/[0.02] rounded-2xl border border-white/10">
            <p className="text-gray-400 text-base md:text-lg">
              No projects found in this category
            </p>
          </div>
        )}

        {/* Standalone Feature Case Studies on Professional Experience Page */}
        {categoryId === "professional" && featureCaseStudies.length > 0 && (
          <div className="mt-12 md:mt-16 pt-10 md:pt-12 border-t border-white/10">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-sky-500/15 border border-sky-400/30 text-sky-300 text-[11px] font-extrabold uppercase tracking-[0.14em]">
                <Cpu size={12} />
                Architecture Deep Dives
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-2 tracking-tight">
              Standalone Feature Case Studies
            </h2>
            <p className="text-gray-400 mb-6 md:mb-8 max-w-2xl text-sm md:text-base">
              End-to-end architectural breakdowns of cross-platform systems
              engineered at D.R. Horton.
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 md:gap-6">
              {featureCaseStudies.map((cs) => {
                const relatedProjects = (cs.relatedProjectIds || [])
                  .map((id) => localProjects.find((p) => p.id === id))
                  .filter(Boolean);

                return (
                  <div
                    key={cs.id}
                    className="bg-gradient-to-b from-[#1a1f30]/90 to-[#121521]/90 border border-white/10 hover:border-[#38bdf8]/50 transition-all duration-300 rounded-2xl p-5 sm:p-6 md:p-7 flex flex-col justify-between space-y-5 disney-card-shadow"
                  >
                    <div className="space-y-4">
                      <div>
                        <div className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#38bdf8] mb-1.5">
                          {cs.subtitle}
                        </div>
                        <h3 className="text-lg sm:text-xl font-extrabold text-white leading-snug">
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

                      <div>
                        <h4 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">
                          Architecture &amp; Implementation
                        </h4>
                        <ul className="space-y-2 text-gray-300 text-sm leading-relaxed">
                          {cs.architecture.map((point, index) => (
                            <li key={index} className="flex items-start gap-2.5">
                              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#38bdf8] flex-shrink-0" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {relatedProjects.length > 0 && (
                      <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 mr-1">
                          Related Titles:
                        </span>
                        {relatedProjects.map((rp) => (
                          <Link
                            key={rp.id}
                            to={`/project/${rp.id}`}
                            onClick={() =>
                              logProjectClick(rp, "related_case_study")
                            }
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.06] hover:bg-[#38bdf8]/20 border border-white/10 hover:border-[#38bdf8]/40 text-xs font-semibold text-gray-200 hover:text-white transition-colors"
                          >
                            <span>{rp.title}</span>
                            <ExternalLink size={11} />
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryPage;
