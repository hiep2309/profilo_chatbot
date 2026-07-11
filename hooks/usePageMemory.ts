"use client";

import { useEffect } from "react";
import { normalizePageId, type PortfolioPageId } from "@/lib/memory";
import { useMemoryStore } from "@/hooks/useMemoryStore";

const SECTION_IDS = [
  "about",
  "skills",
  "projects",
  "experience",
  "education",
  "photography",
  "contact",
] as const;

/**
 * Tracks the visible portfolio section / hash and writes it into conversation memory.
 */
export function usePageMemory() {
  const setCurrentPage = useMemoryStore((s) => s.setCurrentPage);

  useEffect(() => {
    const applyHash = () => {
      const hash = window.location.hash.replace(/^#/, "");
      setCurrentPage(normalizePageId(hash || "home"));
    };

    applyHash();
    window.addEventListener("hashchange", applyHash);

    const elements = SECTION_IDS.map((id) =>
      document.getElementById(id)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) {
      return () => window.removeEventListener("hashchange", applyHash);
    }

    const ratios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.intersectionRatio);
        }
        let bestId = "home";
        let bestRatio = 0;
        for (const [id, ratio] of ratios) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }
        if (bestRatio >= 0.2) {
          setCurrentPage(normalizePageId(bestId) as PortfolioPageId);
        }
      },
      {
        root: null,
        threshold: [0.2, 0.35, 0.5, 0.65],
        rootMargin: "-20% 0px -35% 0px",
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener("hashchange", applyHash);
      observer.disconnect();
    };
  }, [setCurrentPage]);
}
