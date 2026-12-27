import { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";

/** The header bar stays at the top while scrolling. */
const Layout = ({ children }: { children: ReactNode }) => (
  <div className="site">
    <div className="site-bar">
      <Header />
    </div>
    <main>{children}</main>
    <Footer />
  </div>
);

export default Layout;
