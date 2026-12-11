// src/utils/analytics.js
// Structured, human-readable Firebase Analytics (GA4) tracking for page views,
// active viewing duration, scroll depth, navigation, and project/film interactions.

import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { logEvent } from "firebase/analytics";
import { analytics } from "../firebaseConfig";

export const getDeviceType = () => {
  if (typeof window === "undefined") return "unknown";
  const w = window.innerWidth;
  if (w < 640) return "mobile";
  if (w < 1024) return "tablet";
  return "desktop";
};

export const getDurationBucket = (seconds) => {
  if (seconds < 5) return "<5s";
  if (seconds < 15) return "5-15s";
  if (seconds < 30) return "15-30s";
  if (seconds < 60) return "30-60s";
  if (seconds < 180) return "1-3m";
  return "3m+";
};

const getCurrentPath = () =>
  typeof window !== "undefined" ? window.location.pathname : "/";

export const logAnalyticsEvent = (eventName, params = {}) => {
  if (!analytics) return;
  try {
    logEvent(analytics, eventName, {
      device_type: getDeviceType(),
      ...params,
    });
  } catch (error) {
    console.warn("Analytics Error:", error);
  }
};

// Static route metadata mapping
const resolveStaticRouteMeta = (pathname) => {
  if (pathname === "/") {
    return {
      pageTitle: "Home",
      documentTitle: "WBRH+ | Bailey Harrell",
      pageSection: "home",
      isDynamic: false,
    };
  }
  if (pathname === "/about") {
    return {
      pageTitle: "About Me",
      documentTitle: "About Me | WBRH+",
      pageSection: "about",
      isDynamic: false,
    };
  }
  if (pathname === "/film-minor") {
    return {
      pageTitle: "Film Minor",
      documentTitle: "Film Minor | WBRH+",
      pageSection: "film_minor",
      isDynamic: false,
    };
  }
  if (pathname === "/privacy-policy") {
    return {
      pageTitle: "Privacy Policy",
      documentTitle: "Privacy Policy | WBRH+",
      pageSection: "privacy_policy",
      isDynamic: false,
    };
  }
  if (pathname.startsWith("/category/")) {
    const slug = pathname.replace("/category/", "");
    return {
      pageTitle: `Category: ${slug}`,
      documentTitle: `${slug} | WBRH+`,
      pageSection: "category",
      isDynamic: true,
    };
  }
  if (pathname.startsWith("/project/")) {
    const slug = pathname.replace("/project/", "");
    return {
      pageTitle: `Project: ${slug}`,
      documentTitle: `${slug} | WBRH+`,
      pageSection: "project",
      isDynamic: true,
    };
  }
  return {
    pageTitle: pathname,
    documentTitle: "WBRH+ | Bailey Harrell",
    pageSection: "other",
    isDynamic: false,
  };
};

// Active page session state (shared so dynamic pages can enrich title once loaded)
let activeSession = null;

const computeActiveSeconds = (session) => {
  if (!session) return 0;
  let totalMs = session.accumulatedMs;
  if (session.visibleStartMs !== null) {
    totalMs += Date.now() - session.visibleStartMs;
  }
  return Math.max(0, Math.round(totalMs / 1000));
};

const flushActiveSession = (exitReason = "navigation") => {
  if (!activeSession || activeSession.flushed) return;
  activeSession.flushed = true;

  if (activeSession.pendingPageViewTimer) {
    clearTimeout(activeSession.pendingPageViewTimer);
    activeSession.pendingPageViewTimer = null;
  }

  // Ensure a page_view was sent if user bounced before dynamic title resolved
  if (!activeSession.pageViewSent) {
    emitPageView(activeSession);
  }

  const durationSeconds = computeActiveSeconds(activeSession);
  if (durationSeconds >= 1) {
    logAnalyticsEvent("page_view_duration", {
      page_title: activeSession.pageTitle,
      page_path: activeSession.pagePath,
      page_section: activeSession.pageSection,
      duration_seconds: durationSeconds,
      duration_bucket: getDurationBucket(durationSeconds),
      max_scroll_percent: activeSession.maxScrollPercent,
      exit_reason: exitReason,
    });
  }
};

const emitPageView = (session) => {
  if (!session || session.pageViewSent) return;
  session.pageViewSent = true;

  if (typeof document !== "undefined" && session.documentTitle) {
    document.title = session.documentTitle;
  }

  logAnalyticsEvent("page_view", {
    page_title: session.pageTitle,
    page_path: session.pagePath,
    page_location:
      typeof window !== "undefined" ? window.location.href : session.pagePath,
    page_section: session.pageSection,
  });
};

/**
 * Called by dynamic pages (ProjectPage, CategoryPage) once the real title loads,
 * ensuring GA4 receives human-readable titles like "Project: Customer Portal Mobile"
 * instead of raw document IDs.
 */
export const reportResolvedPageView = ({
  pagePath,
  pageTitle,
  documentTitle,
  pageSection,
}) => {
  if (!activeSession || activeSession.pagePath !== pagePath) return;

  activeSession.pageTitle = pageTitle;
  activeSession.documentTitle = documentTitle || `${pageTitle} | WBRH+`;
  if (pageSection) activeSession.pageSection = pageSection;

  if (activeSession.pendingPageViewTimer) {
    clearTimeout(activeSession.pendingPageViewTimer);
    activeSession.pendingPageViewTimer = null;
  }

  if (typeof document !== "undefined") {
    document.title = activeSession.documentTitle;
  }

  if (!activeSession.pageViewSent) {
    emitPageView(activeSession);
  }
};

/**
 * Mount once inside Layout.js to automatically track SPA page views,
 * active foreground view duration, and scroll depth milestones.
 */
export const usePageAnalytics = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Flush previous route's engagement time before starting the new route
    flushActiveSession("route_change");

    const meta = resolveStaticRouteMeta(pathname);
    const session = {
      pagePath: pathname,
      pageTitle: meta.pageTitle,
      documentTitle: meta.documentTitle,
      pageSection: meta.pageSection,
      accumulatedMs: 0,
      visibleStartMs:
        typeof document !== "undefined" && document.hidden ? null : Date.now(),
      maxScrollPercent: 0,
      firedMilestones: new Set(),
      pageViewSent: false,
      flushed: false,
      pendingPageViewTimer: null,
    };

    activeSession = session;

    if (meta.isDynamic) {
      // Wait briefly for Project/Category title to resolve; fallback if slow
      session.pendingPageViewTimer = setTimeout(() => {
        if (activeSession === session && !session.pageViewSent) {
          emitPageView(session);
        }
      }, 1400);
    } else {
      emitPageView(session);
    }

    const handleVisibilityChange = () => {
      if (activeSession !== session) return;
      if (document.hidden) {
        if (session.visibleStartMs !== null) {
          session.accumulatedMs += Date.now() - session.visibleStartMs;
          session.visibleStartMs = null;
        }
      } else {
        session.visibleStartMs = Date.now();
      }
    };

    const handleScroll = () => {
      if (activeSession !== session) return;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;

      const pct = Math.min(
        100,
        Math.round((window.scrollY / docHeight) * 100)
      );
      if (pct > session.maxScrollPercent) {
        session.maxScrollPercent = pct;
      }

      for (const milestone of [25, 50, 75, 100]) {
        if (pct >= milestone && !session.firedMilestones.has(milestone)) {
          session.firedMilestones.add(milestone);
          logAnalyticsEvent("scroll_milestone", {
            page_title: session.pageTitle,
            page_path: session.pagePath,
            page_section: session.pageSection,
            percent_scrolled: milestone,
          });
        }
      }
    };

    const handlePageHide = () => {
      flushActiveSession("page_exit");
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("pagehide", handlePageHide);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("pagehide", handlePageHide);
    };
  }, [pathname]);
};

// --- Human-Readable Interaction Trackers ---

export const logPageView = (pageName) => {
  logAnalyticsEvent("page_view", {
    page_title: pageName,
    page_path: getCurrentPath(),
  });
};

export const logNavigationClick = (label, path, navLocation = "navbar") => {
  logAnalyticsEvent("nav_click", {
    link_label: label,
    destination_path: path,
    nav_location: navLocation,
    from_path: getCurrentPath(),
  });
};

export const logCategoryClick = (
  categoryId,
  categoryTitle,
  sourceSection = "category_hubs"
) => {
  logAnalyticsEvent("category_hub_click", {
    category_id: categoryId,
    category_title: categoryTitle,
    source_section: sourceSection,
    from_path: getCurrentPath(),
  });
  logAnalyticsEvent("select_content", {
    content_type: "category",
    item_id: categoryId,
    item_name: categoryTitle,
  });
};

export const logProjectClick = (project, sourceSection = "project_grid") => {
  if (!project) return;
  logAnalyticsEvent("project_card_click", {
    project_id: project.id,
    project_title: project.title,
    project_category: project.categoryId || "unknown",
    source_section: sourceSection,
    from_path: getCurrentPath(),
  });
  logAnalyticsEvent("select_content", {
    content_type: "project",
    item_id: project.id,
    item_name: project.title,
    category: project.categoryId || "unknown",
  });
};

export const logHeroInteraction = (action, project, slideIndex) => {
  logAnalyticsEvent("hero_interaction", {
    action,
    project_id: project?.id || "unknown",
    project_title: project?.title || "unknown",
    slide_index: slideIndex,
  });
};

export const logProjectTabSwitch = (
  project,
  fromTab,
  toTab,
  previousTabSeconds = 0
) => {
  if (!project) return;
  logAnalyticsEvent("project_tab_switch", {
    project_id: project.id,
    project_title: project.title,
    from_tab: fromTab,
    to_tab: toTab,
    previous_tab_seconds: Math.max(0, Math.round(previousTabSeconds)),
  });
};

export const logProjectScreenshotView = (
  project,
  screenshotTitle,
  screenshotIndex
) => {
  if (!project) return;
  logAnalyticsEvent("project_screenshot_view", {
    project_id: project.id,
    project_title: project.title,
    screenshot_title: screenshotTitle || `Screenshot ${screenshotIndex + 1}`,
    screenshot_index: screenshotIndex,
  });
};

export const logProjectExternalLink = (project, linkType, targetUrl) => {
  if (!project) return;
  logAnalyticsEvent("project_external_link", {
    project_id: project.id,
    project_title: project.title,
    link_type: linkType,
    target_url: targetUrl,
  });
};

export const logFilmInteraction = (action, filmTitle, extra = {}) => {
  logAnalyticsEvent("film_interaction", {
    action,
    film_title: filmTitle || "unknown",
    ...extra,
  });
};

export const logSocialLinkClick = (platform, url, placement = "general") => {
  logAnalyticsEvent("outbound_social_click", {
    platform,
    placement,
    target_url: url,
    from_path: getCurrentPath(),
  });
};
