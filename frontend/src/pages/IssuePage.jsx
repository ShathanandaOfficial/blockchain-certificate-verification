import React, { useState } from "react";
import { Shield, Loader, Check, Copy, Download } from "lucide-react";
import toast from "react-hot-toast";
import FileDropzone from "../components/FileDropzone";
import { issueCertificate } from "../utils/api";

export default function IssuePage() {
  const [file, setFile] = useState(null);
  const [form, setForm] = useState({
    studentName: "",
    studentId: "",
    courseName: "",
    issuedBy: "",
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return toast.error("Please upload a certificate file");
    if (!form.studentName || !form.studentId || !form.courseName || !form.issuedBy)
      return toast.error("All fields are required");

    setLoading(true);
    setResult(null);

    try {
      const fd = new FormData();
      fd.append("certificate", file);
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));

      const { data } = await issueCertificate(fd);
      setResult(data.data);
      toast.success("Certificate issued on blockchain!");
    } catch (err) {
      toast.error(err.response?.data?.error || "Failed to issue certificate");
    } finally {
      setLoading(false);
    }
  };

  const copyHash = () => {
    navigator.clipboard.writeText(result.certHash);
    toast.success("Hash copied!");
  };

  const inputStyle = {
    width: "100%",
    padding: "12px 16px",
    background: "var(--surface2)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius)",
    color: "var(--text)",
    fontFamily: "var(--font-display)",
    fontSize: "0.95rem",
    outline: "none",
    transition: "border-color var(--transition)",
  };

  const labelStyle = {
    display: "block",
    marginBottom: "6px",
    color: "var(--text2)",
    fontSize: "0.8rem",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    fontWeight: 600,
  };

  return (
    <div style={{ maxWidth: "760px", margin: "0 auto", padding: "3rem 2rem" }}>
      <div className="animate-fade">
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "0.5rem" }}>
          <Shield size={24} color="var(--accent)" />
          <h1 style={{ fontSize: "1.8rem", fontWeight: 800 }}>Issue Certificate</h1>
        </div>
        <p style={{ color: "var(--text2)", marginBottom: "2.5rem" }}>
          Upload a certificate and fill in the details to store it permanently on the blockchain.
        </p>
      </div>

      {!result ? (
        <form onSubmit={handleSubmit} style={{ display: "grid", gap: "1.5rem" }}>
          {/* File Upload */}
          <div className="animate-fade" style={{ animationDelay: "0.05s" }}>
            <label style={labelStyle}>Certificate File</label>
            <FileDropzone
              onFile={setFile}
              file={file}
              label="Drop certificate PDF or image here"
            />
          </div>

          {/* Form Fields */}
          {[
            { name: "studentName", label: "Student Name", placeholder: "John Doe" },
            { name: "studentId", label: "Student ID / Roll Number", placeholder: "CS21B001" },
            { name: "courseName", label: "Course / Degree", placeholder: "B.Tech Computer Science" },
            { name: "issuedBy", label: "Issued By (Institution)", placeholder: "VTU — Visvesvaraya Technological University" },
          ].map(({ name, label, placeholder }, i) => (
            <div key={name} className="animate-fade" style={{ animationDelay: `${0.1 + i * 0.05}s` }}>
              <label htmlFor={name} style={labelStyle}>{label}</label>
              <input
                id={name}
                name={name}
                value={form[name]}
                onChange={handleChange}
                placeholder={placeholder}
                style={inputStyle}
                onFocus={(e) => e.target.style.borderColor = "var(--accent)"}
                onBlur={(e) => e.target.style.borderColor = "var(--border)"}
              />
            </div>
          ))}

          <button
            type="submit"
            disabled={loading}
            className="animate-fade"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              padding: "14px",
              background: loading ? "var(--surface2)" : "var(--accent)",
              color: loading ? "var(--text2)" : "var(--bg)",
              border: "none",
              borderRadius: "var(--radius)",
              fontWeight: 700,
              fontSize: "1rem",
              fontFamily: "var(--font-display)",
              cursor: loading ? "not-allowed" : "pointer",
              transition: "all var(--transition)",
              animationDelay: "0.35s",
            }}
          >
            {loading ? (
              <>
                <Loader size={18} className="animate-spin" />
                Storing on Blockchain...
              </>
            ) : (
              <>
                <Shield size={18} />
                Issue Certificate
              </>
            )}
          </button>

          {loading && (
            <p style={{ textAlign: "center", color: "var(--text2)", fontSize: "0.85rem", fontFamily: "var(--font-mono)" }}>
              ⛓ Waiting for blockchain confirmation...
            </p>
          )}
        </form>
      ) : (
        /* Success Result */
        <div className="animate-fade" style={{ display: "grid", gap: "1.5rem" }}>
          <div style={{
            padding: "2rem",
            background: "rgba(0,255,136,0.05)",
            border: "1px solid rgba(0,255,136,0.3)",
            borderRadius: "16px",
            textAlign: "center",
          }}>
            <div style={{
              width: "64px", height: "64px",
              borderRadius: "50%",
              background: "rgba(0,255,136,0.15)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 1rem",
            }}>
              <Check size={30} color="var(--accent)" />
            </div>
            <h2 style={{ fontWeight: 800, marginBottom: "0.5rem", color: "var(--accent)" }}>
              Certificate Issued!
            </h2>
            <p style={{ color: "var(--text2)" }}>
              Successfully stored on the Ethereum blockchain.
            </p>
          </div>

          {/* Hash */}
          <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "12px", padding: "1.25rem" }}>
            <p style={{ ...labelStyle, marginBottom: "8px" }}>Certificate Hash</p>
            <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
              <code style={{
                flex: 1,
                fontFamily: "var(--font-mono)",
                fontSize: "0.75rem",
                color: "var(--accent)",
                wordBreak: "break-all",
                lineHeight: 1.6,
              }}>
                {result.certHash}
              </code>
              <button onClick={copyHash} style={{ background: "none", border: "none", color: "var(--text2)", cursor: "pointer", flexShrink: 0 }}>
                <Copy size={16} />
              </button>
            </div>
          </div>

          {/* Tx Hash */}
          <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "12px", padding: "1.25rem" }}>
            <p style={{ ...labelStyle, marginBottom: "8px" }}>Transaction Hash</p>
            <code style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--text2)", wordBreak: "break-all" }}>
              {result.txHash}
            </code>
          </div>

          {/* QR Code */}
          {result.qrCode && (
            <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "12px", padding: "1.5rem", textAlign: "center" }}>
              <p style={{ ...labelStyle, marginBottom: "1rem", textAlign: "left" }}>QR Code for Quick Verification</p>
              <img src={result.qrCode} alt="QR Code" style={{ width: "180px", height: "180px", borderRadius: "8px" }} />
              <p style={{ color: "var(--text2)", fontSize: "0.8rem", marginTop: "0.75rem" }}>
                Scan to verify this certificate instantly
              </p>
              <a
                href={result.qrCode}
                download="certificate-qr.png"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  marginTop: "0.75rem",
                  color: "var(--accent2)",
                  fontSize: "0.85rem",
                }}
              >
                <Download size={14} /> Download QR
              </a>
            </div>
          )}

          <button
            onClick={() => { setResult(null); setFile(null); setForm({ studentName: "", studentId: "", courseName: "", issuedBy: "" }); }}
            style={{
              padding: "12px",
              background: "var(--surface2)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius)",
              color: "var(--text)",
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              cursor: "pointer",
              transition: "all var(--transition)",
            }}
          >
            Issue Another Certificate
          </button>
        </div>
      )}
    </div>
  );
}
