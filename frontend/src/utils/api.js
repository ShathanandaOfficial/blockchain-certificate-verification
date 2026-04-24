import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  timeout: 60000, // 60s for blockchain tx
});

// ── Certificate APIs ──────────────────────────────────────

export const issueCertificate = (formData) =>
  api.post("/certificates/issue", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const verifyCertificate = (formData) =>
  api.post("/certificates/verify", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const verifyByHash = (hash) =>
  api.get(`/certificates/verify/${hash}`);

export const revokeCertificate = (hash) =>
  api.delete(`/certificates/revoke/${hash}`);

export const getStats = () =>
  api.get("/certificates/stats");

export const healthCheck = () =>
  api.get("/health");

export default api;
