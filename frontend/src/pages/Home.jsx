import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Shield, Zap, Globe, Lock, ArrowRight, ChevronRight } from "lucide-react";
import { getStats } from "../utils/api";

const FEATURES = [
  {
    icon: Shield,
    title: "Tamper-Proof",
    desc: "SHA-256 hashes stored on Ethereum. Any modification to the certificate invalidates it instantly.",
  },
  {
    icon: Globe,
    title: "Globally Verifiable",
    desc: "Anyone, anywhere can verify a certificate in seconds — no login, no middlemen.",
  },
  {
    icon: Lock,
    title: "Immutable Record",
    desc: "Once on the blockchain, records cannot be altered or deleted. The truth is permanent.",
  },
  {
    icon: Zap,
    title: "Instant Verification",
    desc: "Upload a certificate and get a verified result in under 3 seconds.",
  },
];

export default function Home() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    getStats()
      .then((r) => setStats(r.data.total))
      .catch(() => {});
  }, []);

  return (
    <div className="grid-bg" style={{ minHeight: "calc(100vh - 64px)" }}>
      {/* Hero */}
      <section style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "6rem 2rem 4rem",
        textAlign: "center",
      }}>
        <div className="animate-fade" style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          padding: "6px 16px",
          borderRadius: "100px",
          border: "1px solid rgba(0,255,136,0.3)",
          background: "rgba(0,255,136,0.06)",
          marginBottom: "2rem",
          fontSize: "0.8rem",
          fontFamily: "var(--font-mono)",
          color: "var(--accent)",
        }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent)", animation: "pulse 2s infinite" }} />
          Powered by Ethereum Blockchain
        </div>

        <h1 className="animate-fade" style={{
          fontSize: "clamp(2.5rem, 6vw, 5rem)",
          fontWeight: 800,
          lineHeight: 1.1,
          marginBottom: "1.5rem",
          animationDelay: "0.1s",
        }}>
          Certificate Verification<br />
          <span style={{
            background: "linear-gradient(135deg, var(--accent), var(--accent2))",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}>
            You Can Trust
          </span>
        </h1>

        <p className="animate-fade" style={{
          fontSize: "1.15rem",
          color: "var(--text2)",
          maxWidth: "560px",
          margin: "0 auto 3rem",
          lineHeight: 1.7,
          animationDelay: "0.2s",
        }}>
          Issue and verify academic certificates on the blockchain.
          No central authority. No forgery. Transparent and permanent.
        </p>

        <div className="animate-fade" style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap", animationDelay: "0.3s" }}>
          <Link to="/verify" style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "14px 28px",
            background: "var(--accent)",
            color: "var(--bg)",
            borderRadius: "var(--radius)",
            fontWeight: 700,
            fontSize: "0.95rem",
            transition: "all var(--transition)",
          }}
            onMouseEnter={(e) => e.currentTarget.style.opacity = "0.9"}
            onMouseLeave={(e) => e.currentTarget.style.opacity = "1"}
          >
            Verify Certificate <ArrowRight size={18} />
          </Link>
          <Link to="/issue" style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "14px 28px",
            background: "transparent",
            color: "var(--text)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius)",
            fontWeight: 700,
            fontSize: "0.95rem",
            transition: "all var(--transition)",
          }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--accent)"; e.currentTarget.style.color = "var(--accent)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--text)"; }}
          >
            Issue Certificate <ChevronRight size={18} />
          </Link>
        </div>

        {/* Stats */}
        {stats !== null && (
          <div className="animate-fade" style={{
            display: "inline-flex",
            gap: "2rem",
            marginTop: "3rem",
            padding: "1.25rem 2.5rem",
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: "12px",
            animationDelay: "0.4s",
          }}>
            <div>
              <p style={{ fontSize: "1.8rem", fontWeight: 800, fontFamily: "var(--font-mono)", color: "var(--accent)" }}>
                {stats}
              </p>
              <p style={{ color: "var(--text2)", fontSize: "0.8rem" }}>Certificates Issued</p>
            </div>
            <div style={{ width: "1px", background: "var(--border)" }} />
            <div>
              <p style={{ fontSize: "1.8rem", fontWeight: 800, fontFamily: "var(--font-mono)", color: "var(--accent2)" }}>
                100%
              </p>
              <p style={{ color: "var(--text2)", fontSize: "0.8rem" }}>Tamper-Proof</p>
            </div>
          </div>
        )}
      </section>

      {/* How it Works */}
      <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "2rem 2rem 4rem" }}>
        <h2 style={{ textAlign: "center", fontSize: "2rem", fontWeight: 800, marginBottom: "3rem" }}>
          How It Works
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1.5rem" }}>
          {[
            { step: "01", title: "Upload Certificate", desc: "Admin uploads the certificate file to the system." },
            { step: "02", title: "Hash Generated", desc: "System creates a unique SHA-256 fingerprint of the file." },
            { step: "03", title: "Stored on Chain", desc: "The hash is written to Ethereum via smart contract." },
            { step: "04", title: "Verify Anytime", desc: "Anyone can upload and instantly verify authenticity." },
          ].map(({ step, title, desc }) => (
            <div key={step} style={{
              padding: "2rem",
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: "12px",
              position: "relative",
              overflow: "hidden",
            }}>
              <div style={{
                position: "absolute",
                top: "-10px",
                right: "16px",
                fontSize: "4rem",
                fontWeight: 800,
                fontFamily: "var(--font-mono)",
                color: "rgba(0,255,136,0.06)",
                lineHeight: 1,
              }}>{step}</div>
              <p style={{ fontFamily: "var(--font-mono)", color: "var(--accent)", fontSize: "0.8rem", marginBottom: "0.75rem" }}>{step}</p>
              <h3 style={{ fontWeight: 700, marginBottom: "0.5rem" }}>{title}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.6 }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section style={{ background: "var(--surface)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "4rem 2rem" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "2rem" }}>
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <div key={title} style={{ display: "flex", gap: "1rem" }}>
                <div style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "10px",
                  background: "rgba(0,255,136,0.1)",
                  border: "1px solid rgba(0,255,136,0.2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}>
                  <Icon size={18} color="var(--accent)" />
                </div>
                <div>
                  <h3 style={{ fontWeight: 700, marginBottom: "0.4rem" }}>{title}</h3>
                  <p style={{ color: "var(--text2)", fontSize: "0.875rem", lineHeight: 1.6 }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
