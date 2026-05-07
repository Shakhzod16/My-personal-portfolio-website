"use client";

import { useInView as useIntersectionObserverInView } from "react-intersection-observer";

export function useInView(options?: Parameters<typeof useIntersectionObserverInView>[0]) {
  const { ref, inView } = useIntersectionObserverInView({
    triggerOnce: true,
    threshold: 0.2,
    ...options,
  });

  return { ref, inView };
}
