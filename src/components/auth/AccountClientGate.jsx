"use client";

/**
 * Pass-through layout wrapper so auth routes render full HTML (headings,
 * links, and copy) during SSR for search crawlers and instant first paint.
 */
export default function AccountClientGate({ children }) {
  return children;
}
