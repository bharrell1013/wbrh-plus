import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { initializeAppCheck, ReCaptchaV3Provider } from "firebase/app-check";

const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_FIREBASE_APP_ID,
  measurementId: process.env.REACT_APP_FIREBASE_MEASUREMENT_ID,
};

const missingKeys = Object.entries(firebaseConfig)
  .filter(
    ([key, value]) =>
      !value &&
      key !== "measurementId" // optional
  )
  .map(([key]) => key);

if (missingKeys.length) {
  throw new Error(
    `Missing Firebase environment variables: ${missingKeys.join(", ")}`
  );
}

const app = initializeApp(firebaseConfig);

// Optional Firebase App Check (activates automatically once REACT_APP_FIREBASE_APPCHECK_SITE_KEY is configured)
if (
  typeof window !== "undefined" &&
  process.env.REACT_APP_FIREBASE_APPCHECK_SITE_KEY
) {
  try {
    initializeAppCheck(app, {
      provider: new ReCaptchaV3Provider(
        process.env.REACT_APP_FIREBASE_APPCHECK_SITE_KEY
      ),
      isTokenAutoRefreshEnabled: true,
    });
  } catch (error) {
    console.warn("Firebase App Check initialization skipped:", error);
  }
}

export const db = getFirestore(app);

let analyticsInstance = null;
if (typeof window !== "undefined" && firebaseConfig.measurementId) {
  try {
    analyticsInstance = getAnalytics(app);
  } catch (error) {
    console.warn("Firebase Analytics unavailable:", error);
  }
}

export const analytics = analyticsInstance;
