"use client";

import { useEffect, useRef } from "react";

export default function useCarouselFocus() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    function syncSlides() {
      container?.querySelectorAll<HTMLElement>(".slick-slide[aria-hidden]").forEach((slide) => {
        slide.inert = slide.getAttribute("aria-hidden") === "true";
      });
    }

    syncSlides();
    const observer = new MutationObserver(syncSlides);
    observer.observe(container, { subtree: true, childList: true, attributes: true, attributeFilter: ["aria-hidden"] });
    return () => observer.disconnect();
  }, []);

  return ref;
}
