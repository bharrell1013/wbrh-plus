import React, { useState, useEffect } from "react";
import HeroSlider from "../components/HeroSlider";
import CategoryTiles from "../components/CategoryTiles";
import CategoryRow from "../components/CategoryRow";
import { getProjects, getCategories } from "../firebaseUtils";
import { localProjects, localCategories } from "../data/localProjects";

const HomePage = () => {
  const [categories, setCategories] = useState([]);
  const [featuredProjects, setFeaturedProjects] = useState([]);
  const [projectsByCategory, setProjectsByCategory] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch categories from Firebase
        const firebaseCategories = await getCategories();

        // Merge categories: Local first (Professional), then Firebase (reverse chronological or existing order)
        // Ensure we don't have duplicates if ids collide (though unlikely here)
        const allCategories = [
          ...localCategories,
          ...firebaseCategories.reverse(),
        ];
        setCategories(allCategories);

        // Fetch projects from Firebase
        const firebaseProjects = await getProjects();

        // Merge projects
        const allProjects = [...localProjects, ...firebaseProjects];

        // Get all projects by category
        const professionalProjects = localProjects.filter(
          (p) => p.categoryId === "professional"
        );
        const personalProjects = allProjects.filter(
          (p) => p.categoryId !== "professional"
        );

        // Helper to pick N random unique items from an array
        const pickRandom = (array, count) => {
          const result = [];
          const available = [...array];
          const numToPick = Math.min(count, available.length);

          for (let i = 0; i < numToPick; i++) {
            const randomIndex = Math.floor(Math.random() * available.length);
            result.push(available[randomIndex]);
            available.splice(randomIndex, 1);
          }
          return result;
        };

        // Pick 2 random from professional, 1 random from personal
        const randomProfessional = pickRandom(professionalProjects, 2);
        const randomPersonal = pickRandom(personalProjects, 1);

        // Combine and shuffle for random display order
        let finalFeatured = [...randomProfessional, ...randomPersonal];
        for (let i = finalFeatured.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [finalFeatured[i], finalFeatured[j]] = [
            finalFeatured[j],
            finalFeatured[i],
          ];
        }

        setFeaturedProjects(finalFeatured);

        // Group projects by category
        const projectsMap = {};

        // 1. Professional Experience (Explicitly Local)
        projectsMap["professional"] = localProjects.filter(
          (p) => p.categoryId === "professional"
        );

        // 2. Personal Projects (Group everything else)
        // Reuse personalProjects already calculated above
        projectsMap["personal"] = personalProjects;

        setProjectsByCategory(projectsMap);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-12">
      <div className="pt-16">
        {/* Hero Slider */}
        <HeroSlider projects={featuredProjects} />

        {/* Category Tiles */}
        <CategoryTiles categories={categories} />

        {/* Project Rows by Category */}
        <div className="space-y-8">
          {/* Professional Experience */}
          {projectsByCategory["professional"]?.length > 0 && (
            <div id="professional-experience">
              <CategoryRow
                title="Professional Experience"
                projects={projectsByCategory["professional"]}
              />
            </div>
          )}

          {/* Personal Projects */}
          {projectsByCategory["personal"]?.length > 0 && (
            <div id="personal-projects">
              <CategoryRow
                title="Personal Projects"
                projects={projectsByCategory["personal"]}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
