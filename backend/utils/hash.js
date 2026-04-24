const crypto = require("crypto");
const { ethers } = require("ethers");

/**
 * Generate SHA-256 hash from file buffer
 * Returns the hash as a bytes32 hex string for Solidity
 */
function hashFile(buffer) {
  const rawHash = crypto.createHash("sha256").update(buffer).digest("hex");
  return "0x" + rawHash; // bytes32 format for Solidity
}

/**
 * Hash a string (for quick lookup)
 */
function hashString(str) {
  return "0x" + crypto.createHash("sha256").update(str).digest("hex");
}

module.exports = { hashFile, hashString };
