// Base URL of the Express backend, shared by every axios client and link.
//
// NEXT_PUBLIC_ variables are inlined into the bundle at build time, so this has
// to be read as the literal `process.env.NEXT_PUBLIC_HTTP_SERVER` (no
// destructuring or dynamic keys), and changing it on Vercel needs a redeploy.
const configured = process.env.NEXT_PUBLIC_HTTP_SERVER;

// `next dev` falls back to the local Express server if the variable is unset.
// A production build has no fallback, so a missing value shows up as an error
// below instead of silently pointing visitors' browsers at their own localhost.
const fallback = process.env.NODE_ENV === "development" ? "http://localhost:4000" : "";

// Paths are appended as `${HTTP_SERVER}/api/...`, so drop any trailing slash
// to avoid "//api/..." (which matches no Express route).
export const HTTP_SERVER = (configured || fallback).replace(/\/+$/, "");

if (!HTTP_SERVER) {
  console.error("NEXT_PUBLIC_HTTP_SERVER is not set; backend requests will fail.");
}
