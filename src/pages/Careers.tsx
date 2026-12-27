import Layout from "@/components/Layout";

const Careers = () => {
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
          flexWrap: "wrap",
          gap: "24px 60px",
        }}
      >
        <div style={{ flex: "1 1 300px", fontWeight: "600" }}>Join AUSCORA</div>
        <h1
          style={{
            margin: "0",
            fontWeight: "500",
            letterSpacing: "-0.035em",
            lineHeight: "1.12",
            flex: "1 1 480px",
            fontSize: "32px",
          }}
        >
          We are looking for people who want their work to help someone breathe easier.
        </h1>
      </section>
      <section
        style={{
          maxWidth: "1360px",
          margin: "0 auto",
          paddingLeft: "24px",
          paddingRight: "24px",
          paddingTop: "110px",
        }}
      >
        <div
          style={{
            paddingBottom: "24px",
            display: "flex",
            flexWrap: "wrap",
            gap: "6px 24px",
            fontSize: "14px",
            color: "#4d5a64",
          }}
        >
          <span style={{ flex: "1.2 1 220px" }}>Job title</span>
          <span style={{ flex: "1.45 1 220px" }}>Department</span>
          <span style={{ flex: "1.45 1 220px" }}>Where</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <a
            className="b"
            href="mailto:auscoradk@gmail.com"
            style={{
              textDecoration: "none",
              borderTop: "1px solid #c9cfd3",
              padding: "28px 0",
              display: "flex",
              flexWrap: "wrap",
              gap: "6px 24px",
              fontSize: "17px",
            }}
          >
            <span style={{ flex: "1.2 1 220px", fontWeight: "600" }}>Founding engineer</span>
            <span style={{ flex: "1.45 1 220px" }}>Hardware and firmware</span>
            <span style={{ flex: "1.45 1 220px", color: "#4d5a64" }}>Kongens Lyngby, full time</span>
          </a>
          <a
            className="b"
            href="mailto:auscoradk@gmail.com"
            style={{
              textDecoration: "none",
              borderTop: "1px solid #c9cfd3",
              padding: "28px 0",
              display: "flex",
              flexWrap: "wrap",
              gap: "6px 24px",
              fontSize: "17px",
            }}
          >
            <span style={{ flex: "1.2 1 220px", fontWeight: "600" }}>Research collaboration</span>
            <span style={{ flex: "1.45 1 220px" }}>Clinical and signal research</span>
            <span style={{ flex: "1.45 1 220px", color: "#4d5a64" }}>Flexible, part time or project</span>
          </a>
          <a
            className="b"
            href="mailto:auscoradk@gmail.com"
            style={{
              textDecoration: "none",
              borderTop: "1px solid #c9cfd3",
              padding: "28px 0",
              display: "flex",
              flexWrap: "wrap",
              gap: "6px 24px",
              fontSize: "17px",
            }}
          >
            <span style={{ flex: "1.2 1 220px", fontWeight: "600" }}>Open application</span>
            <span style={{ flex: "1.45 1 220px" }}>All departments</span>
            <span style={{ flex: "1.45 1 220px", color: "#4d5a64" }}>Kongens Lyngby</span>
          </a>
        </div>
      </section>
      <section
        style={{
          maxWidth: "1360px",
          margin: "0 auto",
          paddingLeft: "24px",
          paddingRight: "24px",
          paddingTop: "64px",
        }}
      >
        <div style={{ fontSize: "14px", color: "#4d5a64" }}>Email address</div>
        <a href="mailto:auscoradk@gmail.com" style={{ fontSize: "17px" }}>
          auscoradk@gmail.com
        </a>
      </section>
      <section
        style={{
          maxWidth: "1360px",
          margin: "0 auto",
          paddingLeft: "24px",
          paddingRight: "24px",
          paddingTop: "80px",
          paddingBottom: "110px",
          display: "flex",
          flexWrap: "wrap",
          gap: "32px 24px",
        }}
      >
        <div style={{ flex: "1 1 200px", display: "flex", flexDirection: "column", gap: "10px" }}>
          <div style={{ fontWeight: "600" }}>Interviews done</div>
          <div style={{ fontSize: "72px", fontWeight: "500", letterSpacing: "-0.035em", lineHeight: "1" }}>
            50+
          </div>
        </div>
        <div style={{ flex: "1 1 200px", display: "flex", flexDirection: "column", gap: "10px" }}>
          <div style={{ fontWeight: "600" }}>Clinical countries</div>
          <div style={{ fontSize: "72px", fontWeight: "500", letterSpacing: "-0.035em", lineHeight: "1" }}>
            2
          </div>
        </div>
        <div style={{ flex: "1 1 200px", display: "flex", flexDirection: "column", gap: "10px" }}>
          <div style={{ fontWeight: "600" }}>Team size</div>
          <div style={{ fontSize: "72px", fontWeight: "500", letterSpacing: "-0.035em", lineHeight: "1" }}>
            10
          </div>
        </div>
        <div style={{ flex: "1 1 200px", display: "flex", flexDirection: "column", gap: "10px" }}>
          <div style={{ fontWeight: "600" }}>Industry</div>
          <div style={{ fontSize: "72px", fontWeight: "500", letterSpacing: "-0.035em", lineHeight: "1" }}>
            MedTech
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Careers;
