import React from "react";
import { Link } from "react-router-dom";
import { logProjectClick } from "../firebaseUtils";
import { sanitizeAssetUrl } from "../utils/security";

// Projects whose cover images are logos, square app icons, or edge-to-edge title banners
// benefit from a blurred ambient backdrop + object-contain framing so logos are never clipped.
const needsContainedFraming = (project) => {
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
    key.includes("traffic")
  );
};

const ProjectTile = ({ project, sourceSection = "project_grid" }) => {
  const useContain = needsContainedFraming(project);
  const safeImageUrl = sanitizeAssetUrl(
    project.imageUrl,
    "/api/placeholder/400/225"
  );
  const projectYear = project.createdAt
    ? new Date(project.createdAt).getFullYear()
    : null;

  const secondaryLine =
    project.shortDescription ||
    project.subtitle ||
    (project.technologies?.length
      ? project.technologies.slice(0, 3).join(" · ")
      : projectYear
      ? `${projectYear}`
      : "");

  return (
    <Link
      to={`/project/${project.id}`}
      className="group/tile block relative w-full transition-all duration-300 ease-out z-10 hover:z-20 active:scale-[0.98]"
      onClick={() => logProjectClick(project, sourceSection)}
    >
      {/* 16:9 Media Poster Frame */}
      <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-[#141824] disney-card-shadow group-hover/tile:disney-card-shadow-hover border-[2px] border-white/[0.12] group-hover/tile:border-white/90 transition-all duration-300 md:group-hover/tile:scale-[1.04]">
        {/* Ambient Blurred Backdrop for Contained Logos/Icons */}
        {useContain && safeImageUrl && (
          <img
            src={safeImageUrl}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover scale-125 blur-xl opacity-35 select-none pointer-events-none"
          />
        )}

        {/* Primary Thumbnail */}
        <img
          src={safeImageUrl}
          alt={project.title}
          loading="lazy"
          decoding="async"
          className={`relative z-10 w-full h-full transition-transform duration-500 group-hover/tile:scale-[1.03] ${
            useContain ? "object-contain p-3.5" : "object-cover"
          }`}
        />

        {/* Top-Right Badge (Year or Enterprise Tag) */}
        <div className="absolute top-2.5 right-2.5 z-20 flex items-center gap-1.5">
          {project.categoryId === "professional" ? (
            <span className="px-2 py-0.5 rounded bg-[#090b13]/80 backdrop-blur-md border border-[#38bdf8]/40 text-[10px] font-bold uppercase tracking-wider text-[#38bdf8]">
              {project.company || "Enterprise"}
            </span>
          ) : (
            projectYear && (
              <span className="px-2 py-0.5 rounded bg-[#090b13]/80 backdrop-blur-md border border-white/15 text-[10px] font-bold text-gray-200">
                {projectYear}
              </span>
            )
          )}
        </div>

        {/* Subtle Hover Vignette with Tech Pills */}
        {project.technologies?.length > 0 && (
          <div className="hidden md:flex absolute inset-x-0 bottom-0 z-20 p-3 bg-gradient-to-t from-[#090b13]/95 via-[#090b13]/75 to-transparent opacity-0 group-hover/tile:opacity-100 transition-opacity duration-300 flex-wrap items-center gap-1.5">
            {project.technologies.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="text-[10px] font-bold text-white bg-white/15 backdrop-blur-md px-2 py-0.5 rounded border border-white/20"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 3 && (
              <span className="text-[10px] font-semibold text-gray-300 px-1">
                +{project.technologies.length - 3}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Clean Metadata Caption Below Frame */}
      <div className="mt-2.5 px-0.5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-white group-hover/tile:text-[#38bdf8] font-bold text-[15px] leading-snug truncate transition-colors">
            {project.title}
          </h3>
        </div>
        {secondaryLine && (
          <p className="text-gray-400 text-xs truncate mt-0.5 font-medium">
            {secondaryLine}
          </p>
        )}
      </div>
    </Link>
  );
};

export default ProjectTile;
