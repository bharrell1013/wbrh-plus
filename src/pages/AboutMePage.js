import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Code2,
  Layers,
  Wrench,
  GraduationCap,
  Award,
  ExternalLink,
  Briefcase,
  Sparkles,
} from "lucide-react";
import {
  logSocialLinkClick,
  logNavigationClick,
  getProjects,
} from "../firebaseUtils";
import { sanitizeExternalUrl } from "../utils/security";

const DEFAULT_COLLECTR_URL =
  "https://app.getcollectr.com/showcase/profile/84112572-7e99-40a4-b038-d0c01f122005";

const AboutMePage = () => {
  const [collectrLink, setCollectrLink] = useState(DEFAULT_COLLECTR_URL);

  useEffect(() => {
    const fetchLink = async () => {
      try {
        const projects = await getProjects();
        const projectWithLink = projects.find((p) => p.links?.collectr);
        const safeUrl = sanitizeExternalUrl(projectWithLink?.links?.collectr);
        if (safeUrl) {
          setCollectrLink(safeUrl);
        }
      } catch (error) {
        console.error("Error fetching collectr link:", error);
      }
    };

    fetchLink();
  }, []);

  const skills = [
    {
      category: "Languages",
      icon: Code2,
      items: [
        "Java",
        "SQL",
        "C#",
        "JavaScript / JSX",
        "Python",
        "C++",
        "C",
        "PowerShell",
        "SASS / CSS",
      ],
    },
    {
      category: "Frameworks & Libraries",
      icon: Layers,
      items: [
        "Struts",
        "Thymeleaf",
        "XMLC",
        "Lombok",
        "JUnit",
        "React 18",
        ".NET MAUI (.NET 10)",
        "Blazor / Razor",
        "ASP.NET MVC / Web API",
        "Dapper",
        "Entity Framework",
        "Kendo UI",
        "React Native",
        "Tailwind CSS",
      ],
    },
    {
      category: "Platforms, DB & DevOps",
      icon: Wrench,
      items: [
        "WildFly",
        "Oracle Database",
        "Docker Compose",
        "GitHub",
        "Jira",
        "Datadog",
        "SQL Server",
        "Git",
        "Azure DevOps",
        "DocuSign API",
        "Bing Maps",
        "Webpack & Gulp",
      ],
    },
  ];

  const socialProfiles = [
    {
      name: "LinkedIn",
      subtitle: "Professional Network",
      url: "https://www.linkedin.com/in/william-bailey-rankin-harrell/",
      logo: "https://firebasestorage.googleapis.com/v0/b/wbrh-plus.firebasestorage.app/o/about-me%2Flinkedin_logo.png?alt=media&token=7099910d-8369-433e-a322-45aae0cba3e7",
      hoverBorder: "hover:border-[#0a66c2]",
      accentBg: "from-[#0a66c2]/25 to-transparent",
    },
    {
      name: "GitHub",
      subtitle: "Code & Repositories",
      url: "https://github.com/bharrell1013",
      logo: "https://firebasestorage.googleapis.com/v0/b/wbrh-plus.firebasestorage.app/o/about-me%2Fgithub_logo.png?alt=media&token=ebe1effe-01ee-44bb-b750-d3a7155e8623",
      hoverBorder: "hover:border-white/60",
      accentBg: "from-white/15 to-transparent",
    },
    {
      name: "Collectr",
      subtitle: "Pokémon TCG Showcase",
      url: collectrLink,
      logo: "https://firebasestorage.googleapis.com/v0/b/wbrh-plus.firebasestorage.app/o/about-me%2Fcollectr_logo.png?alt=media&token=fd9842ac-50be-4b1d-8e62-41d4f1ab6b23",
      hoverBorder: "hover:border-[#38bdf8]",
      accentBg: "from-[#38bdf8]/25 to-transparent",
    },
    {
      name: "Letterboxd",
      subtitle: "Film Diary & Reviews",
      url: "https://letterboxd.com/bharrell1013/",
      logo: "https://firebasestorage.googleapis.com/v0/b/wbrh-plus.firebasestorage.app/o/about-me%2Fletterboxd_logo.png?alt=media&token=3f4cdd7f-5f6f-4b5d-978f-2c427a367962",
      hoverBorder: "hover:border-emerald-400",
      accentBg: "from-emerald-500/20 to-transparent",
    },
  ];

  return (
    <div className="min-h-screen pt-16 pb-12">
      {/* Disney+ Creator Spotlight Hero Header */}
      <div className="relative overflow-hidden border-b border-white/[0.08] bg-gradient-to-b from-[#181f36]/90 via-[#101422] to-transparent">
        {/* Ambient Radial Glows */}
        <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[680px] h-[320px] rounded-full bg-[#00b4d8]/15 blur-3xl" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 md:px-8 pt-8 pb-10 md:pt-10 md:pb-12 flex flex-col md:flex-row items-center md:items-end justify-between gap-6 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center gap-5 md:gap-6">
            {/* Disney+ Profile Avatar Emblem */}
            <div className="relative flex-shrink-0">
              <div className="w-24 h-24 md:w-28 md:h-28 rounded-full bg-gradient-to-br from-[#00b4d8] via-[#0284c7] to-[#1e3a8a] flex items-center justify-center text-3xl md:text-4xl font-extrabold text-white shadow-[0_0_35px_rgba(0,180,216,0.45)] ring-4 ring-white/20">
                BH
              </div>
              <span className="absolute -bottom-1 -right-1 px-2 py-0.5 rounded-full bg-[#090b13] border border-[#38bdf8]/50 text-[10px] font-extrabold uppercase tracking-wider text-[#38bdf8]">
                Creator
              </span>
            </div>

            <div>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mb-2.5">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#00b4d8]/20 border border-[#00b4d8]/40 text-[#38bdf8] text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.06em] sm:tracking-[0.14em] whitespace-nowrap">
                  <Briefcase size={12} className="flex-shrink-0" />
                  <span>Software Engineer · Apex Capital Corp</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/[0.06] border border-white/10 text-gray-300 text-[11px] font-bold">
                  Purdue CS &apos;25
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-2">
                Bailey Harrell
              </h1>
              <p className="text-gray-300 text-sm md:text-base max-w-xl mx-auto md:mx-0">
                Engineering enterprise full-stack web &amp; mobile platforms
                with the pacing and intentionality of cinema.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 flex-shrink-0 w-full sm:w-auto">
            <Link
              to="/"
              onClick={() => logNavigationClick("View Work CTA", "/", "about_hero")}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 sm:px-5 sm:py-2.5 rounded-xl sm:rounded-lg bg-white text-[#090b13] hover:bg-[#38bdf8] font-extrabold text-xs uppercase tracking-wider transition-colors shadow-lg w-full sm:w-auto max-w-[240px]"
            >
              <Sparkles size={14} />
              <span>View Work</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 pt-8 md:pt-10 space-y-8 md:space-y-10">
        {/* Bio Section */}
        <div className="relative overflow-hidden bg-gradient-to-b from-[#1a1f30]/90 to-[#111522]/90 backdrop-blur-md rounded-2xl p-5 sm:p-7 md:p-9 disney-card-shadow border border-white/10">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />

          <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-4 md:mb-5 tracking-tight">
            Hello, World!
          </h2>

          <div className="space-y-4 md:space-y-5 text-gray-200 text-[15px] sm:text-base md:text-[17px] leading-relaxed">
            <p>
              I’m{" "}
              <span className="font-bold text-[#38bdf8]">Bailey Harrell</span>,
              a Software Engineer at{" "}
              <span className="font-semibold text-white">Apex Capital Corp</span>.
              I like building things that feel thoughtful, polished, and alive.
              Whether I’m engineering enterprise Java web applications on WildFly
              backed by Oracle Database, modernizing full-stack web platforms in
              React, or shipping cross-platform .NET MAUI Blazor Hybrid mobile
              workflows, what keeps me hooked is the{" "}
              <span className="text-[#38bdf8] font-semibold">
                creative problem-solving
              </span>
              . I want the things I build to look good, feel good, and make
              sense.
            </p>

            <p>
              My background in Film and Video Studies still shows up in my work.
              It taught me to think about pacing, clarity, and emotion — ideas
              that end up shaping the way I design interfaces and structure
              code. A good user experience has the same rhythm as a{" "}
              <span className="text-[#38bdf8] font-semibold">
                well-edited scene
              </span>
              .
            </p>

            <p>
              When I’m not coding, I’m usually playing story-driven games,
              watching movies,{" "}
              <a
                href={collectrLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#38bdf8] hover:text-white underline decoration-[#38bdf8]/50 underline-offset-4 transition-colors font-semibold"
                onClick={() =>
                  logSocialLinkClick("Collectr", collectrLink, "about_bio")
                }
              >
                collecting Pokémon cards
              </a>
              , or tinkering with whatever idea catches my attention. I like
              exploring creative projects just to see where they lead, and that
              same curiosity follows me into everything I build.
            </p>
          </div>
        </div>

        {/* Skills & Expertise */}
        <div>
          <h2 className="text-xl md:text-2xl font-extrabold text-white mb-4 md:mb-5 tracking-tight">
            Skills &amp; Expertise
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {skills.map(({ category, icon: Icon, items }) => (
              <div
                key={category}
                className="relative bg-gradient-to-b from-[#1a1f30]/90 to-[#111522]/90 rounded-2xl p-5 sm:p-6 disney-card-shadow border border-white/10 hover:border-[#38bdf8]/40 transition-all duration-300 group"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-[#00b4d8]/15 border border-[#00b4d8]/30 text-[#38bdf8]">
                    <Icon size={18} />
                  </div>
                  <h3 className="text-lg font-extrabold text-white group-hover:text-[#38bdf8] transition-colors">
                    {category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 bg-white/[0.05] hover:bg-white/[0.1] rounded-lg text-xs font-semibold text-gray-200 border border-white/10 transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education & Achievements */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          <div className="bg-gradient-to-b from-[#1a1f30]/90 to-[#111522]/90 rounded-2xl p-5 sm:p-7 disney-card-shadow border border-white/10">
            <div className="flex items-center gap-3 mb-4 md:mb-5">
              <div className="p-2.5 rounded-xl bg-[#00b4d8]/15 border border-[#00b4d8]/30 text-[#38bdf8]">
                <GraduationCap size={20} />
              </div>
              <h3 className="text-xl font-extrabold text-white">Education</h3>
            </div>

            <div className="text-gray-300 space-y-2">
              <p className="font-extrabold text-xl text-[#38bdf8]">
                Purdue University
              </p>
              <p className="text-base font-semibold text-white">
                B.S. in Computer Science
              </p>
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                Class of 2025 • GPA: 3.53
              </p>
              <div className="mt-4 pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">
                    Concentrations
                  </p>
                  <p className="text-sm text-gray-200 font-medium">
                    Software Engineering &amp; Algorithmic Foundations
                  </p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">
                    Minor
                  </p>
                  <p className="text-sm text-gray-200 font-medium">
                    Film and Video Studies
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-b from-[#1a1f30]/90 to-[#111522]/90 rounded-2xl p-5 sm:p-7 disney-card-shadow border border-white/10">
            <div className="flex items-center gap-3 mb-4 md:mb-5">
              <div className="p-2.5 rounded-xl bg-amber-500/15 border border-amber-400/30 text-amber-400">
                <Award size={20} />
              </div>
              <h3 className="text-xl font-extrabold text-white">
                Honors &amp; Achievements
              </h3>
            </div>

            <ul className="space-y-3">
              {[
                {
                  title: "Eagle Scout",
                  detail: "Boy Scouts of America",
                },
                {
                  title: "MIT App Inventor App of the Month",
                  detail: "2x Global Winner",
                },
                {
                  title: "Certificate in Collaborative Leadership",
                  detail: "Purdue University",
                },
              ].map((ach) => (
                <li
                  key={ach.title}
                  className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]"
                >
                  <span className="text-amber-400 text-base leading-none mt-0.5">
                    ★
                  </span>
                  <div>
                    <p className="text-sm font-bold text-white">{ach.title}</p>
                    <p className="text-xs text-gray-400">{ach.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Unified Disney+ Hub Social Links */}
        <div>
          <h2 className="text-xl md:text-2xl font-extrabold text-white mb-4 md:mb-5 tracking-tight">
            Connect &amp; Profiles
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 md:gap-4">
            {socialProfiles.map((profile) => (
              <a
                key={profile.name}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  logSocialLinkClick(
                    profile.name,
                    profile.url,
                    "about_profile_cards"
                  )
                }
                className={`group relative overflow-hidden flex items-center justify-between p-4 rounded-xl bg-gradient-to-b from-[#1f2437] to-[#131724] border border-white/15 ${profile.hoverBorder} transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98] disney-card-shadow`}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${profile.accentBg} opacity-40 group-hover:opacity-100 transition-opacity`}
                />
                <div className="relative z-10 flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-black/30 border border-white/10 flex items-center justify-center p-2 flex-shrink-0">
                    <img
                      src={profile.logo}
                      alt={profile.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <div className="text-sm font-extrabold text-white">
                      {profile.name}
                    </div>
                    <div className="text-[11px] text-gray-400 group-hover:text-gray-200 transition-colors">
                      {profile.subtitle}
                    </div>
                  </div>
                </div>
                <ExternalLink
                  size={15}
                  className="relative z-10 text-gray-400 group-hover:text-white transition-colors flex-shrink-0"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutMePage;
