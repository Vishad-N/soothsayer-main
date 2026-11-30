/** The Sanity project. Both values are public: they name the project and open nothing by themselves. */
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const apiVersion = "2026-11-01";
/** Without a project the site reads the local copy in content/, so it still builds and runs. */
export const sanityConfigured = /^[a-z0-9]+$/.test(projectId);
