import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import careAi from "@/assets/site/care-ai.jpg";

const Vision = () => {
  return (
    <Layout>
      <section
        style={{
          maxWidth: "1360px",
          margin: "0 auto",
          paddingLeft: "24px",
          paddingRight: "24px",
          paddingTop: "120px",
          display: "flex",
          flexDirection: "column",
          gap: "18px",
        }}
      >
        <div
          style={{
            alignSelf: "flex-start",
            background: "#e4e7e8",
            color: "#0b131a",
            borderRadius: "4px",
            padding: "5px 12px",
            fontSize: "14px",
            fontWeight: "600",
            letterSpacing: "-0.01em",
          }}
        >
          Our vision
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "24px",
          }}
        >
          <h1
            style={{
              margin: "0",
              fontWeight: "500",
              letterSpacing: "-0.025em",
              lineHeight: "1.06",
              fontSize: "64px",
            }}
          >
            <span className="w" style={{ animationDelay: "0.00s" }}>
              Avoid
            </span>{" "}
            <span className="w" style={{ animationDelay: "0.09s" }}>
              hospitalizations.
            </span>
            <br />
            <span className="w" style={{ animationDelay: "0.00s" }}>
              Preserve
            </span>{" "}
            <span className="w" style={{ animationDelay: "0.09s" }}>
              lung
            </span>{" "}
            <span className="w" style={{ animationDelay: "0.18s" }}>
              function.
            </span>
          </h1>
          <Link
            to="/careers"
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
              background: "#1f4460",
              color: "#ffffff",
              border: "1.5px solid #1f4460",
            }}
          >
            Careers
          </Link>
        </div>
        <div style={{ marginTop: "14px", display: "flex", flexWrap: "wrap", gap: "10px" }}>
          <div style={{ flex: "1 1 320px", display: "flex", flexDirection: "column", gap: "10px" }}>
            <div
              style={{
                flex: "1 1 auto",
                background: "#e9ebec",
                borderRadius: "9px",
                padding: "24px",
                fontSize: "25px",
                lineHeight: "1.24",
                letterSpacing: "-0.015em",
              }}
            >
              People with COPD spend most of their lives away from the clinic. That is where flare-ups begin.
              Our mission is to give care teams a view of those days, so they can act before a change becomes
              an emergency.
            </div>
          </div>
          <img
            src={careAi}
            alt="A clinician listening to a patient"
            style={{
              flex: "1.9 1 420px",
              width: "0",
              minWidth: "0",
              height: "640px",
              objectFit: "cover",
              borderRadius: "9px",
            }}
          />
        </div>
      </section>
      <section
        style={{
          maxWidth: "1360px",
          margin: "0 auto",
          paddingLeft: "24px",
          paddingRight: "24px",
          paddingTop: "104px",
          paddingBottom: "110px",
          display: "flex",
          flexDirection: "column",
          gap: "18px",
        }}
      >
        <div
          style={{
            alignSelf: "flex-start",
            background: "#e4e7e8",
            color: "#0b131a",
            borderRadius: "4px",
            padding: "5px 12px",
            fontSize: "14px",
            fontWeight: "600",
            letterSpacing: "-0.01em",
          }}
        >
          The impact of COPD
        </div>
        <h2
          style={{
            margin: "0",
            fontWeight: "500",
            letterSpacing: "-0.025em",
            lineHeight: "1.06",
            fontSize: "54px",
          }}
        >
          Why we do this.
        </h2>
        <div style={{ marginTop: "30px", display: "flex", flexWrap: "wrap", gap: "32px 24px" }}>
          <div style={{ flex: "1 1 260px", borderTop: "1px solid #c9cfd3", paddingTop: "20px" }}>
            <div style={{ fontSize: "82px", fontWeight: "500", letterSpacing: "-0.035em", lineHeight: "1" }}>
              3.4M
            </div>
            <p style={{ margin: "14px 0 0", fontSize: "17px", color: "#4d5a64" }}>deaths from COPD in 2023</p>
          </div>
          <div style={{ flex: "1 1 260px", borderTop: "1px solid #c9cfd3", paddingTop: "20px" }}>
            <div style={{ fontSize: "82px", fontWeight: "500", letterSpacing: "-0.035em", lineHeight: "1" }}>
              3rd
            </div>
            <p style={{ margin: "14px 0 0", fontSize: "17px", color: "#4d5a64" }}>
              leading cause of death worldwide
            </p>
          </div>
          <div style={{ flex: "1 1 260px", borderTop: "1px solid #c9cfd3", paddingTop: "20px" }}>
            <div style={{ fontSize: "82px", fontWeight: "500", letterSpacing: "-0.035em", lineHeight: "1" }}>
              6%
            </div>
            <p style={{ margin: "14px 0 0", fontSize: "17px", color: "#4d5a64" }}>
              of all deaths globally, approximately
            </p>
          </div>
        </div>
        <p style={{ margin: "14px 0 0", fontSize: "14px", color: "#4d5a64" }}>
          Source:{" "}
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://www.who.int/news-room/fact-sheets/detail/chronic-obstructive-pulmonary-disease-(copd)"
            style={{ color: "#4d5a64" }}
          >
            World Health Organization
          </a>
        </p>
      </section>
    </Layout>
  );
};

export default Vision;
