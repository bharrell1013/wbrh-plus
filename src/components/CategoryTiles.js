import React from "react";
import { Link } from "react-router-dom";
import {
  Briefcase,
  Sparkles,
  Atom,
  Smartphone,
  Package,
  Layers,
  ChevronRight,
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
    <section className="w-full max-w-[1600px] mx-auto pt-1 md:py-4 mb-6 md:mb-7">
      {/* Subtle Mobile Header Cue for Horizontal Brand Hub Strip */}
      <div className="flex md:hidden items-center justify-between px-4 mb-2.5">
        <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-gray-400">
          Explore Hubs
        </span>
        <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-gray-500">
          Swipe
          <ChevronRight size={13} />
        </span>
      </div>

      {/* Uniform Horizontal Snap Strip on Mobile (< md); Signature 5-Col Disney+ Grid on Desktop (md+) */}
      <div className="flex md:grid md:grid-cols-5 gap-3 md:gap-5 overflow-x-auto md:overflow-visible px-4 md:px-12 pb-3 md:pb-0 snap-x snap-mandatory scroll-pl-4 no-scrollbar">
        {categories.map((category) => {
          const hub = getHubConfig(category);
          const Icon = hub.icon;

          return (
            <Link
              key={category.id}
              to={`/category/${category.id}`}
              onClick={() =>
                logCategoryClick(category.id, category.title, "home_brand_hubs")
              }
              className="group/hub relative block flex-none w-[41vw] min-w-[144px] max-w-[184px] md:w-auto md:min-w-0 md:max-w-none snap-start active:scale-[0.97] transition-transform"
            >
              <div
                className={`relative h-[118px] md:h-auto md:aspect-[16/9] rounded-xl overflow-hidden bg-gradient-to-b from-[#252a3d] to-[#141724] disney-card-shadow group-hover/hub:disney-card-shadow-hover border-[2px] border-white/[0.14] ${hub.glowColor} transition-all duration-300 ease-out md:group-hover/hub:scale-[1.05] md:group-hover/hub:-translate-y-1 flex flex-col items-center justify-center px-2.5 py-3 sm:p-4 text-center`}
              >
                {/* Ambient Radial Sheen on Hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${hub.accentGradient} opacity-45 group-hover/hub:opacity-100 transition-opacity duration-300`}
                />

                {/* Subtle Top Specular Line */}
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />

                {/* Hub Icon + Wordmark */}
                <div className="relative z-10 flex flex-col items-center justify-center space-y-1">
                  <div className="p-2 rounded-full bg-white/[0.07] border border-white/10 group-hover/hub:scale-110 group-hover/hub:bg-white/[0.12] transition-all duration-300">
                    <Icon size={20} className={hub.iconColor} />
                  </div>
                  <span
                    className="text-sm sm:text-base lg:text-[17px] font-extrabold text-white tracking-tight leading-tight drop-shadow"
                    style={{
                      fontFamily: "'Montserrat', 'Plus Jakarta Sans', sans-serif",
                    }}
                  >
                    {hub.label}
                  </span>
                  <span className="text-[9.5px] sm:text-[11px] font-semibold uppercase tracking-[0.06em] sm:tracking-[0.12em] leading-tight text-gray-400 group-hover/hub:text-gray-200 transition-colors">
                    {hub.sublabel}
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
        {/* End spacer for mobile horizontal scroll */}
        <div className="w-1 flex-none md:hidden" />
      </div>
    </section>
  );
};

export default CategoryTiles;
