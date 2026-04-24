import React, { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, FileText, X } from "lucide-react";

export default function FileDropzone({ onFile, file, accept = ".pdf,.png,.jpg,.jpeg", label = "Drop your certificate here" }) {
  const onDrop = useCallback((accepted) => {
    if (accepted[0]) onFile(accepted[0]);
  }, [onFile]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
      "image/*": [".png", ".jpg", ".jpeg"],
    },
    maxFiles: 1,
  });

  return (
    <div>
      {!file ? (
        <div
          {...getRootProps()}
          style={{
            border: `2px dashed ${isDragActive ? "var(--accent)" : "var(--border)"}`,
            borderRadius: "12px",
            padding: "3rem 2rem",
            textAlign: "center",
            cursor: "pointer",
            background: isDragActive ? "rgba(0,255,136,0.04)" : "var(--surface)",
            transition: "all 0.2s ease",
          }}
        >
          <input {...getInputProps()} />
          <Upload
            size={40}
            style={{ color: isDragActive ? "var(--accent)" : "var(--text2)", margin: "0 auto 1rem" }}
          />
          <p style={{ color: isDragActive ? "var(--accent)" : "var(--text2)", marginBottom: "0.5rem" }}>
            {isDragActive ? "Drop it!" : label}
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.8rem", fontFamily: "var(--font-mono)" }}>
            PDF, PNG, JPG — max 10MB
          </p>
        </div>
      ) : (
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "1rem",
          padding: "1rem 1.25rem",
          background: "rgba(0,255,136,0.06)",
          border: "1px solid rgba(0,255,136,0.3)",
          borderRadius: "10px",
        }}>
          <FileText size={24} style={{ color: "var(--accent)", flexShrink: 0 }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontWeight: 600, marginBottom: "2px" }} className="truncate">{file.name}</p>
            <p style={{ color: "var(--text2)", fontSize: "0.8rem", fontFamily: "var(--font-mono)" }}>
              {(file.size / 1024).toFixed(1)} KB
            </p>
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); onFile(null); }}
            style={{ background: "none", border: "none", color: "var(--text2)", cursor: "pointer" }}
          >
            <X size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
