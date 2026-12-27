import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Start each page at the top, unless the link points to a section. */
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};

export default ScrollToTop;
