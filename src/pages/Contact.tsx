import { useState, type FormEvent } from "react";
import { submitLead, type LeadType } from "@/lib/submitLead";
import Layout from "@/components/Layout";

const Contact = () => {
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
          paddingTop: "100px",
          paddingBottom: "110px",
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
            Contact
          </div>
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
              Talk
            </span>{" "}
            <span className="w" style={{ animationDelay: "0.09s" }}>
              to
            </span>{" "}
            <span className="w" style={{ animationDelay: "0.18s" }}>
              us.
            </span>
          </h1>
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
          <div style={{ background: "#e9ebec", borderRadius: "26px", padding: "4px", display: "flex" }}>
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
      <section style={{ background: "#f5f6f6" }}>
        <div
          style={{
            maxWidth: "1310px",
            margin: "0 auto",
            padding: "72px 24px 90px",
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
                background: "#0b131a",
                color: "#ffffff",
                borderRadius: "18px",
                padding: "34px 26px",
              }}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 200 200"
                style={{
                  position: "absolute",
                  right: "-90px",
                  bottom: "-90px",
                  width: "340px",
                  height: "340px",
                  opacity: "0.25",
                }}
              >
                <circle cx="100" cy="100" r="95" fill="none" stroke="#a9c8dc" strokeWidth="1" />
                <circle cx="100" cy="100" r="74" fill="none" stroke="#a9c8dc" strokeWidth="2" />
                <circle cx="100" cy="100" r="53" fill="none" stroke="#a9c8dc" strokeWidth="5" />
                <circle cx="100" cy="100" r="34" fill="#a9c8dc" />
              </svg>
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
                background: "#1f4460",
                color: "#ffffff",
                borderRadius: "18px",
                padding: "34px 26px",
              }}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 200 200"
                style={{
                  position: "absolute",
                  right: "-90px",
                  bottom: "-90px",
                  width: "340px",
                  height: "340px",
                  opacity: "0.25",
                }}
              >
                <circle cx="100" cy="100" r="95" fill="none" stroke="#a9c8dc" strokeWidth="1" />
                <circle cx="100" cy="100" r="74" fill="none" stroke="#a9c8dc" strokeWidth="2" />
                <circle cx="100" cy="100" r="53" fill="none" stroke="#a9c8dc" strokeWidth="5" />
                <circle cx="100" cy="100" r="34" fill="#a9c8dc" />
              </svg>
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
                background: "#0b131a",
                color: "#ffffff",
                borderRadius: "18px",
                padding: "34px 26px",
              }}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 200 200"
                style={{
                  position: "absolute",
                  right: "-90px",
                  bottom: "-90px",
                  width: "340px",
                  height: "340px",
                  opacity: "0.25",
                }}
              >
                <circle cx="100" cy="100" r="95" fill="none" stroke="#a9c8dc" strokeWidth="1" />
                <circle cx="100" cy="100" r="74" fill="none" stroke="#a9c8dc" strokeWidth="2" />
                <circle cx="100" cy="100" r="53" fill="none" stroke="#a9c8dc" strokeWidth="5" />
                <circle cx="100" cy="100" r="34" fill="#a9c8dc" />
              </svg>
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
    </Layout>
  );
};

export default Contact;
