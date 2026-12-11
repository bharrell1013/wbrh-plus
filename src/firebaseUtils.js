// src/firebaseUtils.js
import {
  collection,
  getDocs,
  doc,
  getDoc,
  query,
  where,
} from "firebase/firestore";
import { db } from "./firebaseConfig";

// Re-export structured analytics helpers for clean consumption across pages & components
export {
  logAnalyticsEvent,
  logPageView,
  logProjectClick,
  logCategoryClick,
  logNavigationClick,
  logSocialLinkClick,
  logHeroInteraction,
  logProjectTabSwitch,
  logProjectScreenshotView,
  logProjectExternalLink,
  logFilmInteraction,
  reportResolvedPageView,
  usePageAnalytics,
} from "./utils/analytics";

// Simple in-memory cache to avoid redundant Firestore reads across page navigations
let cachedAllProjects = null;
let pendingAllProjectsPromise = null;
let cachedCategories = null;
let pendingCategoriesPromise = null;

// Normalize Firestore project records (fix known typos & add presentation hints)
const normalizeProject = (raw) => {
  if (!raw) return raw;
  const normalized = { ...raw };

  if (
    typeof normalized.title === "string" &&
    normalized.title.includes("Trafflic")
  ) {
    normalized.title = normalized.title.replace("Trafflic", "Traffic");
  }

  return normalized;
};

// Projects (read-only)
export const getProjects = async (categoryId = null) => {
  try {
    const projectsRef = collection(db, "projects");

    if (!categoryId) {
      if (cachedAllProjects) {
        return cachedAllProjects;
      }
      if (!pendingAllProjectsPromise) {
        pendingAllProjectsPromise = getDocs(projectsRef)
          .then((snapshot) => {
            const results = snapshot.docs.map((docSnap) =>
              normalizeProject({
                id: docSnap.id,
                ...docSnap.data(),
                createdAt: docSnap.data().createdAt?.toDate(),
              })
            );
            cachedAllProjects = results;
            return results;
          })
          .finally(() => {
            pendingAllProjectsPromise = null;
          });
      }
      return await pendingAllProjectsPromise;
    }

    // If all projects are already cached in memory, filter locally to save Firestore reads
    if (cachedAllProjects) {
      return cachedAllProjects.filter(
        (p) =>
          p.categoryId === categoryId ||
          (Array.isArray(p.categoryIds) && p.categoryIds.includes(categoryId))
      );
    }

    // Query both categoryId (legacy/primary) and categoryIds (multi-category)
    const q1 = query(projectsRef, where("categoryId", "==", categoryId));
    const q2 = query(
      projectsRef,
      where("categoryIds", "array-contains", categoryId)
    );

    const [snap1, snap2] = await Promise.all([getDocs(q1), getDocs(q2)]);

    // Merge and dedupe results
    const projectMap = new Map();

    const processDoc = (docSnap) => {
      if (!projectMap.has(docSnap.id)) {
        projectMap.set(
          docSnap.id,
          normalizeProject({
            id: docSnap.id,
            ...docSnap.data(),
            createdAt: docSnap.data().createdAt?.toDate(),
          })
        );
      }
    };

    snap1.docs.forEach(processDoc);
    snap2.docs.forEach(processDoc);

    return Array.from(projectMap.values());
  } catch (error) {
    console.error("Error getting projects:", error);
    return [];
  }
};

export const getProject = async (projectId) => {
  try {
    if (cachedAllProjects) {
      const found = cachedAllProjects.find((p) => p.id === projectId);
      if (found) return found;
    }

    const docRef = doc(db, "projects", projectId);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      return normalizeProject({
        id: docSnap.id,
        ...docSnap.data(),
      });
    } else {
      throw new Error("Project not found");
    }
  } catch (error) {
    console.error("Error getting project:", error);
    throw error;
  }
};

// Categories (read-only)
export const getCategories = async () => {
  try {
    if (cachedCategories) {
      return [...cachedCategories];
    }
    if (!pendingCategoriesPromise) {
      pendingCategoriesPromise = getDocs(collection(db, "categories"))
        .then((snapshot) => {
          const results = snapshot.docs.map((docSnap) => ({
            id: docSnap.id,
            ...docSnap.data(),
          }));
          cachedCategories = results;
          return results;
        })
        .finally(() => {
          pendingCategoriesPromise = null;
        });
    }
    const list = await pendingCategoriesPromise;
    return [...list];
  } catch (error) {
    console.error("Error getting categories:", error);
    return [];
  }
};

export const getCategory = async (categoryId) => {
  try {
    if (cachedCategories) {
      const found = cachedCategories.find((c) => c.id === categoryId);
      if (found) return found;
    }

    const docRef = doc(db, "categories", categoryId);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      return {
        id: docSnap.id,
        ...docSnap.data(),
      };
    }
    return null;
  } catch (error) {
    console.error("Error getting category:", error);
    return null;
  }
};

export const getCategoryByDocId = async (docId) => {
  try {
    if (cachedCategories) {
      const found = cachedCategories.find((c) => c.id === docId);
      if (found) return found;
    }

    const docRef = doc(db, "categories", docId);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      return {
        id: docSnap.id,
        ...docSnap.data(),
      };
    }
    return null;
  } catch (error) {
    console.error("Error getting category:", error);
    return null;
  }
};
