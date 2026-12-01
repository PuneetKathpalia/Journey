"use client";

import dynamic from "next/dynamic";

/**
 * The heaviest visual sections (3D globe, three.js project terminal, the
 * phone showcase) are pure canvas/animation with no indexable text, so they
 * are split out of the initial bundle and fetched as the visitor scrolls
 * toward them. Each placeholder reserves its height so nothing jumps.
 */

function reserve(minHeight: string) {
  const Placeholder = () => (
    <div style={{ minHeight }} aria-hidden="true" />
  );
  Placeholder.displayName = "SectionPlaceholder";
  return Placeholder;
}

export const SkillsDeferred = dynamic(
  () => import("@/components/sections/Skills"),
  { ssr: false, loading: reserve("100vh") },
);

export const AchievementsDeferred = dynamic(
  () =>
    import("@/components/AchievementsPhoneShowcase").then(
      (m) => m.AchievementsPhoneShowcase,
    ),
  { ssr: false, loading: reserve("100vh") },
);

export const ProjectsDeferred = dynamic(
  () => import("@/components/sections/Projects"),
  { ssr: false, loading: reserve("60vh") },
);
