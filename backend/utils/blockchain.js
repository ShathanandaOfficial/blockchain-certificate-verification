const { ethers } = require("ethers");
const CONTRACT_ABI = require("./contractABI");
require("dotenv").config();

let provider, signer, contract;

function getContract() {
  if (!contract) {
    provider = new ethers.JsonRpcProvider(process.env.RPC_URL);
    signer = new ethers.Wallet(process.env.PRIVATE_KEY, provider);
    contract = new ethers.Contract(
      process.env.CONTRACT_ADDRESS,
      CONTRACT_ABI,
      signer
    );
  }
  return contract;
}

/**
 * Issue certificate on blockchain
 */
async function issueCertificateOnChain({ certHash, studentName, studentId, courseName, issuedBy }) {
  const c = getContract();
  const tx = await c.issueCertificate(certHash, studentName, studentId, courseName, issuedBy);
  const receipt = await tx.wait();
  return {
    txHash: receipt.hash,
    blockNumber: receipt.blockNumber,
  };
}

/**
 * Verify certificate hash on blockchain
 */
async function verifyCertificateOnChain(certHash) {
  const c = getContract();
  const isValid = await c.verifyCertificate(certHash);
  return isValid;
}

/**
 * Get full certificate details from blockchain
 */
async function getCertificateDetailsOnChain(certHash) {
  const c = getContract();
  const [studentName, studentId, courseName, issuedBy, issuedAt, exists] =
    await c.getCertificateDetails(certHash);

  if (!exists) return null;

  return {
    studentName,
    studentId,
    courseName,
    issuedBy,
    issuedAt: new Date(Number(issuedAt) * 1000).toISOString(),
    exists,
  };
}

/**
 * Revoke a certificate on blockchain
 */
async function revokeCertificateOnChain(certHash) {
  const c = getContract();
  const tx = await c.revokeCertificate(certHash);
  const receipt = await tx.wait();
  return { txHash: receipt.hash };
}

/**
 * Get total certificates count
 */
async function getTotalCertificates() {
  const c = getContract();
  const total = await c.getTotalCertificates();
  return Number(total);
}

module.exports = {
  issueCertificateOnChain,
  verifyCertificateOnChain,
  getCertificateDetailsOnChain,
  revokeCertificateOnChain,
  getTotalCertificates,
};
