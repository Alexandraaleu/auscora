import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

/** Start each page at the top or at the linked section; glide when already on the page. */
const ScrollToTop = () => {
  const { pathname, hash, key } = useLocation();
  const last = useRef("");
  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior = last.current === pathname && !calm ? "smooth" : "auto";
    last.current = pathname;
    const section = hash ? document.getElementById(hash.slice(1)) : null;
    if (section) section.scrollIntoView({ behavior });
    else window.scrollTo({ top: 0, behavior });
  }, [pathname, hash, key]);
  return null;
};

export default ScrollToTop;
