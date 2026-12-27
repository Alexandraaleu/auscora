import { Link, useLocation } from "react-router-dom";
import auscoraWordmark from "@/assets/site/auscora-wordmark.png";

const nav = [
  ["/", "Home"],
  ["/team", "Team"],
  ["/vision", "Vision"],
] as const;

const Header = () => {
  const { pathname } = useLocation();
  return (
    <header
      style={{
        background: "#ffffff",
        border: "1px solid rgba(11,19,26,0.08)",
        borderRadius: "12px",
        boxShadow: "0 8px 28px -16px rgba(11,19,26,0.35)",
        padding: "9px 10px 9px 24px",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "10px 24px",
      }}
    >
      <Link to="/" style={{ display: "flex", flex: "1 1 150px" }}>
        <img src={auscoraWordmark} alt="AUSCORA" style={{ width: "144px", height: "19px" }} />
      </Link>
      <nav style={{ display: "flex", flexWrap: "wrap", gap: "8px 26px" }}>
        {nav.map(([to, label]) => (
          <Link
            key={to}
            to={to}
            aria-current={pathname === to ? "page" : undefined}
            style={{
              textDecoration: "none",
              fontSize: "15px",
              fontWeight: pathname === to ? 600 : 500,
              letterSpacing: "-0.01em",
              color: "#0b131a",
            }}
          >
            {label}
          </Link>
        ))}
      </nav>
      <div style={{ flex: "1 1 150px", display: "flex", justifyContent: "flex-end" }}>
        <Link
          to="/team#talk"
          className="b"
          style={{
            textDecoration: "none",
            fontSize: "15px",
            fontWeight: "500",
            letterSpacing: "-0.02em",
            lineHeight: "46px",
            padding: "0 25px",
            borderRadius: "23px",
            background: "#1f4460",
            color: "#ffffff",
            whiteSpace: "nowrap",
          }}
        >
          Talk to us
        </Link>
      </div>
    </header>
  );
};

export default Header;
