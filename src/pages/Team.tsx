import { useState, type FormEvent } from "react";
import { submitLead, type LeadType } from "@/lib/submitLead";
import Layout from "@/components/Layout";
import founderAlexandra from "@/assets/site/founder-alexandra.jpg";
import founderMauricio from "@/assets/site/founder-mauricio.jpg";
import founderBalavignesh from "@/assets/site/founder-balavignesh.jpg";
import founderValentina from "@/assets/site/founder-valentina.jpg";
import tTorkild from "@/assets/site/t-torkild.jpg";
import tAnette from "@/assets/site/t-anette.jpg";
import tMads from "@/assets/site/t-mads.jpg";
import tAmalie from "@/assets/site/t-amalie.jpg";

const Team = () => {
  const [type, setType] = useState<LeadType>("waitlist");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [trap, setTrap] = useState("");
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !consent) return;
    setBusy(true);
    setNote("");
    try {
      await submitLead({ type, email: email.trim(), comment: message.trim(), consent, website: trap });
      setNote(type === "partner" ? "Thanks. We will write back soon." : "Thanks. You are on the list.");
      setEmail("");
      setMessage("");
      setConsent(false);
    } catch (err) {
      console.error(err);
      setNote("That did not send. Please email auscoradk@gmail.com.");
    } finally {
      setBusy(false);
    }
  };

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
        <div className="tm" style={{ marginTop: "24px", display: "grid", gap: "24px" }}>
          <div style={{ flex: "1 1 260px", display: "flex", flexDirection: "column", gap: "16px" }}>
            <img
              src={founderAlexandra}
              alt="Alexandra Leu"
              style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover", borderRadius: "10px" }}
            />
            <div>
              <div
                style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}
              >
                <h3
                  style={{
                    margin: "0",
                    fontWeight: "500",
                    lineHeight: "1.06",
                    fontSize: "21px",
                    letterSpacing: "-0.03em",
                  }}
                >
                  Alexandra Leu
                </h3>
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  className="b"
                  href="https://www.linkedin.com/in/alexandra-leu-236a9621a"
                  aria-label="Alexandra Leu on LinkedIn"
                  style={{
                    flex: "none",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "44px",
                    height: "44px",
                    margin: "-11px -11px -11px 0",
                    textDecoration: "none",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    width="22"
                    height="22"
                    style={{ display: "block" }}
                  >
                    <rect width="24" height="24" rx="4" fill="#1f4460"></rect>
                    <circle cx="7" cy="7" r="1.7" fill="#ffffff" />
                    <path
                      d="M5.6 10h2.8v8.4H5.6z M10.2 10h2.7v1.2c.5-.8 1.5-1.4 2.7-1.4 2.3 0 3.2 1.5 3.2 3.8v4.8H16v-4.3c0-1.2-.4-1.9-1.4-1.9-1.1 0-1.6.8-1.6 1.9v4.3h-2.8z"
                      fill="#ffffff"
                    />
                  </svg>
                </a>
              </div>
              <div style={{ marginTop: "4px", color: "#4d5a64" }}>CEO & Co-founder</div>
            </div>
          </div>
          <div style={{ flex: "1 1 260px", display: "flex", flexDirection: "column", gap: "16px" }}>
            <img
              src={founderMauricio}
              alt="Mauricio Paras"
              style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover", borderRadius: "10px" }}
            />
            <div>
              <div
                style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}
              >
                <h3
                  style={{
                    margin: "0",
                    fontWeight: "500",
                    lineHeight: "1.06",
                    fontSize: "21px",
                    letterSpacing: "-0.03em",
                  }}
                >
                  Mauricio Paras
                </h3>
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  className="b"
                  href="https://www.linkedin.com/in/mparaslagunes"
                  aria-label="Mauricio Paras on LinkedIn"
                  style={{
                    flex: "none",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "44px",
                    height: "44px",
                    margin: "-11px -11px -11px 0",
                    textDecoration: "none",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    width="22"
                    height="22"
                    style={{ display: "block" }}
                  >
                    <rect width="24" height="24" rx="4" fill="#1f4460"></rect>
                    <circle cx="7" cy="7" r="1.7" fill="#ffffff" />
                    <path
                      d="M5.6 10h2.8v8.4H5.6z M10.2 10h2.7v1.2c.5-.8 1.5-1.4 2.7-1.4 2.3 0 3.2 1.5 3.2 3.8v4.8H16v-4.3c0-1.2-.4-1.9-1.4-1.9-1.1 0-1.6.8-1.6 1.9v4.3h-2.8z"
                      fill="#ffffff"
                    />
                  </svg>
                </a>
              </div>
              <div style={{ marginTop: "4px", color: "#4d5a64" }}>CTO & Co-founder</div>
            </div>
          </div>
          <div style={{ flex: "1 1 260px", display: "flex", flexDirection: "column", gap: "16px" }}>
            <img
              src={founderBalavignesh}
              alt="Balavignesh Baskar"
              style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover", borderRadius: "10px" }}
            />
            <div>
              <div
                style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}
              >
                <h3
                  style={{
                    margin: "0",
                    fontWeight: "500",
                    lineHeight: "1.06",
                    fontSize: "21px",
                    letterSpacing: "-0.03em",
                  }}
                >
                  Balavignesh Baskar
                </h3>
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  className="b"
                  href="https://www.linkedin.com/in/balavignesh-baskar-3609a0356/"
                  aria-label="Balavignesh Baskar on LinkedIn"
                  style={{
                    flex: "none",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "44px",
                    height: "44px",
                    margin: "-11px -11px -11px 0",
                    textDecoration: "none",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    width="22"
                    height="22"
                    style={{ display: "block" }}
                  >
                    <rect width="24" height="24" rx="4" fill="#1f4460"></rect>
                    <circle cx="7" cy="7" r="1.7" fill="#ffffff" />
                    <path
                      d="M5.6 10h2.8v8.4H5.6z M10.2 10h2.7v1.2c.5-.8 1.5-1.4 2.7-1.4 2.3 0 3.2 1.5 3.2 3.8v4.8H16v-4.3c0-1.2-.4-1.9-1.4-1.9-1.1 0-1.6.8-1.6 1.9v4.3h-2.8z"
                      fill="#ffffff"
                    />
                  </svg>
                </a>
              </div>
              <div style={{ marginTop: "4px", color: "#4d5a64" }}>Chief Medical Officer & Co-founder</div>
            </div>
          </div>
          <div style={{ flex: "1 1 260px", display: "flex", flexDirection: "column", gap: "16px" }}>
            <img
              src={founderValentina}
              alt="Valentina Trolese"
              style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover", borderRadius: "10px" }}
            />
            <div>
              <div
                style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}
              >
                <h3
                  style={{
                    margin: "0",
                    fontWeight: "500",
                    lineHeight: "1.06",
                    fontSize: "21px",
                    letterSpacing: "-0.03em",
                  }}
                >
                  Valentina Trolese
                </h3>
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  className="b"
                  href="https://www.linkedin.com/in/valentina-trolese-2aa932380/"
                  aria-label="Valentina Trolese on LinkedIn"
                  style={{
                    flex: "none",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "44px",
                    height: "44px",
                    margin: "-11px -11px -11px 0",
                    textDecoration: "none",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    width="22"
                    height="22"
                    style={{ display: "block" }}
                  >
                    <rect width="24" height="24" rx="4" fill="#1f4460"></rect>
                    <circle cx="7" cy="7" r="1.7" fill="#ffffff" />
                    <path
                      d="M5.6 10h2.8v8.4H5.6z M10.2 10h2.7v1.2c.5-.8 1.5-1.4 2.7-1.4 2.3 0 3.2 1.5 3.2 3.8v4.8H16v-4.3c0-1.2-.4-1.9-1.4-1.9-1.1 0-1.6.8-1.6 1.9v4.3h-2.8z"
                      fill="#ffffff"
                    />
                  </svg>
                </a>
              </div>
              <div style={{ marginTop: "4px", color: "#4d5a64" }}>Head of Algorithm Development</div>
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
          paddingTop: "90px",
          paddingBottom: "20px",
          display: "flex",
          flexWrap: "wrap",
          gap: "32px 60px",
        }}
      >
        <div style={{ flex: "1 1 320px", display: "flex", flexDirection: "column", gap: "18px" }}>
          <h2
            style={{
              margin: "0",
              fontWeight: "500",
              letterSpacing: "-0.025em",
              lineHeight: "1.06",
              fontSize: "42px",
            }}
          >
            Key people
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
            <div style={{ fontSize: "14px", color: "#4d5a64" }}>R&D Engineer</div>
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
            <div style={{ fontSize: "14px", color: "#4d5a64" }}>Regulatory Affairs</div>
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
            <div style={{ fontSize: "14px", color: "#4d5a64" }}>Medical Doctor</div>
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
            <div style={{ fontSize: "14px", color: "#4d5a64" }}>Team Coach</div>
          </div>
        </div>
      </section>
      <section
        id="roles"
        className="f"
        style={{
          marginTop: "60px",
          background:
            "linear-gradient(180deg, #ffffff 0, #f7f9fa 160px, #f7f9fa calc(100% - 160px), #ffffff 100%)",
        }}
      >
        <div
          style={{
            maxWidth: "1360px",
            margin: "0 auto",
            paddingLeft: "24px",
            paddingRight: "24px",
            paddingTop: "110px",
            paddingBottom: "80px",
            display: "flex",
            flexDirection: "column",
            gap: "40px",
          }}
        >
          <h2
            style={{
              margin: "0",
              maxWidth: "760px",
              fontWeight: "500",
              letterSpacing: "-0.025em",
              lineHeight: "1.06",
              fontSize: "42px",
            }}
          >
            We are looking for people who want to help someone breathe easier.
          </h2>
          <div>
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
                  borderTop: "1px solid #e1e6e9",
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
                  borderTop: "1px solid #e1e6e9",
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
                  borderTop: "1px solid #e1e6e9",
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
          </div>
        </div>
      </section>
      <section
        id="talk"
        style={{
          fontFamily: "'Inter Tight', Inter, system-ui, sans-serif",
          fontSize: "16px",
          lineHeight: "1.45",
          color: "#0b131a",
          maxWidth: "1360px",
          margin: "0 auto",
          paddingLeft: "24px",
          paddingRight: "24px",
          paddingTop: "50px",
          paddingBottom: "120px",
          display: "flex",
          flexWrap: "wrap",
          gap: "48px 80px",
        }}
      >
        <div
          style={{
            flex: "1 1 340px",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: "20px",
          }}
        >
          <h2
            style={{
              margin: "0",
              fontWeight: "500",
              letterSpacing: "-0.025em",
              lineHeight: "1.06",
              fontSize: "54px",
            }}
          >
            <span>Talk</span> <span>to</span> <span>us.</span>
          </h2>
          <p style={{ margin: "0", fontSize: "19px", lineHeight: "1.35", letterSpacing: "-0.02em" }}>
            Clinicians, researchers and investors: we read every message.
          </p>
          <a href="mailto:auscoradk@gmail.com" style={{ fontSize: "17px" }}>
            auscoradk@gmail.com
          </a>
          <a
            target="_blank"
            rel="noopener noreferrer"
            className="b"
            href="https://calendar.google.com/calendar/appointments/schedules/AcZssZ16gcU31mcua5u0S2DSxLuAb9GpgzEJ64JUI7WXtf0FuYaQj3DYGZw_oYeDg7UD4laatdPwyYfo?gv=true"
            style={{
              font: "inherit",
              fontWeight: "500",
              minHeight: "52px",
              padding: "0 38px",
              borderRadius: "27px",
              border: "1.5px solid #1f4460",
              background: "#ffffff",
              color: "#1f4460",
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              textDecoration: "none",
            }}
          >
            Book a call
          </a>
        </div>
        <form
          onSubmit={submit}
          style={{ flex: "1.2 1 400px", display: "flex", flexDirection: "column", gap: "18px" }}
        >
          <div style={{ background: "#eef2f4", borderRadius: "26px", padding: "4px", display: "flex" }}>
            <button
              type="button"
              onClick={() => setType("waitlist")}
              aria-pressed={type === "waitlist"}
              style={{
                flex: "1 1 0",
                font: "inherit",
                fontWeight: "500",
                minHeight: "44px",
                border: "0",
                borderRadius: "22px",
                cursor: "pointer",
                background: type === "waitlist" ? "#ffffff" : "transparent",
                color: "#0b131a",
              }}
            >
              Join the waiting list
            </button>
            <button
              type="button"
              onClick={() => setType("partner")}
              aria-pressed={type === "partner"}
              style={{
                flex: "1 1 0",
                font: "inherit",
                fontWeight: "500",
                minHeight: "44px",
                border: "0",
                borderRadius: "22px",
                cursor: "pointer",
                background: type === "partner" ? "#ffffff" : "transparent",
                color: "#0b131a",
              }}
            >
              Work with us
            </button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label htmlFor="em">Email</label>
            <input
              id="em"
              type="email"
              required
              maxLength={255}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              style={{
                width: "100%",
                boxSizing: "border-box",
                minHeight: "50px",
                border: "1px solid #aeb7bd",
                borderRadius: "8px",
                padding: "12px 14px",
                font: "inherit",
                color: "#0b131a",
                background: "#ffffff",
              }}
            />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label htmlFor="ms">Message (optional)</label>
            <textarea
              id="ms"
              maxLength={1000}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              style={{
                width: "100%",
                boxSizing: "border-box",
                minHeight: "50px",
                border: "1px solid #aeb7bd",
                borderRadius: "8px",
                padding: "12px 14px",
                font: "inherit",
                color: "#0b131a",
                background: "#ffffff",
                height: "120px",
                resize: "vertical",
              }}
            ></textarea>
          </div>
          <label
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "10px",
              fontSize: "14px",
              color: "#4d5a64",
            }}
          >
            <input
              type="checkbox"
              required
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              style={{ margin: "4px 0 0" }}
            />
            <span>
              I agree that AUSCORA may store this to reply to me. I can ask for it to be deleted at any time
              by emailing auscoradk@gmail.com.
            </span>
          </label>
          <details style={{ fontSize: "14px", color: "#4d5a64" }}>
            <summary style={{ cursor: "pointer", color: "#1f4460", fontWeight: "500", minHeight: "24px" }}>
              How we use your details
            </summary>
            <p style={{ margin: "10px 0 0", lineHeight: "1.5" }}>
              AUSCORA ApS (CVR 46721063) is responsible for your data. We store your email, your message, your
              consent, the time and the page you wrote from, to reply to you or to send you news about our
              product if you joined the waiting list. The legal basis is your consent (GDPR Article 6(1)(a)),
              and you can withdraw it at any time.
            </p>
            <p style={{ margin: "10px 0 0", lineHeight: "1.5" }}>
              Messages are kept in Google Sheets and the website is hosted by Netlify; both may process data
              outside the EU. We keep your details until you ask us to delete them, or until we no longer need
              them. Please do not send health information here.
            </p>
            <p style={{ margin: "10px 0 0", lineHeight: "1.5" }}>
              You can ask to see, correct, delete, restrict or get a copy of your data at auscoradk@gmail.com,
              or complain to the Danish Data Protection Agency at datatilsynet.dk.
            </p>
          </details>
          <button
            className="b"
            type="submit"
            disabled={busy}
            style={{
              alignSelf: "flex-start",
              font: "inherit",
              fontWeight: "500",
              minHeight: "52px",
              padding: "0 38px",
              borderRadius: "27px",
              border: "0",
              background: "#1f4460",
              color: "#ffffff",
              cursor: "pointer",
            }}
          >
            {busy ? "Sending" : type === "partner" ? "Send message" : "Join the list"}
          </button>
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            value={trap}
            onChange={(e) => setTrap(e.target.value)}
            style={{ position: "absolute", left: "-9999px" }}
          />
          <p role="status" style={{ margin: 0 }}>
            {note}
          </p>
        </form>
      </section>
    </Layout>
  );
};

export default Team;
