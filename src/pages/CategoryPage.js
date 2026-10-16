// pages/CategoryPage.js
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getCategoryByDocId, getProjects } from "../firebaseUtils";
import {
  localCategories,
  localProjects,
  featureCaseStudies,
} from "../data/localProjects";
import ProjectTile from "../components/ProjectTile";

const CategoryPage = () => {
  const { categoryId } = useParams();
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
            // Filter local projects for professional
            const categoryProjects = localProjects.filter(
              (p) => p.categoryId === "professional"
            );
            setProjects(categoryProjects);
          } else if (categoryId === "personal") {
            // For personal, get all projects that are NOT professional
            const firebaseProjects = await getProjects();
            const allProjects = [...localProjects, ...firebaseProjects];
            const personalProjects = allProjects.filter(
              (p) => p.categoryId !== "professional"
            );
            setProjects(personalProjects);
          } else {
            // Filter local projects
            const categoryProjects = localProjects.filter(
              (p) => p.categoryId === categoryId
            );
            setProjects(categoryProjects);
          }

          setLoading(false);
          return;
        }

        // 2. Fallback to Firebase
        // Fetch category details using the document ID
        const categoryData = await getCategoryByDocId(categoryId);
        setCategory(categoryData);

        // Fetch projects for this category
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

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0F1014] flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  if (!category) {
    return (
      <div className="min-h-screen bg-[#0F1014] flex items-center justify-center">
        <div className="text-white">Category not found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0F1014]">
      {/* Category Banner */}
      <div className="relative h-auto aspect-video md:h-[40vh] w-full">
        {category.bannerImage && (
          <img
            src={category.bannerImage}
            alt={category.title}
            className="w-full h-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F1014] via-[#0F1014]/60 to-transparent">
          <div className="absolute bottom-0 left-0 p-8">
            <h1 className="text-4xl font-bold text-white mb-2">
              {category.title}
            </h1>
            <p className="text-gray-300 text-lg">{category.description}</p>
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="max-w-7xl mx-auto px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group transition-transform hover:scale-[1.02]"
            >
              <ProjectTile project={project} />
              <div className="mt-2.5">
                <h3 className="text-white font-semibold text-base truncate">
                  {project.title}
                </h3>
                {project.subtitle ? (
                  <div className="text-gray-400 text-xs truncate mt-0.5">
                    {project.subtitle}
                  </div>
                ) : (
                  project.createdAt && (
                    <div className="text-gray-400 text-xs mt-0.5">
                      {new Date(project.createdAt).getFullYear()}
                    </div>
                  )
                )}
              </div>
            </div>
          ))}
        </div>

        {projects.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20">
            <p className="text-gray-400 text-lg mb-4">
              No projects found in this category
            </p>
          </div>
        )}

        {/* Standalone Feature Case Studies on Professional Experience Page */}
        {categoryId === "professional" && featureCaseStudies.length > 0 && (
          <div className="mt-16 pt-12 border-t border-gray-800">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
              Standalone Feature Case Studies
            </h2>
            <p className="text-gray-400 mb-8">
              Deep-dive architectural breakdowns of cross-platform workflows
              engineered at D.R. Horton.
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {featureCaseStudies.map((cs) => (
                <div
                  key={cs.id}
                  className="bg-[#181b24] border border-gray-800 hover:border-sky-500/40 transition-colors rounded-xl p-6 space-y-4 shadow-lg"
                >
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-sky-400 mb-1">
                      {cs.subtitle}
                    </div>
                    <h3 className="text-xl font-bold text-white">{cs.title}</h3>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                      Problem
                    </h4>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      {cs.problem}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                      Architecture &amp; Implementation
                    </h4>
                    <ul className="list-disc pl-5 space-y-1.5 text-gray-300 text-sm leading-relaxed">
                      {cs.architecture.map((point, index) => (
                        <li key={index}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryPage;
