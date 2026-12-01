import "lenis/dist/lenis.css";
import { ReactLenis } from "lenis/react";

/** Lenis smooth scroll on the whole page, used once in the layout: `<SmoothScroll client:only="react" />`. */
export default function SmoothScroll() {
  // client:only, so matchMedia exists; reduced motion keeps the native scroll
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return null;
  return <ReactLenis root />;
}
