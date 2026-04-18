import { useEffect, useRef } from "react";

export function useIntersection(ref) {
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.1 }
    );
    const el = ref.current;
    if (el) obs.observe(el);
    return () => el && obs.unobserve(el);
  }, [ref]);
}

export function FadeIn({ children, delay = 0 }) {
  const ref = useRef(null);
  useIntersection(ref);
  return <div ref={ref} className="fade-in" style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}
