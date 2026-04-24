import React, { useState, useEffect } from "react";
import { Search, Loader, Hash } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import FileDropzone from "../components/FileDropzone";
import CertificateCard from "../components/CertificateCard";
import { verifyCertificate, verifyByHash } from "../utils/api";

export default function VerifyPage() {
  const [searchParams] = useSearchParams();
  const [file, setFile] = useState(null);
  const [hashInput, setHashInput] = useState("");
  const [mode, setMode] = useState("file"); // "file" | "hash"
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  // Auto-verify from QR code link (?hash=0x...)
  useEffect(() => {
    const h = searchParams.get("hash");
    if (h) {
      setMode("hash");
      setHashInput(h);
      verifyHash(h);
    }
  }, []);

  const verifyFile = async () => {
    if (!file) return toast.error("Please upload a certificate file");
    setLoading(true);
    setResult(null);
    try {
      const fd = new FormData();
      fd.append("certificate", file);
      const { data } = await verifyCertificate(fd);
      setResult(data);
    } catch (err) {
      toast.error(err.response?.data?.error || "Verification failed");
    } finally {
      setLoading(false);
    }
  };

  const verifyHash = async (hash) => {
    const h = hash || hashInput.trim();
    if (!h) return toast.error("Please enter a certificate hash");
    setLoading(true);
    setResult(null);
    try {
      const { data } = await verifyByHash(h);
      setResult(data);
    } catch (err) {
      toast.error(err.response?.data?.error || "Verification failed");
    } finally {
      setLoading(false);
    }
  };

  const tabStyle = (active) => ({
    flex: 1,
    padding: "10px",
    background: active ? "var(--surface2)" : "transparent",
    border: "none",
    color: active ? "var(--accent)" : "var(--text2)",
    fontFamily: "var(--font-display)",
    fontWeight: 600,
    fontSize: "0.875rem",
    cursor: "pointer",
    borderRadius: "6px",
    transition: "all var(--transition)",
  });

  return (
    <div style={{ maxWidth: "760px", margin: "0 auto", padding: "3rem 2rem" }}>
      <div className="animate-fade">
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "0.5rem" }}>
          <Search size={24} color="var(--accent)" />
          <h1 style={{ fontSize: "1.8rem", fontWeight: 800 }}>Verify Certificate</h1>
        </div>
        <p style={{ color: "var(--text2)", marginBottom: "2.5rem" }}>
          Upload a certificate file or paste its hash to check authenticity on the blockchain.
        </p>
      </div>

      {/* Mode Toggle */}
      <div className="animate-fade" style={{
        display: "flex",
        gap: "4px",
        padding: "4px",
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "10px",
        marginBottom: "2rem",
        animationDelay: "0.05s",
      }}>
        <button style={tabStyle(mode === "file")} onClick={() => { setMode("file"); setResult(null); }}>
          📄 Upload File
        </button>
        <button style={tabStyle(mode === "hash")} onClick={() => { setMode("hash"); setResult(null); }}>
          <Hash size={14} style={{ display: "inline", marginRight: "4px" }} />
          Paste Hash
        </button>
      </div>

      {/* File Mode */}
      {mode === "file" && (
        <div className="animate-fade" style={{ display: "grid", gap: "1.5rem" }}>
          <FileDropzone
            onFile={setFile}
            file={file}
            label="Drop the certificate you want to verify"
          />
          <button
            onClick={verifyFile}
            disabled={loading || !file}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              padding: "14px",
              background: loading || !file ? "var(--surface2)" : "var(--accent)",
              color: loading || !file ? "var(--text2)" : "var(--bg)",
              border: "none",
              borderRadius: "var(--radius)",
              fontWeight: 700,
              fontSize: "1rem",
              fontFamily: "var(--font-display)",
              cursor: loading || !file ? "not-allowed" : "pointer",
              transition: "all var(--transition)",
            }}
          >
            {loading ? <><Loader size={18} className="animate-spin" /> Verifying...</> : <><Search size={18} /> Verify Certificate</>}
          </button>
        </div>
      )}

      {/* Hash Mode */}
      {mode === "hash" && (
        <div className="animate-fade" style={{ display: "grid", gap: "1.5rem" }}>
          <div>
            <label style={{ display: "block", marginBottom: "6px", color: "var(--text2)", fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 600 }}>
              Certificate Hash (0x...)
            </label>
            <textarea
              value={hashInput}
              onChange={(e) => setHashInput(e.target.value)}
              placeholder="0xa1b2c3d4e5f6..."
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
                transition: "border-color var(--transition)",
              }}
              onFocus={(e) => e.target.style.borderColor = "var(--accent)"}
              onBlur={(e) => e.target.style.borderColor = "var(--border)"}
            />
          </div>
          <button
            onClick={() => verifyHash()}
            disabled={loading || !hashInput.trim()}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              padding: "14px",
              background: loading || !hashInput.trim() ? "var(--surface2)" : "var(--accent)",
              color: loading || !hashInput.trim() ? "var(--text2)" : "var(--bg)",
              border: "none",
              borderRadius: "var(--radius)",
              fontWeight: 700,
              fontSize: "1rem",
              fontFamily: "var(--font-display)",
              cursor: loading || !hashInput.trim() ? "not-allowed" : "pointer",
              transition: "all var(--transition)",
            }}
          >
            {loading ? <><Loader size={18} className="animate-spin" /> Verifying...</> : <><Search size={18} /> Verify by Hash</>}
          </button>
        </div>
      )}

      {/* Result */}
      {result && (
        <div style={{ marginTop: "2rem" }}>
          <CertificateCard result={result} />
        </div>
      )}
    </div>
  );
}
