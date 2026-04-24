import React from "react";
import { CheckCircle, XCircle, User, BookOpen, Calendar, Building, Hash, ExternalLink } from "lucide-react";

export default function CertificateCard({ result }) {
  if (!result) return null;
  const { isValid, certHash, details } = result;

  return (
    <div
      style={{
        borderRadius: "16px",
        border: `1px solid ${isValid ? "rgba(0,255,136,0.3)" : "rgba(255,68,68,0.3)"}`,
        background: isValid ? "rgba(0,255,136,0.04)" : "rgba(255,68,68,0.04)",
        overflow: "hidden",
        animation: "fadeIn 0.4s ease both",
      }}
    >
      {/* Status Header */}
      <div style={{
        padding: "1.5rem",
        display: "flex",
        alignItems: "center",
        gap: "1rem",
        borderBottom: `1px solid ${isValid ? "rgba(0,255,136,0.15)" : "rgba(255,68,68,0.15)"}`,
      }}>
        {isValid
          ? <CheckCircle size={32} color="var(--accent)" />
          : <XCircle size={32} color="var(--danger)" />
        }
        <div>
          <h3 style={{ fontSize: "1.2rem", fontWeight: 800, color: isValid ? "var(--accent)" : "var(--danger)" }}>
            {isValid ? "Certificate is VALID" : "Certificate is INVALID"}
          </h3>
          <p style={{ color: "var(--text2)", fontSize: "0.85rem" }}>
            {isValid
              ? "This certificate is verified and stored on the blockchain."
              : "This certificate was NOT found on the blockchain. It may be fake or tampered."}
          </p>
        </div>
      </div>

      {/* Hash */}
      <div style={{ padding: "1.25rem 1.5rem", borderBottom: "1px solid var(--border)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
          <Hash size={14} color="var(--text2)" />
          <span style={{ color: "var(--text2)", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
            Certificate Hash
          </span>
        </div>
        <code style={{
          display: "block",
          fontFamily: "var(--font-mono)",
          fontSize: "0.75rem",
          color: "var(--text2)",
          wordBreak: "break-all",
          lineHeight: 1.6,
        }}>
          {certHash}
        </code>
      </div>

      {/* Details (if valid) */}
      {isValid && details && (
        <div style={{ padding: "1.5rem", display: "grid", gap: "1rem" }}>
          {[
            { icon: User, label: "Student Name", value: details.studentName },
            { icon: Hash, label: "Student ID", value: details.studentId },
            { icon: BookOpen, label: "Course", value: details.courseName },
            { icon: Building, label: "Issued By", value: details.issuedBy },
            {
              icon: Calendar,
              label: "Issue Date",
              value: new Date(details.issuedAt).toLocaleDateString("en-IN", {
                year: "numeric", month: "long", day: "numeric",
              }),
            },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
              <Icon size={16} color="var(--accent)" style={{ marginTop: "2px", flexShrink: 0 }} />
              <div>
                <p style={{ color: "var(--text2)", fontSize: "0.75rem", marginBottom: "2px" }}>{label}</p>
                <p style={{ fontWeight: 600 }}>{value}</p>
              </div>
            </div>
          ))}

          {/* Etherscan link */}
          <a
            href={`https://sepolia.etherscan.io/`}
            target="_blank"
            rel="noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              color: "var(--accent2)",
              fontSize: "0.85rem",
              marginTop: "0.5rem",
            }}
          >
            <ExternalLink size={14} />
            View on Etherscan
          </a>
        </div>
      )}
    </div>
  );
}
