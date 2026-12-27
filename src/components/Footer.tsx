import { Link } from "react-router-dom";
import auscoraWordmark from "@/assets/site/auscora-wordmark.png";

const Footer = () => {
  return (
    <footer style={{ background: "#1f4460", color: "#ffffff" }}>
      <div
        style={{
          maxWidth: "1360px",
          margin: "0 auto",
          paddingLeft: "24px",
          paddingRight: "24px",
          paddingTop: "64px",
          paddingBottom: "48px",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          gap: "48px",
        }}
      >
        <div
          style={{
            flex: "0 1 520px",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: "18px",
          }}
        >
          <img
            src={auscoraWordmark}
            alt="AUSCORA"
            style={{ width: "152px", height: "20px", filter: "brightness(0) invert(1)" }}
          />
          <h2
            style={{
              margin: "0",
              fontWeight: "500",
              letterSpacing: "-0.025em",
              lineHeight: "1.06",
              fontSize: "36px",
              marginTop: "4px",
            }}
          >
            Listening for
            <br />
            what comes next.
          </h2>
          <p
            style={{ margin: "0", maxWidth: "520px", fontSize: "17px", lineHeight: "1.35", color: "#a9b4bc" }}
          >
            Continuous monitoring for people living with COPD, built with clinicians.
          </p>
          <Link
            to="/contact"
            className="b"
            style={{
              display: "inline-block",
              textDecoration: "none",
              fontWeight: "500",
              fontSize: "16px",
              letterSpacing: "-0.02em",
              lineHeight: "49px",
              padding: "0 38px",
              borderRadius: "27px",
              whiteSpace: "nowrap",
              background: "#ffffff",
              color: "#1f4460",
              border: "1.5px solid #ffffff",
            }}
          >
            Talk to us
          </Link>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://www.linkedin.com/company/auscora"
            style={{ color: "#ffffff", fontSize: "16px" }}
          >
            LinkedIn
          </a>
          <div
            style={{
              alignSelf: "stretch",
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              gap: "16px 48px",
              fontSize: "16px",
              lineHeight: "1.35",
              color: "#a9b4bc",
            }}
          >
            <a href="mailto:auscoradk@gmail.com" style={{ textDecoration: "none", color: "#a9b4bc" }}>
              auscoradk@gmail.com
            </a>
            <div>
              CVR: 46721063
              <br />
              Centrifugevej 374
              <br />
              2800 Kongens Lyngby
            </div>
          </div>
          <div style={{ fontSize: "13px", color: "#a9b4bc" }}>Some images created with AI</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <Link
            to="/"
            style={{
              textDecoration: "none",
              color: "#c6cfd5",
              fontSize: "16px",
              letterSpacing: "-0.02em",
              lineHeight: "1.8",
            }}
          >
            Home
          </Link>
          <Link
            to="/team"
            style={{
              textDecoration: "none",
              color: "#c6cfd5",
              fontSize: "16px",
              letterSpacing: "-0.02em",
              lineHeight: "1.8",
            }}
          >
            Team
          </Link>
          <Link
            to="/vision"
            style={{
              textDecoration: "none",
              color: "#c6cfd5",
              fontSize: "16px",
              letterSpacing: "-0.02em",
              lineHeight: "1.8",
            }}
          >
            Vision
          </Link>
          <Link
            to="/careers"
            style={{
              textDecoration: "none",
              color: "#c6cfd5",
              fontSize: "16px",
              letterSpacing: "-0.02em",
              lineHeight: "1.8",
            }}
          >
            Careers
          </Link>
          <Link
            to="/contact"
            style={{
              textDecoration: "none",
              color: "#c6cfd5",
              fontSize: "16px",
              letterSpacing: "-0.02em",
              lineHeight: "1.8",
            }}
          >
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
