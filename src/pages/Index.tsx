import { Link } from "react-router-dom";
import { useState } from "react";
import Layout from "@/components/Layout";
import dtuSkylab from "@/assets/site/dtu-skylab.png";
import bioinnovation from "@/assets/site/bioinnovation.png";
import christianNielsensFond from "@/assets/site/christian-nielsens-fond.png";
import ottoMonstedFond from "@/assets/site/otto-monsted-fond.png";
import ottoBruunsFond from "@/assets/site/otto-bruuns-fond.png";
import mikrolegat from "@/assets/site/mikrolegat.png";
import careAi from "@/assets/site/care-ai.jpg";
import hero from "@/assets/site/hero.jpg";

const Index = () => {
  const [open, setOpen] = useState(1);
  const toggle = (i: number) => setOpen(open === i ? 0 : i);
  return (
    <Layout
      hero={
        <>
          <section
            style={{
              position: "relative",
              margin: "-40px 1% 0",
              minHeight: "850px",
              overflow: "hidden",
              backgroundColor: "#1f4460",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <img
              className="hero-photo"
              src={hero}
              alt="A nurse and an older man smiling as they talk"
              style={{
                position: "absolute",
                left: "0",
                top: "40px",
                width: "100%",
                height: "calc(100% - 40px)",
                objectFit: "cover",
                objectPosition: "50% 0%",
                filter: "brightness(0.46)",
              }}
            />
            <div
              style={{
                position: "relative",
                padding: "110px 24px 60px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: "30px",
                color: "#ffffff",
              }}
            >
              <h1
                style={{
                  margin: "0",
                  fontWeight: "500",
                  letterSpacing: "-0.025em",
                  lineHeight: "1.06",
                  fontSize: "clamp(44px, 5.4vw, 78px)",
                }}
              >
                <span className="w" style={{ animationDelay: "0.00s" }}>
                  Listening
                </span>{" "}
                <span className="w" style={{ animationDelay: "0.09s" }}>
                  for
                </span>{" "}
                <span className="w" style={{ animationDelay: "0.18s" }}>
                  what
                </span>{" "}
                <span className="w" style={{ animationDelay: "0.27s" }}>
                  comes
                </span>{" "}
                <span className="w" style={{ animationDelay: "0.36s" }}>
                  next.
                </span>
              </h1>
              <p style={{ margin: "0", fontSize: "18px", letterSpacing: "-0.01em" }}>
                We are developing a small sensor for people living with COPD.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "16px" }}>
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
                <Link
                  to="/vision"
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
                    background: "transparent",
                    color: "#ffffff",
                    border: "1.5px solid #ffffff",
                  }}
                >
                  Our vision
                </Link>
              </div>
            </div>
          </section>
          <div style={{ height: "20px" }} />
        </>
      }
    >
      <section
        style={{
          maxWidth: "1360px",
          margin: "0 auto",
          paddingLeft: "24px",
          paddingRight: "24px",
          paddingTop: "84px",
          paddingBottom: "100px",
          display: "flex",
          flexDirection: "column",
          gap: "40px",
        }}
      >
        <section
          aria-label="Our supporters"
          style={{
            width: "100%",
            maxWidth: "1312px",
            boxSizing: "border-box",
            margin: "-22px auto 51px",
            minHeight: "44px",
            overflow: "hidden",
            WebkitMaskImage: "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
            maskImage: "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
          }}
        >
          <div className="m" style={{ display: "flex", width: "max-content" }}>
            <div
              style={{
                flex: "none",
                minWidth: "1312px",
                boxSizing: "border-box",
                paddingRight: "72px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "72px",
              }}
            >
              <img
                src={dtuSkylab}
                alt="DTU Skylab"
                style={{ height: "20px", width: "auto", filter: "grayscale(1)" }}
              />
              <img
                src={bioinnovation}
                alt="BioInnovation Institute"
                style={{ height: "40px", width: "auto", filter: "grayscale(1)" }}
              />
              <img
                src={christianNielsensFond}
                alt="Christian Nielsens Fond"
                style={{ height: "44px", width: "auto", filter: "grayscale(1)" }}
              />
              <img
                src={ottoMonstedFond}
                alt="Otto Mønsteds Fond"
                style={{ height: "30px", width: "auto", filter: "grayscale(1)" }}
              />
              <img
                src={ottoBruunsFond}
                alt="Otto Bruuns Fond"
                style={{ height: "22px", width: "auto", filter: "grayscale(1)" }}
              />
              <img
                src={mikrolegat}
                alt="Mikrolegat"
                style={{ height: "38px", width: "auto", filter: "grayscale(1)" }}
              />
            </div>
            <div
              aria-hidden="true"
              style={{
                flex: "none",
                minWidth: "1312px",
                boxSizing: "border-box",
                paddingRight: "72px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "72px",
              }}
            >
              <img src={dtuSkylab} alt="" style={{ height: "20px", width: "auto", filter: "grayscale(1)" }} />
              <img
                src={bioinnovation}
                alt=""
                style={{ height: "40px", width: "auto", filter: "grayscale(1)" }}
              />
              <img
                src={christianNielsensFond}
                alt=""
                style={{ height: "44px", width: "auto", filter: "grayscale(1)" }}
              />
              <img
                src={ottoMonstedFond}
                alt=""
                style={{ height: "30px", width: "auto", filter: "grayscale(1)" }}
              />
              <img
                src={ottoBruunsFond}
                alt=""
                style={{ height: "22px", width: "auto", filter: "grayscale(1)" }}
              />
              <img
                src={mikrolegat}
                alt=""
                style={{ height: "38px", width: "auto", filter: "grayscale(1)" }}
              />
            </div>
          </div>
        </section>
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
          The product
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "48px 60px" }}>
          <div style={{ flex: "1 1 420px", display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ background: "#1f4460", borderRadius: "9px", overflow: "hidden" }}>
              <svg
                aria-hidden="true"
                viewBox="0 0 540 420"
                style={{ display: "block", width: "100%", height: "auto" }}
              >
                <circle
                  className="r"
                  cx="270"
                  cy="210"
                  r="190"
                  fill="none"
                  stroke="#a9c8dc"
                  strokeWidth="1.5"
                  opacity="0.4"
                />
                <circle
                  className="r"
                  cx="270"
                  cy="210"
                  r="146"
                  fill="none"
                  stroke="#a9c8dc"
                  strokeWidth="3"
                  opacity="0.4"
                />
                <circle
                  className="r"
                  cx="270"
                  cy="210"
                  r="104"
                  fill="none"
                  stroke="#a9c8dc"
                  strokeWidth="9"
                  opacity="0.4"
                />
                <circle cx="270" cy="210" r="64" fill="#a9c8dc" opacity="0.4" />
              </svg>
            </div>
          </div>
          <div
            style={{
              flex: "1 1 420px",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: "18px",
            }}
          >
            <h2
              style={{
                margin: "0",
                fontWeight: "500",
                letterSpacing: "-0.025em",
                lineHeight: "1.06",
                fontSize: "48px",
              }}
            >
              The AUSCORA wearable
            </h2>
            <p style={{ margin: "0", fontSize: "19px", lineHeight: "1.35", letterSpacing: "-0.02em" }}>
              A small sensor for use at home, with the aim of bringing a change to a clinician sooner.
            </p>
            <div style={{ alignSelf: "stretch", display: "flex", flexDirection: "column", gap: "6px" }}>
              <div style={{ background: "#edeff0", borderRadius: "8px" }}>
                <button
                  type="button"
                  onClick={() => toggle(1)}
                  aria-expanded={open === 1}
                  style={{
                    width: "100%",
                    minHeight: "44px",
                    border: "0",
                    background: "transparent",
                    font: "inherit",
                    fontWeight: "500",
                    color: "#0b131a",
                    textAlign: "left",
                    padding: "0 14px",
                    display: "flex",
                    alignItems: "center",
                    gap: "13px",
                    cursor: "pointer",
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      fontSize: "24px",
                      fontWeight: "400",
                      lineHeight: "1",
                      color: "#6b7780",
                      width: "14px",
                    }}
                  >
                    {open === 1 ? "–" : "+"}
                  </span>
                  <span>Who is it for?</span>
                </button>
                {open === 1 && (
                  <>
                    <p style={{ margin: "0", padding: "0 20px 16px 41px", color: "#4d5a64" }}>
                      People living with COPD, and the respiratory teams who look after them.
                    </p>
                  </>
                )}
              </div>
              <div style={{ background: "#edeff0", borderRadius: "8px" }}>
                <button
                  type="button"
                  onClick={() => toggle(2)}
                  aria-expanded={open === 2}
                  style={{
                    width: "100%",
                    minHeight: "44px",
                    border: "0",
                    background: "transparent",
                    font: "inherit",
                    fontWeight: "500",
                    color: "#0b131a",
                    textAlign: "left",
                    padding: "0 14px",
                    display: "flex",
                    alignItems: "center",
                    gap: "13px",
                    cursor: "pointer",
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      fontSize: "24px",
                      fontWeight: "400",
                      lineHeight: "1",
                      color: "#6b7780",
                      width: "14px",
                    }}
                  >
                    {open === 2 ? "–" : "+"}
                  </span>
                  <span>Why at home?</span>
                </button>
                {open === 2 && (
                  <>
                    <p style={{ margin: "0", padding: "0 20px 16px 41px", color: "#4d5a64" }}>
                      Flare-ups start between appointments, when nobody is watching.
                    </p>
                  </>
                )}
              </div>
              <div style={{ background: "#edeff0", borderRadius: "8px" }}>
                <button
                  type="button"
                  onClick={() => toggle(3)}
                  aria-expanded={open === 3}
                  style={{
                    width: "100%",
                    minHeight: "44px",
                    border: "0",
                    background: "transparent",
                    font: "inherit",
                    fontWeight: "500",
                    color: "#0b131a",
                    textAlign: "left",
                    padding: "0 14px",
                    display: "flex",
                    alignItems: "center",
                    gap: "13px",
                    cursor: "pointer",
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      fontSize: "24px",
                      fontWeight: "400",
                      lineHeight: "1",
                      color: "#6b7780",
                      width: "14px",
                    }}
                  >
                    {open === 3 ? "–" : "+"}
                  </span>
                  <span>Who sees the data?</span>
                </button>
                {open === 3 && (
                  <>
                    <p style={{ margin: "0", padding: "0 20px 16px 41px", color: "#4d5a64" }}>
                      The care team. They review it and decide what to do next.
                    </p>
                  </>
                )}
              </div>
            </div>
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
                background: "#1f4460",
                color: "#ffffff",
                border: "1.5px solid #1f4460",
              }}
            >
              Join the waiting list
            </Link>
          </div>
        </div>
      </section>
      <section style={{ margin: "0 1%", background: "#e9ebec", borderRadius: "7px" }}>
        <div
          style={{
            maxWidth: "1360px",
            margin: "0 auto",
            paddingLeft: "24px",
            paddingRight: "24px",
            paddingTop: "60px",
            paddingBottom: "60px",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: "20px 32px",
              marginBottom: "28px",
            }}
          >
            <div>
              <h2
                style={{
                  margin: "0",
                  fontWeight: "500",
                  letterSpacing: "-0.025em",
                  lineHeight: "1.06",
                  fontSize: "54px",
                }}
              >
                From home to clinician
              </h2>
              <p style={{ margin: "12px 0 0", maxWidth: "480px", fontSize: "17px", color: "#4d5a64" }}>
                Nothing to press and nothing to log. The person lives their day, and the care team gets the
                picture.
              </p>
            </div>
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
                background: "#1f4460",
                color: "#ffffff",
                border: "1.5px solid #1f4460",
              }}
            >
              Talk to us
            </Link>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "28px 20px" }}>
            <div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "8px" }}>
              <div
                style={{
                  position: "relative",
                  overflow: "hidden",
                  height: "386px",
                  borderRadius: "9px",
                  backgroundColor: "#53636f",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "10px",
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
                    objectFit: "cover",
                    objectPosition: "80% 50%",
                    filter: "blur(22px) brightness(1.15)",
                  }}
                />
                <div
                  style={{
                    position: "relative",
                    width: "78%",
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                  }}
                >
                  <div
                    style={{
                      background: "#ffffff",
                      borderRadius: "12px",
                      padding: "14px 18px",
                      fontSize: "15px",
                      boxShadow: "0 10px 30px -12px rgba(11,19,26,0.35)",
                    }}
                  >
                    <div style={{ fontWeight: "600", marginBottom: "14px" }}>This week</div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: "8px",
                          fontSize: "13px",
                          color: "#4d5a64",
                        }}
                      >
                        <span
                          style={{
                            width: "24px",
                            height: "24px",
                            borderRadius: "12px",
                            background: "#1f4460",
                          }}
                        ></span>
                        M
                      </div>
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: "8px",
                          fontSize: "13px",
                          color: "#4d5a64",
                        }}
                      >
                        <span
                          style={{
                            width: "24px",
                            height: "24px",
                            borderRadius: "12px",
                            background: "#1f4460",
                          }}
                        ></span>
                        T
                      </div>
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: "8px",
                          fontSize: "13px",
                          color: "#4d5a64",
                        }}
                      >
                        <span
                          style={{
                            width: "24px",
                            height: "24px",
                            borderRadius: "12px",
                            background: "#1f4460",
                          }}
                        ></span>
                        W
                      </div>
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: "8px",
                          fontSize: "13px",
                          color: "#4d5a64",
                        }}
                      >
                        <span
                          style={{
                            width: "24px",
                            height: "24px",
                            borderRadius: "12px",
                            background: "#1f4460",
                          }}
                        ></span>
                        T
                      </div>
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: "8px",
                          fontSize: "13px",
                          color: "#4d5a64",
                        }}
                      >
                        <span
                          style={{
                            width: "24px",
                            height: "24px",
                            borderRadius: "12px",
                            background: "#1f4460",
                          }}
                        ></span>
                        F
                      </div>
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: "8px",
                          fontSize: "13px",
                          color: "#4d5a64",
                        }}
                      >
                        <span
                          style={{
                            width: "24px",
                            height: "24px",
                            borderRadius: "12px",
                            background: "#e4e7e8",
                          }}
                        ></span>
                        S
                      </div>
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: "8px",
                          fontSize: "13px",
                          color: "#4d5a64",
                        }}
                      >
                        <span
                          style={{
                            width: "24px",
                            height: "24px",
                            borderRadius: "12px",
                            background: "#e4e7e8",
                          }}
                        ></span>
                        S
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <h3 style={{ margin: "0", fontSize: "17px", fontWeight: "600" }}>Worn at home</h3>
              <p style={{ margin: "0", fontSize: "15px", color: "#4d5a64" }}>
                Every day, not one reading at a check-up.
              </p>
            </div>
            <div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "8px" }}>
              <div
                style={{
                  position: "relative",
                  overflow: "hidden",
                  height: "386px",
                  borderRadius: "9px",
                  backgroundColor: "#53636f",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "10px",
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
                    objectFit: "cover",
                    objectPosition: "80% 50%",
                    filter: "blur(22px) brightness(1.15)",
                  }}
                />
                <div
                  style={{
                    position: "relative",
                    width: "78%",
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                  }}
                >
                  <div
                    style={{
                      background: "#ffffff",
                      borderRadius: "12px",
                      padding: "14px 18px",
                      fontSize: "15px",
                      boxShadow: "0 10px 30px -12px rgba(11,19,26,0.35)",
                    }}
                  >
                    <span
                      style={{
                        background: "#e4e7e8",
                        borderRadius: "4px",
                        padding: "2px 8px",
                        fontSize: "13px",
                      }}
                    >
                      New
                    </span>
                    <div style={{ fontWeight: "600", marginTop: "10px" }}>A change</div>
                    <div style={{ color: "#4d5a64" }}>For the care team to review</div>
                  </div>
                  <div
                    style={{
                      background: "#ffffff",
                      borderRadius: "12px",
                      padding: "14px 18px",
                      fontSize: "15px",
                      boxShadow: "0 10px 30px -12px rgba(11,19,26,0.35)",
                    }}
                  >
                    <span style={{ color: "#4d5a64" }}>Earlier this week</span>
                    <br />
                    No change
                  </div>
                </div>
              </div>
              <h3 style={{ margin: "0", fontSize: "17px", fontWeight: "600" }}>Notices change</h3>
              <p style={{ margin: "0", fontSize: "15px", color: "#4d5a64" }}>
                The aim is to pick it up before it becomes an emergency.
              </p>
            </div>
            <div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "8px" }}>
              <div
                style={{
                  position: "relative",
                  overflow: "hidden",
                  height: "386px",
                  borderRadius: "9px",
                  backgroundColor: "#53636f",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "10px",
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
                    objectFit: "cover",
                    objectPosition: "80% 50%",
                    filter: "blur(22px) brightness(1.15)",
                  }}
                />
                <div
                  style={{
                    position: "relative",
                    width: "78%",
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                  }}
                >
                  <div
                    style={{
                      background: "#ffffff",
                      borderRadius: "12px",
                      padding: "14px 18px",
                      fontSize: "15px",
                      boxShadow: "0 10px 30px -12px rgba(11,19,26,0.35)",
                    }}
                  >
                    <div style={{ fontWeight: "600", marginBottom: "8px" }}>Next step</div>
                    <div style={{ padding: "7px 0" }}>Call the patient</div>
                    <div
                      style={{
                        background: "#eef3f6",
                        borderRadius: "7px",
                        padding: "7px 10px",
                        margin: "0 -10px",
                      }}
                    >
                      Book a visit
                    </div>
                    <div style={{ padding: "7px 0" }}>Keep watching</div>
                  </div>
                </div>
              </div>
              <h3 style={{ margin: "0", fontSize: "17px", fontWeight: "600" }}>The clinician decides</h3>
              <p style={{ margin: "0", fontSize: "15px", color: "#4d5a64" }}>
                Information to review. The decision stays with the care team.
              </p>
            </div>
          </div>
          <p style={{ margin: "6px 0 0", fontSize: "13px", color: "#4d5a64" }}>Screens are illustrative.</p>
        </div>
      </section>
      <section
        style={{
          maxWidth: "1360px",
          margin: "0 auto",
          paddingLeft: "24px",
          paddingRight: "24px",
          paddingTop: "104px",
          paddingBottom: "100px",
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
          Why it matters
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
          <h2
            style={{
              margin: "0",
              fontWeight: "500",
              letterSpacing: "-0.025em",
              lineHeight: "1.06",
              fontSize: "54px",
            }}
          >
            Avoid hospitalizations.
            <br />
            Preserve lung function.
          </h2>
          <Link
            to="/vision"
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
            Our vision
          </Link>
        </div>
        <div style={{ marginTop: "30px", display: "flex", flexWrap: "wrap", gap: "10px" }}>
          <div
            style={{
              flex: "1.9 1 420px",
              minHeight: "560px",
              boxSizing: "border-box",
              position: "relative",
              overflow: "hidden",
              borderRadius: "9px",
              backgroundColor: "#101b24",
              color: "#ffffff",
              padding: "34px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-end",
            }}
          >
            <img
              src={careAi}
              alt=""
              style={{
                position: "absolute",
                inset: "0",
                width: "100%",
                height: "100%",
                objectFit: "cover",
                filter: "grayscale(1) brightness(0.45)",
              }}
            />
            <div
              style={{
                position: "relative",
                fontSize: "clamp(64px, 8.4vw, 122px)",
                fontWeight: "500",
                letterSpacing: "-0.035em",
                lineHeight: "0.95",
              }}
            >
              3.4 million
            </div>
            <p
              style={{ position: "relative", margin: "16px 0 0", fontSize: "19px", letterSpacing: "-0.02em" }}
            >
              people died of COPD in 2023. Source: WHO
            </p>
          </div>
          <div style={{ flex: "1 1 320px", display: "flex", flexDirection: "column", gap: "10px" }}>
            <div
              style={{
                flex: "1 1 auto",
                background: "#e9ebec",
                borderRadius: "9px",
                padding: "24px",
                fontSize: "27px",
                lineHeight: "1.24",
                letterSpacing: "-0.015em",
              }}
            >
              COPD makes it hard to breathe, and flare-ups put people in hospital. We want care teams to hear
              about a change while there is still time to act.
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
