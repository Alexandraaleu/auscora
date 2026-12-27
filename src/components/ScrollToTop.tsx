import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Start each page at the top, or at the linked section (e.g. /team#talk). */
const ScrollToTop = () => {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    const section = hash ? document.getElementById(hash.slice(1)) : null;
    if (section) section.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash, key]);
  return null;
};

export default ScrollToTop;
