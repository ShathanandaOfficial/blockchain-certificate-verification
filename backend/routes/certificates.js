const express = require("express");
const router = express.Router();
const multer = require("multer");
const QRCode = require("qrcode");
const { hashFile } = require("../utils/hash");
const {
  issueCertificateOnChain,
  verifyCertificateOnChain,
  getCertificateDetailsOnChain,
  revokeCertificateOnChain,
  getTotalCertificates,
} = require("../utils/blockchain");

// Multer: store files in memory (no disk write needed)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    const allowed = ["application/pdf", "image/jpeg", "image/png", "image/jpg"];
    if (allowed.includes(file.mimetype)) cb(null, true);
    else cb(new Error("Only PDF and image files are allowed"), false);
  },
});

// ─────────────────────────────────────────────
// POST /api/certificates/issue
// Issue a new certificate (Admin)
// ─────────────────────────────────────────────
router.post("/issue", upload.single("certificate"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, error: "No file uploaded" });
    }

    const { studentName, studentId, courseName, issuedBy } = req.body;

    if (!studentName || !studentId || !courseName || !issuedBy) {
      return res.status(400).json({ success: false, error: "All fields are required" });
    }

    // Generate hash from file
    const certHash = hashFile(req.file.buffer);

    // Check if already exists
    const alreadyExists = await verifyCertificateOnChain(certHash);
    if (alreadyExists) {
      return res.status(409).json({ success: false, error: "Certificate already exists on blockchain" });
    }

    // Store on blockchain
    const { txHash, blockNumber } = await issueCertificateOnChain({
      certHash,
      studentName,
      studentId,
      courseName,
      issuedBy,
    });

    // Generate QR code for verification URL
    const verifyUrl = `${process.env.FRONTEND_URL || "http://localhost:5173"}/verify?hash=${certHash}`;
    const qrDataUrl = await QRCode.toDataURL(verifyUrl);

    res.json({
      success: true,
      message: "Certificate issued on blockchain!",
      data: {
        certHash,
        txHash,
        blockNumber,
        studentName,
        studentId,
        courseName,
        issuedBy,
        qrCode: qrDataUrl,
        verifyUrl,
      },
    });
  } catch (error) {
    console.error("Issue error:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// ─────────────────────────────────────────────
// POST /api/certificates/verify
// Verify a certificate by uploading file
// ─────────────────────────────────────────────
router.post("/verify", upload.single("certificate"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, error: "No file uploaded" });
    }

    const certHash = hashFile(req.file.buffer);
    const isValid = await verifyCertificateOnChain(certHash);

    let details = null;
    if (isValid) {
      details = await getCertificateDetailsOnChain(certHash);
    }

    res.json({
      success: true,
      certHash,
      isValid,
      details,
      message: isValid ? "✅ Certificate is VALID" : "❌ Certificate is INVALID or TAMPERED",
    });
  } catch (error) {
    console.error("Verify error:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// ─────────────────────────────────────────────
// GET /api/certificates/verify/:hash
// Verify by hash (used from QR code scan)
// ─────────────────────────────────────────────
router.get("/verify/:hash", async (req, res) => {
  try {
    const { hash } = req.params;
    const isValid = await verifyCertificateOnChain(hash);

    let details = null;
    if (isValid) {
      details = await getCertificateDetailsOnChain(hash);
    }

    res.json({
      success: true,
      certHash: hash,
      isValid,
      details,
      message: isValid ? "✅ Certificate is VALID" : "❌ Certificate is INVALID or TAMPERED",
    });
  } catch (error) {
    console.error("Verify by hash error:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// ─────────────────────────────────────────────
// DELETE /api/certificates/revoke/:hash
// Revoke a certificate (Admin)
// ─────────────────────────────────────────────
router.delete("/revoke/:hash", async (req, res) => {
  try {
    const { hash } = req.params;
    const { txHash } = await revokeCertificateOnChain(hash);
    res.json({ success: true, message: "Certificate revoked", txHash });
  } catch (error) {
    console.error("Revoke error:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// ─────────────────────────────────────────────
// GET /api/certificates/stats
// Get total certificate count
// ─────────────────────────────────────────────
router.get("/stats", async (req, res) => {
  try {
    const total = await getTotalCertificates();
    res.json({ success: true, total });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
