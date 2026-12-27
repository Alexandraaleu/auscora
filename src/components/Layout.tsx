import { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";

/** `hero` places the header on top of a full-width dark hero (homepage). */
const Layout = ({ children, hero }: { children: ReactNode; hero?: ReactNode }) => (
  <div className="site">
    <div style={hero ? { background: "#0b131a" } : undefined}>
      <div style={{ position: "relative", zIndex: 2, padding: "9px 1.2% 0" }}>
        <Header />
      </div>
      {hero}
    </div>
    <main>{children}</main>
    <Footer />
  </div>
);

export default Layout;
