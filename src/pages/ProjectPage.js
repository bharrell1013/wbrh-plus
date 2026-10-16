// pages/ProjectPage.js
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebaseConfig";
import { localProjects } from "../data/localProjects";

// Tab components
const TabButton = ({ active, children, onClick }) => (
  <button
    onClick={onClick}
    className={`px-6 py-3 text-lg transition-colors ${
      active
        ? "text-white border-b-2 border-white font-medium"
        : "text-gray-400 hover:text-white"
    }`}
  >
    {children}
  </button>
);

const ProjectPage = () => {
  const { projectId } = useParams();
  const [activeTab, setActiveTab] = useState("images");
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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
          const projectData = {
            id: projectSnap.id,
            ...data,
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

  // Helper function to check if an image is a GIF
  const isGif = (url) => {
    if (!url) return false;
    return url.toLowerCase().endsWith(".gif");
  };

  // Special handling for projects that need contain fit
  const needsContain =
    project?.imageFit === "contain" ||
    project?.id === "wbrh-plus" ||
    project?.title?.toLowerCase().includes("wbrh");

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0F1014] flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="min-h-screen bg-[#0F1014] flex items-center justify-center">
        <div className="text-white">{error || "Project not found"}</div>
      </div>
    );
  }

  const projectYear = project.createdAt
    ? new Date(project.createdAt).getFullYear()
    : null;

  return (
    <div className="min-h-screen bg-[#0F1014] pt-16">
      {/* Hero Section */}
      <div className="relative w-full min-h-[50vh] md:min-h-[calc(100vh-64px)] flex flex-col justify-end">
        <div className="absolute inset-0 bg-gray-900 z-0">
          <img
            src={project.imageUrl || "/api/placeholder/1200/600"}
            alt={project.title}
            className={`w-full h-full ${
              needsContain ? "object-contain" : "object-cover"
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F1014] via-[#0F1014]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F1014] via-[#0F1014]/30 to-transparent" />
        </div>

        {/* Content Overlay */}
        <div className="relative z-10 p-8 md:p-12 w-full">
          <div className="max-w-4xl">
            {(project.role || project.subtitle) && (
              <div className="flex flex-wrap items-center gap-2 mb-3">
                {project.role && (
                  <span className="px-3 py-1 bg-sky-500/20 border border-sky-400/40 rounded-full text-xs md:text-sm font-semibold text-sky-300 tracking-wide">
                    {project.role}
                  </span>
                )}
                {project.subtitle && (
                  <span className="text-gray-300 text-sm md:text-base font-medium">
                    {project.subtitle}
                  </span>
                )}
              </div>
            )}
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {project.title}
            </h1>
            <p className="text-gray-300 text-base md:text-lg mb-4">
              {[
                ...(project.technologies || []),
                ...(projectYear ? [projectYear] : []),
              ].join(" • ")}
            </p>
            <div className="flex flex-wrap gap-2 mb-6">
              {project.technologies?.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 bg-gray-800/90 border border-gray-700 rounded-sm text-sm text-gray-200"
                >
                  {tag}
                </span>
              ))}
            </div>
            <p className="text-gray-200 text-base md:text-lg mb-8 leading-relaxed">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-4">
              {project.links?.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-3 bg-white text-black font-semibold rounded hover:bg-gray-200 transition-colors"
                >
                  VIEW LIVE
                </a>
              )}
              {project.links?.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-3 bg-gray-800 text-white font-semibold rounded hover:bg-gray-700 transition-colors"
                >
                  GITHUB
                </a>
              )}
              {project.downloadUrl && (
                <a
                  href={project.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-3 bg-indigo-700 text-white font-semibold rounded hover:bg-indigo-600 transition-colors"
                >
                  DOWNLOAD
                </a>
              )}
              {project.links?.collectr && (
                <a
                  href={project.links.collectr}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-3 bg-gradient-to-r from-sky-500 to-cyan-400 text-white font-bold rounded hover:from-sky-400 hover:to-cyan-300 transition-all shadow-lg"
                >
                  BONUS: MY COLLECTION
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex space-x-6">
            <TabButton
              active={activeTab === "images"}
              onClick={() => setActiveTab("images")}
            >
              IMAGES
            </TabButton>
            <TabButton
              active={activeTab === "details"}
              onClick={() => setActiveTab("details")}
            >
              DETAILS
            </TabButton>
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        {activeTab === "images" && (
          <>
            {project.imagesNote ? (
              <div className="flex flex-col items-center justify-center py-20">
                <p className="text-gray-400 text-lg mb-6 text-center max-w-2xl">
                  {project.imagesNote}
                </p>
                <button
                  onClick={() => setActiveTab("details")}
                  className="px-6 py-2.5 bg-gray-800 hover:bg-gray-700 text-white font-medium rounded border border-gray-600 transition-colors"
                >
                  View Technical Details &amp; Highlights
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {project.images?.map((image, index) => (
                  <div
                    key={index}
                    className="bg-gray-900 rounded-lg overflow-hidden"
                  >
                    <div className="aspect-[16/9] relative">
                      {isGif(image.url) ? (
                        <img
                          src={image.url}
                          alt={image.title || `Project image ${index + 1}`}
                          loading="lazy"
                          decoding="async"
                          className="absolute w-full h-full object-contain bg-gray-900"
                        />
                      ) : (
                        <img
                          src={image.url || "/api/placeholder/300/200"}
                          alt={image.title || `Project image ${index + 1}`}
                          loading="lazy"
                          decoding="async"
                          className="absolute w-full h-full object-contain bg-gray-900"
                        />
                      )}
                    </div>
                    {(image.title || image.description) && (
                      <div className="p-4">
                        {image.title && (
                          <h3 className="text-white font-medium mb-2">
                            {image.title}
                          </h3>
                        )}
                        {image.description && (
                          <p className="text-gray-400 text-sm">
                            {image.description}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                ))}
                {(!project.images || project.images.length === 0) && (
                  <div className="text-gray-400">No images available</div>
                )}
              </div>
            )}
          </>
        )}

        {activeTab === "details" && (
          <div className="text-white space-y-10">
            {project.downloadUrl && (
              <div>
                <h2 className="text-2xl font-bold mb-4">Download</h2>
                <p className="text-gray-300 mb-3">
                  Download the project files to run locally on your machine.
                </p>
                <a
                  href={project.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-6 py-2 bg-indigo-700 text-white rounded hover:bg-indigo-600 transition-colors"
                >
                  Download ZIP
                </a>
              </div>
            )}
            {project.technologies && project.technologies.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold mb-4">Technologies Used</h2>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 bg-gray-800 border border-gray-700 rounded text-gray-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {project.features && project.features.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold mb-4">
                  {project.categoryId === "professional"
                    ? "Engineering Highlights & Sub-Projects"
                    : "Key Features"}
                </h2>
                <ul className="space-y-4">
                  {project.features.map((feature, idx) => {
                    const colonIndex = feature.indexOf(":");
                    const hasLabel = colonIndex > 0 && colonIndex < 65;

                    if (hasLabel) {
                      const label = feature.slice(0, colonIndex);
                      const body = feature.slice(colonIndex + 1).trim();
                      return (
                        <li
                          key={idx}
                          className="bg-[#181b24] border border-gray-800 rounded-lg p-4 text-gray-300 leading-relaxed"
                        >
                          <span className="text-sky-400 font-semibold">
                            {label}:
                          </span>{" "}
                          {body}
                        </li>
                      );
                    }

                    return (
                      <li
                        key={idx}
                        className="text-gray-300 list-disc ml-5 leading-relaxed"
                      >
                        {feature}
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
            {project.caseStudies && project.caseStudies.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold mb-4">
                  Feature Case Studies
                </h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {project.caseStudies.map((cs) => (
                    <div
                      key={cs.id || cs.title}
                      className="bg-[#181b24] border border-gray-800 rounded-xl p-6 space-y-4"
                    >
                      <div>
                        {cs.subtitle && (
                          <div className="text-xs font-semibold uppercase tracking-wider text-sky-400 mb-1">
                            {cs.subtitle}
                          </div>
                        )}
                        <h3 className="text-xl font-bold text-white">
                          {cs.title}
                        </h3>
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-1">
                          Problem
                        </h4>
                        <p className="text-gray-300 text-sm leading-relaxed">
                          {cs.problem}
                        </p>
                      </div>
                      {cs.architecture && cs.architecture.length > 0 && (
                        <div>
                          <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">
                            Architecture &amp; Implementation
                          </h4>
                          <ul className="list-disc pl-5 space-y-1.5 text-gray-300 text-sm leading-relaxed">
                            {cs.architecture.map((point, i) => (
                              <li key={i}>{point}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectPage;
