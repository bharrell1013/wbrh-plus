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
        // Fetch categories and projects from Firebase in parallel
        const [firebaseCategories, firebaseProjects] = await Promise.all([
          getCategories(),
          getProjects(),
        ]);

        // Merge categories: Local first (Professional, Personal), then Firebase
        const seenCategoryIds = new Set(localCategories.map((c) => c.id));
        const uniqueFirebaseCategories = [...firebaseCategories]
          .reverse()
          .filter((c) => !seenCategoryIds.has(c.id));

        const allCategories = [
          ...localCategories,
          ...uniqueFirebaseCategories,
        ];
        setCategories(allCategories);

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

        // Pick 3 random from professional, 1 random from personal
        const randomProfessional = pickRandom(professionalProjects, 3);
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
        const projectsMap = {
          professional: professionalProjects,
          personal: personalProjects,
        };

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
      <div className="min-h-screen pt-20 px-4 md:px-12 max-w-[1600px] mx-auto space-y-6 md:space-y-8 animate-pulse">
        <div className="w-full h-[440px] md:h-[460px] rounded-2xl bg-white/[0.04] border border-white/10" />
        <div className="flex md:grid md:grid-cols-5 gap-3 md:gap-5 overflow-hidden">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="flex-none w-[45vw] min-w-[158px] h-[116px] md:w-auto md:h-auto md:aspect-[16/9] rounded-xl bg-white/[0.04] border border-white/10"
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-8">
      <div className="pt-[68px]">
        {/* Hero Slider */}
        <HeroSlider projects={featuredProjects} />

        {/* Category Brand Hub Tiles */}
        <CategoryTiles categories={categories} />

        {/* Project Rows by Category */}
        <div className="space-y-4">
          {/* Professional Experience */}
          {projectsByCategory["professional"]?.length > 0 && (
            <div id="professional-experience">
              <CategoryRow
                title="Professional Experience"
                categoryId="professional"
                projects={projectsByCategory["professional"]}
              />
            </div>
          )}

          {/* Personal Projects */}
          {projectsByCategory["personal"]?.length > 0 && (
            <div id="personal-projects">
              <CategoryRow
                title="Personal Projects"
                categoryId="personal"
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
