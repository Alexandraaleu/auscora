import { Link } from "react-router-dom";
import auscoraWordmark from "@/assets/site/auscora-wordmark.png";

const Footer = () => {
  return (
    <footer style={{ background: "#1f4460", color: "#ffffff" }}>
      <div
        style={{
          maxWidth: "1360px",
          margin: "0 auto",
          padding: "28px 24px 24px",
          display: "flex",
          flexDirection: "column",
          gap: "18px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "16px 32px",
          }}
        >
          <Link to="/" style={{ display: "flex" }}>
            <img
              src={auscoraWordmark}
              alt="AUSCORA"
              style={{ width: "137px", height: "18px", filter: "brightness(0) invert(1)" }}
            />
          </Link>
          <nav aria-label="Footer" style={{ display: "flex", flexWrap: "wrap", gap: "8px 26px" }}>
            <Link
              to="/"
              style={{
                textDecoration: "none",
                color: "#d5dde2",
                fontSize: "15px",
                fontWeight: "500",
                letterSpacing: "-0.01em",
              }}
            >
              Home
            </Link>
            <Link
              to="/team"
              style={{
                textDecoration: "none",
                color: "#d5dde2",
                fontSize: "15px",
                fontWeight: "500",
                letterSpacing: "-0.01em",
              }}
            >
              Team
            </Link>
            <Link
              to="/vision"
              style={{
                textDecoration: "none",
                color: "#d5dde2",
                fontSize: "15px",
                fontWeight: "500",
                letterSpacing: "-0.01em",
              }}
            >
              Vision
            </Link>
          </nav>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 26px" }}>
            <a
              href="mailto:auscoradk@gmail.com"
              style={{
                textDecoration: "none",
                color: "#d5dde2",
                fontSize: "15px",
                fontWeight: "500",
                letterSpacing: "-0.01em",
              }}
            >
              auscoradk@gmail.com
            </a>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.linkedin.com/company/auscora"
              style={{
                textDecoration: "none",
                color: "#d5dde2",
                fontSize: "15px",
                fontWeight: "500",
                letterSpacing: "-0.01em",
              }}
            >
              LinkedIn
            </a>
          </div>
        </div>
        <div
          style={{
            borderTop: "1px solid #3a5f7a",
            paddingTop: "14px",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: "6px 32px",
            fontSize: "13px",
            color: "#b9c6cf",
          }}
        >
          <span>AUSCORA ApS, CVR 46721063</span>
          <span>Centrifugevej 374, 2800 Kongens Lyngby</span>
          <span>Some images created with AI</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
