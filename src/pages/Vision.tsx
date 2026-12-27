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
          paddingBottom: "96px",
          display: "flex",
          flexDirection: "column",
          gap: "18px",
        }}
      >
        <div
          style={{
            alignSelf: "flex-start",
            background: "#eef3f6",
            color: "#1f4460",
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
            to="/team#roles"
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
            Join us
          </Link>
        </div>
        <div style={{ marginTop: "14px", display: "flex", flexWrap: "wrap", gap: "10px" }}>
          <div style={{ flex: "1 1 320px", display: "flex", flexDirection: "column", gap: "10px" }}>
            <div
              style={{
                flex: "1 1 auto",
                display: "flex",
                alignItems: "center",
                padding: "24px clamp(0px, 3vw, 44px) 24px 0",
              }}
            >
              <p style={{ margin: "0", fontSize: "29px", lineHeight: "1.26", letterSpacing: "-0.015em" }}>
                People with COPD spend most of their lives away from the clinic. That is where flare-ups
                begin. Our mission is to give care teams a view of those days, so they can act before a change
                becomes an emergency.
              </p>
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
        className="f"
        style={{
          fontFamily: "'Inter Tight', Inter, system-ui, sans-serif",
          fontSize: "16px",
          lineHeight: "1.45",
          color: "#0b131a",
          background:
            "linear-gradient(180deg, #ffffff 0, #f7f9fa 160px, #f7f9fa calc(100% - 160px), #ffffff 100%)",
        }}
      >
        <div
          style={{
            maxWidth: "1310px",
            margin: "0 auto",
            padding: "96px 24px 110px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "44px",
          }}
        >
          <h2
            style={{
              margin: "0",
              fontWeight: "500",
              letterSpacing: "-0.025em",
              lineHeight: "1.06",
              fontSize: "46px",
              maxWidth: "480px",
              textAlign: "center",
            }}
          >
            Care between
            <br />
            the check-ups.
          </h2>
          <div style={{ alignSelf: "stretch", display: "flex", flexWrap: "wrap", gap: "16px" }}>
            <div
              style={{
                flex: "1 1 300px",
                minHeight: "420px",
                boxSizing: "border-box",
                position: "relative",
                overflow: "hidden",
                backgroundColor: "#d9d6d2",
                color: "#0b131a",
                borderRadius: "18px",
                padding: "34px 26px",
              }}
            >
              <img
                src={careAi}
                alt=""
                style={{
                  position: "absolute",
                  inset: "-40px",
                  width: "calc(100% + 80px)",
                  height: "calc(100% + 80px)",
                  maxWidth: "none",
                  objectFit: "cover",
                  objectPosition: "52% 50%",
                  filter: "blur(22px) brightness(1.15)",
                }}
              />
              <h3
                style={{
                  position: "relative",
                  margin: "0",
                  fontWeight: "500",
                  letterSpacing: "-0.03em",
                  lineHeight: "1.06",
                  fontSize: "62px",
                }}
              >
                Daily
              </h3>
              <p style={{ position: "relative", margin: "16px 0 0", fontSize: "17px" }}>
                Not once every few months
              </p>
            </div>
            <div
              style={{
                flex: "1 1 300px",
                minHeight: "420px",
                boxSizing: "border-box",
                position: "relative",
                overflow: "hidden",
                backgroundColor: "#d9d6d2",
                color: "#0b131a",
                borderRadius: "18px",
                padding: "34px 26px",
              }}
            >
              <img
                src={careAi}
                alt=""
                style={{
                  position: "absolute",
                  inset: "-40px",
                  width: "calc(100% + 80px)",
                  height: "calc(100% + 80px)",
                  maxWidth: "none",
                  objectFit: "cover",
                  objectPosition: "52% 50%",
                  filter: "blur(22px) brightness(1.15)",
                }}
              />
              <h3
                style={{
                  position: "relative",
                  margin: "0",
                  fontWeight: "500",
                  letterSpacing: "-0.03em",
                  lineHeight: "1.06",
                  fontSize: "62px",
                }}
              >
                At home
              </h3>
              <p style={{ position: "relative", margin: "16px 0 0", fontSize: "17px" }}>Where life happens</p>
            </div>
            <div
              style={{
                flex: "1 1 300px",
                minHeight: "420px",
                boxSizing: "border-box",
                position: "relative",
                overflow: "hidden",
                backgroundColor: "#d9d6d2",
                color: "#0b131a",
                borderRadius: "18px",
                padding: "34px 26px",
              }}
            >
              <img
                src={careAi}
                alt=""
                style={{
                  position: "absolute",
                  inset: "-40px",
                  width: "calc(100% + 80px)",
                  height: "calc(100% + 80px)",
                  maxWidth: "none",
                  objectFit: "cover",
                  objectPosition: "52% 50%",
                  filter: "blur(22px) brightness(1.15)",
                }}
              />
              <h3
                style={{
                  position: "relative",
                  margin: "0",
                  fontWeight: "500",
                  letterSpacing: "-0.03em",
                  lineHeight: "1.06",
                  fontSize: "62px",
                }}
              >
                Shared
              </h3>
              <p style={{ position: "relative", margin: "16px 0 0", fontSize: "17px" }}>With the care team</p>
            </div>
          </div>
        </div>
      </section>
      <section
        className="f"
        style={{
          maxWidth: "1360px",
          margin: "0 auto",
          paddingLeft: "24px",
          paddingRight: "24px",
          paddingTop: "48px",
          paddingBottom: "120px",
          display: "flex",
          flexDirection: "column",
          gap: "18px",
        }}
      >
        <div
          style={{
            alignSelf: "flex-start",
            background: "#eef3f6",
            color: "#1f4460",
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
          <div style={{ flex: "1 1 260px", borderTop: "1px solid #e1e6e9", paddingTop: "20px" }}>
            <div style={{ fontSize: "82px", fontWeight: "500", letterSpacing: "-0.035em", lineHeight: "1" }}>
              3.4M
            </div>
            <p style={{ margin: "14px 0 0", fontSize: "17px", color: "#4d5a64" }}>deaths from COPD in 2023</p>
          </div>
          <div style={{ flex: "1 1 260px", borderTop: "1px solid #e1e6e9", paddingTop: "20px" }}>
            <div style={{ fontSize: "82px", fontWeight: "500", letterSpacing: "-0.035em", lineHeight: "1" }}>
              3rd
            </div>
            <p style={{ margin: "14px 0 0", fontSize: "17px", color: "#4d5a64" }}>
              leading cause of death worldwide
            </p>
          </div>
          <div style={{ flex: "1 1 260px", borderTop: "1px solid #e1e6e9", paddingTop: "20px" }}>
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
