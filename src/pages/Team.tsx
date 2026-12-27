import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import founderAlexandra from "@/assets/site/founder-alexandra.jpg";
import founderMauricio from "@/assets/site/founder-mauricio.jpg";
import founderBalavignesh from "@/assets/site/founder-balavignesh.jpg";
import tValentina from "@/assets/site/t-valentina.jpg";
import tMatteo from "@/assets/site/t-matteo.jpg";
import tLucie from "@/assets/site/t-lucie.jpg";
import tDimitros from "@/assets/site/t-dimitros.jpg";
import tMartim from "@/assets/site/t-martim.jpg";
import tEmma from "@/assets/site/t-emma.jpg";
import tZhijin from "@/assets/site/t-zhijin.jpg";
import tTorkild from "@/assets/site/t-torkild.jpg";
import tAnette from "@/assets/site/t-anette.jpg";
import tMads from "@/assets/site/t-mads.jpg";
import tAmalie from "@/assets/site/t-amalie.jpg";

const Team = () => {
  return (
    <Layout>
      <section
        style={{
          maxWidth: "1360px",
          margin: "0 auto",
          paddingLeft: "24px",
          paddingRight: "24px",
          paddingTop: "56px",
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
          Co-founders
        </div>
        <h1
          style={{
            margin: "0",
            fontWeight: "500",
            letterSpacing: "-0.025em",
            lineHeight: "1.06",
            fontSize: "42px",
          }}
        >
          <span className="w" style={{ animationDelay: "0.00s" }}>
            Meet
          </span>{" "}
          <span className="w" style={{ animationDelay: "0.09s" }}>
            the
          </span>{" "}
          <span className="w" style={{ animationDelay: "0.18s" }}>
            three
          </span>{" "}
          <span className="w" style={{ animationDelay: "0.27s" }}>
            founders
          </span>{" "}
          <span className="w" style={{ animationDelay: "0.36s" }}>
            behind
          </span>{" "}
          <span className="w" style={{ animationDelay: "0.45s" }}>
            AUSCORA
          </span>
        </h1>
        <div style={{ marginTop: "24px", display: "flex", flexWrap: "wrap", gap: "24px" }}>
          <div style={{ flex: "1 1 280px", display: "flex", flexDirection: "column", gap: "16px" }}>
            <img
              src={founderAlexandra}
              alt="Alexandra Leu"
              style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover", borderRadius: "10px" }}
            />
            <div
              style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px" }}
            >
              <div>
                <h3
                  style={{
                    margin: "0",
                    fontWeight: "500",
                    letterSpacing: "-0.03em",
                    lineHeight: "1.06",
                    fontSize: "21px",
                  }}
                >
                  Alexandra Leu
                </h3>
                <div style={{ marginTop: "4px", color: "#4d5a64" }}>Co-founder and CEO</div>
              </div>
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://www.linkedin.com/in/alexandra-leu-236a9621a"
                style={{ fontSize: "14px", color: "#0b131a" }}
              >
                LinkedIn
              </a>
            </div>
          </div>
          <div style={{ flex: "1 1 280px", display: "flex", flexDirection: "column", gap: "16px" }}>
            <img
              src={founderMauricio}
              alt="Mauricio Parás"
              style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover", borderRadius: "10px" }}
            />
            <div
              style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px" }}
            >
              <div>
                <h3
                  style={{
                    margin: "0",
                    fontWeight: "500",
                    letterSpacing: "-0.03em",
                    lineHeight: "1.06",
                    fontSize: "21px",
                  }}
                >
                  Mauricio Parás
                </h3>
                <div style={{ marginTop: "4px", color: "#4d5a64" }}>Co-founder and CTO</div>
              </div>
            </div>
          </div>
          <div style={{ flex: "1 1 280px", display: "flex", flexDirection: "column", gap: "16px" }}>
            <img
              src={founderBalavignesh}
              alt="Balavignesh Baskar"
              style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover", borderRadius: "10px" }}
            />
            <div
              style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px" }}
            >
              <div>
                <h3
                  style={{
                    margin: "0",
                    fontWeight: "500",
                    letterSpacing: "-0.03em",
                    lineHeight: "1.06",
                    fontSize: "21px",
                  }}
                >
                  Balavignesh Baskar
                </h3>
                <div style={{ marginTop: "4px", color: "#4d5a64" }}>Co-founder and CMO</div>
              </div>
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://www.linkedin.com/in/balavignesh-baskar-3609a0356/"
                style={{ fontSize: "14px", color: "#0b131a" }}
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>
      <section
        style={{
          maxWidth: "1360px",
          margin: "0 auto",
          paddingLeft: "24px",
          paddingRight: "24px",
          paddingTop: "110px",
          display: "flex",
          flexWrap: "wrap",
          gap: "48px 60px",
        }}
      >
        <div style={{ flex: "1 1 320px", display: "flex", flexDirection: "column", gap: "18px" }}>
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
            Our team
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
            About us
          </h2>
          <p
            style={{
              margin: "0",
              maxWidth: "440px",
              fontSize: "19px",
              lineHeight: "1.35",
              letterSpacing: "-0.02em",
            }}
          >
            Ten people across engineering, clinical work, design and IP. We started in the DTU ecosystem and
            work from Kongens Lyngby.
          </p>
        </div>
        <div
          style={{
            flex: "1.5 1 480px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(130px, 42%), 1fr))",
            gap: "28px 20px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            <img
              src={tValentina}
              alt="Valentina Trolese"
              style={{
                width: "100%",
                aspectRatio: "1 / 1",
                objectFit: "cover",
                borderRadius: "50%",
                filter: "grayscale(1)",
                marginBottom: "12px",
              }}
            />
            <div style={{ fontWeight: "600" }}>Valentina Trolese</div>
            <div style={{ fontSize: "14px", color: "#4d5a64" }}>AI Lead</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            <img
              src={tMatteo}
              alt="Matteo"
              style={{
                width: "100%",
                aspectRatio: "1 / 1",
                objectFit: "cover",
                borderRadius: "50%",
                filter: "grayscale(1)",
                marginBottom: "12px",
              }}
            />
            <div style={{ fontWeight: "600" }}>Matteo</div>
            <div style={{ fontSize: "14px", color: "#4d5a64" }}>Founding Engineer</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            <img
              src={tLucie}
              alt="Lucie"
              style={{
                width: "100%",
                aspectRatio: "1 / 1",
                objectFit: "cover",
                borderRadius: "50%",
                filter: "grayscale(1)",
                marginBottom: "12px",
              }}
            />
            <div style={{ fontWeight: "600" }}>Lucie</div>
            <div style={{ fontSize: "14px", color: "#4d5a64" }}>Patient Journey</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            <img
              src={tDimitros}
              alt="Dimitros"
              style={{
                width: "100%",
                aspectRatio: "1 / 1",
                objectFit: "cover",
                borderRadius: "50%",
                filter: "grayscale(1)",
                marginBottom: "12px",
              }}
            />
            <div style={{ fontWeight: "600" }}>Dimitros</div>
            <div style={{ fontSize: "14px", color: "#4d5a64" }}>Algorithm Developer</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            <img
              src={tMartim}
              alt="Martim"
              style={{
                width: "100%",
                aspectRatio: "1 / 1",
                objectFit: "cover",
                borderRadius: "50%",
                filter: "grayscale(1)",
                marginBottom: "12px",
              }}
            />
            <div style={{ fontWeight: "600" }}>Martim</div>
            <div style={{ fontSize: "14px", color: "#4d5a64" }}>Algorithm Developer</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            <img
              src={tEmma}
              alt="Emma"
              style={{
                width: "100%",
                aspectRatio: "1 / 1",
                objectFit: "cover",
                borderRadius: "50%",
                filter: "grayscale(1)",
                marginBottom: "12px",
              }}
            />
            <div style={{ fontWeight: "600" }}>Emma</div>
            <div style={{ fontSize: "14px", color: "#4d5a64" }}>UX & UI</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            <img
              src={tZhijin}
              alt="Zhijin"
              style={{
                width: "100%",
                aspectRatio: "1 / 1",
                objectFit: "cover",
                borderRadius: "50%",
                filter: "grayscale(1)",
                marginBottom: "12px",
              }}
            />
            <div style={{ fontWeight: "600" }}>Zhijin</div>
            <div style={{ fontSize: "14px", color: "#4d5a64" }}>IP</div>
          </div>
        </div>
      </section>
      <section
        style={{
          maxWidth: "1360px",
          margin: "0 auto",
          paddingLeft: "24px",
          paddingRight: "24px",
          paddingTop: "110px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <h2
          style={{
            margin: "0",
            fontWeight: "500",
            letterSpacing: "-0.025em",
            lineHeight: "1.06",
            fontSize: "54px",
            marginBottom: "40px",
          }}
        >
          Our values
        </h2>
        <div
          style={{
            borderTop: "1px solid #c9cfd3",
            padding: "26px 0",
            display: "flex",
            flexWrap: "wrap",
            gap: "10px 40px",
          }}
        >
          <div style={{ flex: "0 0 60px", color: "#4d5a64" }}>01</div>
          <h3
            style={{
              margin: "0",
              fontWeight: "500",
              letterSpacing: "-0.025em",
              lineHeight: "1.06",
              fontSize: "28px",
              flex: "1 1 280px",
            }}
          >
            Life comes first
          </h3>
          <p style={{ margin: "0", flex: "1.4 1 340px", fontSize: "17px", color: "#4d5a64" }}>
            The wearable fits the person. The person never has to fit the wearable.
          </p>
        </div>
        <div
          style={{
            borderTop: "1px solid #c9cfd3",
            padding: "26px 0",
            display: "flex",
            flexWrap: "wrap",
            gap: "10px 40px",
          }}
        >
          <div style={{ flex: "0 0 60px", color: "#4d5a64" }}>02</div>
          <h3
            style={{
              margin: "0",
              fontWeight: "500",
              letterSpacing: "-0.025em",
              lineHeight: "1.06",
              fontSize: "28px",
              flex: "1 1 280px",
            }}
          >
            Clinicians decide
          </h3>
          <p style={{ margin: "0", flex: "1.4 1 340px", fontSize: "17px", color: "#4d5a64" }}>
            We bring information. The care team makes the call.
          </p>
        </div>
        <div
          style={{
            borderTop: "1px solid #c9cfd3",
            padding: "26px 0",
            display: "flex",
            flexWrap: "wrap",
            gap: "10px 40px",
          }}
        >
          <div style={{ flex: "0 0 60px", color: "#4d5a64" }}>03</div>
          <h3
            style={{
              margin: "0",
              fontWeight: "500",
              letterSpacing: "-0.025em",
              lineHeight: "1.06",
              fontSize: "28px",
              flex: "1 1 280px",
            }}
          >
            Evidence before claims
          </h3>
          <p style={{ margin: "0", flex: "1.4 1 340px", fontSize: "17px", color: "#4d5a64" }}>
            We say what we have shown, and nothing more.
          </p>
        </div>
      </section>
      <section
        style={{
          maxWidth: "1360px",
          margin: "0 auto",
          paddingLeft: "24px",
          paddingRight: "24px",
          paddingTop: "90px",
          display: "flex",
          flexWrap: "wrap",
          gap: "32px 60px",
        }}
      >
        <div style={{ flex: "1 1 320px", display: "flex", flexDirection: "column", gap: "18px" }}>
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
            Mentors
          </div>
          <h2
            style={{
              margin: "0",
              fontWeight: "500",
              letterSpacing: "-0.025em",
              lineHeight: "1.06",
              fontSize: "42px",
            }}
          >
            The people who
            <br />
            keep us sharp
          </h2>
        </div>
        <div
          style={{
            flex: "1.5 1 480px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(130px, 42%), 1fr))",
            gap: "28px 20px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            <img
              src={tTorkild}
              alt="Torkild"
              style={{
                width: "100%",
                aspectRatio: "1 / 1",
                objectFit: "cover",
                borderRadius: "50%",
                filter: "grayscale(1)",
                marginBottom: "12px",
              }}
            />
            <div style={{ fontWeight: "600" }}>Torkild</div>
            <div style={{ fontSize: "14px", color: "#4d5a64" }}>Mentor</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            <img
              src={tAnette}
              alt="Anette"
              style={{
                width: "100%",
                aspectRatio: "1 / 1",
                objectFit: "cover",
                borderRadius: "50%",
                filter: "grayscale(1)",
                marginBottom: "12px",
              }}
            />
            <div style={{ fontWeight: "600" }}>Anette</div>
            <div style={{ fontSize: "14px", color: "#4d5a64" }}>Mentor</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            <img
              src={tMads}
              alt="Mads"
              style={{
                width: "100%",
                aspectRatio: "1 / 1",
                objectFit: "cover",
                borderRadius: "50%",
                filter: "grayscale(1)",
                marginBottom: "12px",
              }}
            />
            <div style={{ fontWeight: "600" }}>Mads</div>
            <div style={{ fontSize: "14px", color: "#4d5a64" }}>Mentor</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            <img
              src={tAmalie}
              alt="Amalie"
              style={{
                width: "100%",
                aspectRatio: "1 / 1",
                objectFit: "cover",
                borderRadius: "50%",
                filter: "grayscale(1)",
                marginBottom: "12px",
              }}
            />
            <div style={{ fontWeight: "600" }}>Amalie</div>
            <div style={{ fontSize: "14px", color: "#4d5a64" }}>Startup Coach</div>
          </div>
        </div>
      </section>
      <section
        style={{
          maxWidth: "1360px",
          margin: "0 auto",
          paddingLeft: "24px",
          paddingRight: "24px",
          paddingTop: "100px",
          paddingBottom: "100px",
        }}
      >
        <div
          style={{
            background: "#e9ebec",
            borderRadius: "9px",
            padding: "44px 40px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "24px",
          }}
        >
          <h2
            style={{
              margin: "0",
              fontWeight: "500",
              letterSpacing: "-0.025em",
              lineHeight: "1.06",
              fontSize: "38px",
            }}
          >
            Want to join the team?
          </h2>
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
            View open roles
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default Team;
