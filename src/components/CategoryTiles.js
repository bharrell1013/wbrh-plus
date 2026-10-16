import React from "react";
import { Link } from "react-router-dom";
import {
  Briefcase,
  Sparkles,
  Atom,
  Smartphone,
  Package,
  Layers,
} from "lucide-react";
import { logCategoryClick } from "../firebaseUtils";

// Cohesive Disney+ Brand Hub metadata & vector styling for each category
const getHubConfig = (category) => {
  const id = (category.id || "").toLowerCase();
  const title = (category.title || "").toLowerCase();

  if (id === "professional" || title.includes("professional")) {
    return {
      label: "Professional",
      sublabel: "D.R. Horton · Enterprise",
      icon: Briefcase,
      accentGradient: "from-[#00b4d8]/25 via-[#0284c7]/10 to-transparent",
      iconColor: "text-[#38bdf8]",
      glowColor: "group-hover/hub:border-[#38bdf8]",
    };
  }

  if (id === "personal" || title.includes("personal")) {
    return {
      label: "Personal",
      sublabel: "Apps & Originals",
      icon: Sparkles,
      accentGradient: "from-indigo-500/25 via-purple-500/10 to-transparent",
      iconColor: "text-indigo-400",
      glowColor: "group-hover/hub:border-indigo-400",
    };
  }

  if (title.includes("react native")) {
    return {
      label: "React Native",
      sublabel: "iOS & Android",
      icon: Smartphone,
      accentGradient: "from-cyan-500/25 via-teal-500/10 to-transparent",
      iconColor: "text-cyan-400",
      glowColor: "group-hover/hub:border-cyan-400",
    };
  }

  if (title.includes("react")) {
    return {
      label: "React JS",
      sublabel: "Web Platforms",
      icon: Atom,
      accentGradient: "from-sky-500/25 via-blue-500/10 to-transparent",
      iconColor: "text-sky-400",
      glowColor: "group-hover/hub:border-sky-400",
    };
  }

  if (title.includes("misc")) {
    return {
      label: "Misc. Vault",
      sublabel: "C++, Simulators & More",
      icon: Package,
      accentGradient: "from-amber-500/20 via-orange-500/10 to-transparent",
      iconColor: "text-amber-400",
      glowColor: "group-hover/hub:border-amber-400",
    };
  }

  return {
    label: category.title,
    sublabel: "Collection",
    icon: Layers,
    accentGradient: "from-[#00b4d8]/25 via-blue-500/10 to-transparent",
    iconColor: "text-[#38bdf8]",
    glowColor: "group-hover/hub:border-[#38bdf8]",
  };
};

const CategoryTiles = ({ categories = [] }) => {
  if (!categories.length) return null;

  return (
    <section className="w-full max-w-[1600px] mx-auto px-4 md:px-12 py-4 mb-6">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5 md:gap-5">
        {categories.map((category, idx) => {
          const hub = getHubConfig(category);
          const Icon = hub.icon;
          const isOddLastItem =
            categories.length % 2 === 1 && idx === categories.length - 1;

          return (
            <Link
              key={category.id}
              to={`/category/${category.id}`}
              onClick={() => logCategoryClick(category.id, category.title)}
              className={`group/hub relative block ${
                isOddLastItem ? "col-span-2 sm:col-span-1" : ""
              }`}
            >
              <div
                className={`relative h-full min-h-[112px] sm:min-h-0 sm:aspect-[16/9] rounded-xl overflow-hidden bg-gradient-to-b from-[#252a3d] to-[#141724] disney-card-shadow group-hover/hub:disney-card-shadow-hover border-[2px] border-white/[0.14] ${hub.glowColor} transition-all duration-300 ease-out group-hover/hub:scale-[1.05] group-hover/hub:-translate-y-1 flex flex-col items-center justify-center px-3 py-3.5 sm:p-4 text-center`}
              >
                {/* Ambient Radial Sheen on Hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${hub.accentGradient} opacity-40 group-hover/hub:opacity-100 transition-opacity duration-300`}
                />

                {/* Subtle Top Specular Line */}
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />

                {/* Hub Icon + Wordmark */}
                <div className="relative z-10 flex flex-col items-center justify-center space-y-1.5">
                  <div className="p-2 rounded-full bg-white/[0.06] border border-white/10 group-hover/hub:scale-110 group-hover/hub:bg-white/[0.12] transition-all duration-300">
                    <Icon size={22} className={hub.iconColor} />
                  </div>
                  <span
                    className="text-sm sm:text-base lg:text-[17px] font-extrabold text-white tracking-tight leading-tight drop-shadow"
                    style={{
                      fontFamily: "'Montserrat', 'Plus Jakarta Sans', sans-serif",
                    }}
                  >
                    {hub.label}
                  </span>
                  <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.1em] sm:tracking-[0.12em] leading-snug text-gray-400 group-hover/hub:text-gray-200 transition-colors">
                    {hub.sublabel}
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
};

export default CategoryTiles;
