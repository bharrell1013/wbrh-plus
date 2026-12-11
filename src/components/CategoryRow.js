import React, { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import ProjectTile from "./ProjectTile";
import { logCategoryClick } from "../firebaseUtils";

const CategoryRow = ({ title, categoryId, projects = [] }) => {
  const rowRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const hasArrows = projects.length > 4;

  const scroll = (direction) => {
    if (rowRef.current) {
      const { current } = rowRef;
      const scrollAmount = current.clientWidth * 0.78;

      if (direction === "left") {
        current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
      } else {
        current.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }
  };

  const handleScroll = () => {
    if (rowRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = rowRef.current;
      setShowLeftArrow(scrollLeft > 8);
      setShowRightArrow(scrollLeft + clientWidth < scrollWidth - 12);
    }
  };

  useEffect(() => {
    handleScroll();
    window.addEventListener("resize", handleScroll);
    return () => window.removeEventListener("resize", handleScroll);
  }, [projects]);

  return (
    <section className="mb-7 md:mb-8 relative group/row max-w-[1600px] mx-auto">
      {/* Row Header */}
      <div className="flex items-center justify-between px-4 md:px-12 mb-1">
        <div className="flex items-center gap-2.5">
          <h2 className="text-[17px] sm:text-lg md:text-xl text-[#f9f9f9] font-extrabold tracking-tight">
            {title}
          </h2>
          <span className="text-xs font-semibold text-gray-400 bg-white/[0.06] border border-white/10 px-2 py-0.5 rounded-full">
            {projects.length}
          </span>
        </div>

        {categoryId && (
          <Link
            to={`/category/${categoryId}`}
            onClick={() =>
              logCategoryClick(categoryId, title, "home_row_view_all")
            }
            className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-[#38bdf8] transition-colors flex-shrink-0"
          >
            <span>View All</span>
            <ArrowRight size={13} />
          </Link>
        )}
      </div>

      <div className="relative">
        {/* Left Arrow */}
        {hasArrows && (
          <div
            className={`hidden md:flex absolute left-0 top-0 bottom-8 w-14 z-30 bg-gradient-to-r from-[#0e111a] via-[#0e111a]/80 to-transparent items-center justify-center transition-opacity duration-300 ${
              showLeftArrow
                ? "opacity-0 group-hover/row:opacity-100"
                : "opacity-0 pointer-events-none"
            }`}
          >
            <button
              onClick={() => scroll("left")}
              aria-label={`Scroll ${title} left`}
              className="p-2 rounded-full bg-black/50 border border-white/15 hover:border-white/40 hover:text-white text-gray-200 hover:scale-110 transition-all backdrop-blur-sm"
            >
              <ChevronLeft size={28} />
            </button>
          </div>
        )}

        {/* Scroll Container: generous 80vw cards with snap scrolling on mobile */}
        <div
          ref={rowRef}
          onScroll={handleScroll}
          className="flex overflow-x-auto px-4 md:px-12 pt-3 pb-5 md:pb-6 gap-4 md:gap-5 no-scrollbar scroll-smooth snap-x snap-mandatory scroll-pl-4 md:scroll-pl-12 items-start"
        >
          {projects.map((project) => (
            <div
              key={project.id}
              className="flex-none snap-start w-[80vw] sm:w-[46vw] md:w-[28vw] lg:w-[21.5vw] max-w-[340px] transition-all duration-300"
            >
              <ProjectTile
                project={project}
                sourceSection={`home_row_${categoryId || "featured"}`}
              />
            </div>
          ))}
          <div className="w-2 md:w-8 flex-none" />
        </div>

        {/* Right Arrow */}
        {hasArrows && (
          <div
            className={`hidden md:flex absolute right-0 top-0 bottom-8 w-14 z-30 bg-gradient-to-l from-[#0e111a] via-[#0e111a]/80 to-transparent items-center justify-center transition-opacity duration-300 ${
              showRightArrow
                ? "opacity-0 group-hover/row:opacity-100"
                : "opacity-0 pointer-events-none"
            }`}
          >
            <button
              onClick={() => scroll("right")}
              aria-label={`Scroll ${title} right`}
              className="p-2 rounded-full bg-black/50 border border-white/15 hover:border-white/40 hover:text-white text-gray-200 hover:scale-110 transition-all backdrop-blur-sm"
            >
              <ChevronRight size={28} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default CategoryRow;
