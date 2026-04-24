import React, { useState } from "react";
import { Settings, Trash2, Loader, AlertTriangle } from "lucide-react";
import toast from "react-hot-toast";
import { revokeCertificate } from "../utils/api";

export default function AdminPage() {
  const [hash, setHash] = useState("");
  const [loading, setLoading] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [result, setResult] = useState(null);

  const handleRevoke = async () => {
    if (!hash.trim()) return toast.error("Enter a certificate hash");
    if (!confirm) {
      setConfirm(true);
      return toast("Click Revoke again to confirm", { icon: "⚠️" });
    }

    setLoading(true);
    setResult(null);
    try {
      const { data } = await revokeCertificate(hash.trim());
      setResult(data);
      toast.success("Certificate revoked from blockchain");
      setHash("");
      setConfirm(false);
    } catch (err) {
      toast.error(err.response?.data?.error || "Revocation failed");
      setConfirm(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "760px", margin: "0 auto", padding: "3rem 2rem" }}>
      <div className="animate-fade">
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "0.5rem" }}>
          <Settings size={24} color="var(--accent)" />
          <h1 style={{ fontSize: "1.8rem", fontWeight: 800 }}>Admin Panel</h1>
        </div>
        <p style={{ color: "var(--text2)", marginBottom: "2.5rem" }}>
          Revoke certificates from the blockchain. Only the contract owner wallet can perform this action.
        </p>
      </div>

      {/* Warning Banner */}
      <div className="animate-fade" style={{
        display: "flex",
        gap: "12px",
        padding: "1rem 1.25rem",
        background: "rgba(255,170,0,0.08)",
        border: "1px solid rgba(255,170,0,0.3)",
        borderRadius: "10px",
        marginBottom: "2rem",
        animationDelay: "0.05s",
      }}>
        <AlertTriangle size={20} color="var(--warning)" style={{ flexShrink: 0, marginTop: "2px" }} />
        <div>
          <p style={{ fontWeight: 700, color: "var(--warning)", marginBottom: "4px" }}>Admin Action — Irreversible</p>
          <p style={{ color: "var(--text2)", fontSize: "0.875rem", lineHeight: 1.6 }}>
            Revoking a certificate removes it from the blockchain registry.
            This action is permanent. Make sure the wallet connected is the contract owner.
          </p>
        </div>
      </div>

      {/* Revoke Form */}
      <div className="animate-fade" style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "16px",
        padding: "2rem",
        animationDelay: "0.1s",
      }}>
        <h2 style={{ fontWeight: 700, marginBottom: "1.5rem", fontSize: "1.1rem" }}>Revoke Certificate</h2>

        <label style={{ display: "block", marginBottom: "6px", color: "var(--text2)", fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 600 }}>
          Certificate Hash
        </label>
        <textarea
          value={hash}
          onChange={(e) => { setHash(e.target.value); setConfirm(false); }}
          placeholder="0xa1b2c3d4..."
          rows={3}
          style={{
            width: "100%",
            padding: "12px 16px",
            background: "var(--surface2)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius)",
            color: "var(--text)",
            fontFamily: "var(--font-mono)",
            fontSize: "0.85rem",
            outline: "none",
            resize: "vertical",
            marginBottom: "1.25rem",
            transition: "border-color var(--transition)",
          }}
          onFocus={(e) => e.target.style.borderColor = "var(--danger)"}
          onBlur={(e) => e.target.style.borderColor = "var(--border)"}
        />

        <button
          onClick={handleRevoke}
          disabled={loading || !hash.trim()}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            padding: "12px 24px",
            background: confirm ? "var(--danger)" : loading ? "var(--surface2)" : "rgba(255,68,68,0.1)",
            color: confirm ? "#fff" : loading ? "var(--text2)" : "var(--danger)",
            border: `1px solid ${confirm ? "var(--danger)" : "rgba(255,68,68,0.3)"}`,
            borderRadius: "var(--radius)",
            fontWeight: 700,
            fontFamily: "var(--font-display)",
            cursor: loading || !hash.trim() ? "not-allowed" : "pointer",
            transition: "all var(--transition)",
          }}
        >
          {loading
            ? <><Loader size={16} className="animate-spin" /> Revoking...</>
            : <><Trash2 size={16} /> {confirm ? "⚠ Confirm Revocation" : "Revoke Certificate"}</>
          }
        </button>
      </div>

      {/* Result */}
      {result && (
        <div className="animate-fade" style={{
          marginTop: "2rem",
          padding: "1.25rem",
          background: "rgba(255,68,68,0.05)",
          border: "1px solid rgba(255,68,68,0.3)",
          borderRadius: "12px",
        }}>
          <p style={{ fontWeight: 700, color: "var(--danger)", marginBottom: "8px" }}>Certificate Revoked</p>
          <p style={{ color: "var(--text2)", fontSize: "0.8rem", marginBottom: "4px" }}>Transaction:</p>
          <code style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--text2)", wordBreak: "break-all" }}>
            {result.txHash}
          </code>
        </div>
      )}

      {/* Instructions */}
      <div className="animate-fade" style={{
        marginTop: "2.5rem",
        padding: "1.5rem",
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "16px",
        animationDelay: "0.2s",
      }}>
        <h3 style={{ fontWeight: 700, marginBottom: "1rem" }}>Quick Guide</h3>
        <div style={{ display: "grid", gap: "0.75rem" }}>
          {[
            "Only the wallet that deployed the contract can issue or revoke.",
            "Certificate hash is shown after issuing — save it.",
            "For issuing: go to the Issue page and fill out the form.",
            "For verifying: go to the Verify page and upload or paste hash.",
          ].map((tip, i) => (
            <div key={i} style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
              <span style={{
                fontFamily: "var(--font-mono)",
                color: "var(--accent)",
                fontSize: "0.8rem",
                flexShrink: 0,
              }}>0{i + 1}</span>
              <p style={{ color: "var(--text2)", fontSize: "0.875rem", lineHeight: 1.6 }}>{tip}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
