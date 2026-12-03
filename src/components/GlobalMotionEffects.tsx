"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * GlobalMotionEffects adds subtle, non-blocking scroll-reveal and staggered
 * grid entrance animations plus tactile click ripples across all pages.
 */
export function GlobalMotionEffects() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const observed = new WeakSet<Element>();
    const revealTimers: number[] = [];

    const revealElement = (el: HTMLElement) => {
      el.classList.remove("motion-reveal-pending");
      el.classList.add("motion-revealed");
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            revealElement(entry.target as HTMLElement);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.04, rootMargin: "0px 0px -24px 0px" }
    );

    const scanTargets = () => {
      const main = document.querySelector("main");
      if (!main) return;

      const gridItems = Array.from(
        main.querySelectorAll<HTMLElement>(".grid > *")
      );
      gridItems.forEach((el, idx) => {
        if (observed.has(el)) return;
        observed.add(el);
        el.classList.add("motion-grid-item");
        el.style.setProperty("--motion-delay", `${Math.min((idx % 8) * 55, 330)}ms`);

        const rect = el.getBoundingClientRect();
        if (rect.top > window.innerHeight * 0.94) {
          el.classList.add("motion-reveal-pending");
          observer.observe(el);
        } else {
          el.classList.add("motion-revealed");
        }
      });

      const sections = Array.from(main.querySelectorAll<HTMLElement>("section"));
      sections.forEach((sec) => {
        if (observed.has(sec)) return;
        observed.add(sec);

        const rect = sec.getBoundingClientRect();
        if (rect.top > window.innerHeight * 0.94) {
          sec.classList.add("motion-reveal-pending");
          observer.observe(sec);
        } else {
          sec.classList.add("motion-revealed");
        }
      });
    };

    scanTargets();
    // Re-scan shortly after async client fetches populate grids
    const t1 = window.setTimeout(scanTargets, 250);
    const t2 = window.setTimeout(scanTargets, 750);
    // Safety fallback so scrolled/dynamic elements never remain partially dimmed
    const safetyTimer = window.setTimeout(() => {
      document
        .querySelectorAll<HTMLElement>(".motion-reveal-pending")
        .forEach(revealElement);
    }, 2400);
    revealTimers.push(t1, t2, safetyTimer);

    const mo = new MutationObserver(() => {
      scanTargets();
    });
    const mainEl = document.querySelector("main");
    if (mainEl) {
      mo.observe(mainEl, { childList: true, subtree: true });
    }

    return () => {
      observer.disconnect();
      mo.disconnect();
      revealTimers.forEach((id) => window.clearTimeout(id));
    };
  }, [pathname]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const handleGlobalClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest(
        "button, a[href], [role='button']"
      ) as HTMLElement | null;
      if (!target || target.hasAttribute("disabled")) return;

      let x = e.clientX;
      let y = e.clientY;
      if (x === 0 && y === 0) {
        const rect = target.getBoundingClientRect();
        x = rect.left + rect.width / 2;
        y = rect.top + rect.height / 2;
      }

      const ripple = document.createElement("span");
      ripple.className = "travago-click-ripple";
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      document.body.appendChild(ripple);

      window.setTimeout(() => {
        ripple.remove();
      }, 480);
    };

    document.addEventListener("click", handleGlobalClick, { passive: true });
    return () => document.removeEventListener("click", handleGlobalClick);
  }, []);

  return null;
}
