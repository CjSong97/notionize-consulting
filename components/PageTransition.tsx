/// <reference types="react/canary" />
import { ViewTransition } from "react";

/**
 * Wraps route content in a named React ViewTransition. Next's bundled React
 * (canary channel) exports it; `experimental.viewTransition` in next.config.ts
 * makes navigations run inside document.startViewTransition. The crossfade is
 * styled via ::view-transition-old/new(page) in app/globals.css.
 */
export default function PageTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ViewTransition name="page">{children}</ViewTransition>;
}
