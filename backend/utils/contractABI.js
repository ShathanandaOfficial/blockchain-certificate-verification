// ABI for CertificateRegistry.sol
// This is auto-generated — update if you recompile the contract
const CONTRACT_ABI = [
  {
    "inputs": [],
    "stateMutability": "nonpayable",
    "type": "constructor"
  },
  {
    "anonymous": false,
    "inputs": [
      { "indexed": true, "internalType": "bytes32", "name": "certHash", "type": "bytes32" },
      { "indexed": false, "internalType": "string", "name": "studentName", "type": "string" },
      { "indexed": false, "internalType": "string", "name": "studentId", "type": "string" },
      { "indexed": false, "internalType": "string", "name": "courseName", "type": "string" },
      { "indexed": false, "internalType": "uint256", "name": "issuedAt", "type": "uint256" }
    ],
    "name": "CertificateIssued",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      { "indexed": true, "internalType": "bytes32", "name": "certHash", "type": "bytes32" }
    ],
    "name": "CertificateRevoked",
    "type": "event"
  },
  {
    "inputs": [
      { "internalType": "bytes32", "name": "certHash", "type": "bytes32" },
      { "internalType": "string", "name": "studentName", "type": "string" },
      { "internalType": "string", "name": "studentId", "type": "string" },
      { "internalType": "string", "name": "courseName", "type": "string" },
      { "internalType": "string", "name": "issuedBy", "type": "string" }
    ],
    "name": "issueCertificate",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      { "internalType": "bytes32", "name": "certHash", "type": "bytes32" }
    ],
    "name": "verifyCertificate",
    "outputs": [{ "internalType": "bool", "name": "", "type": "bool" }],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      { "internalType": "bytes32", "name": "certHash", "type": "bytes32" }
    ],
    "name": "getCertificateDetails",
    "outputs": [
      { "internalType": "string", "name": "studentName", "type": "string" },
      { "internalType": "string", "name": "studentId", "type": "string" },
      { "internalType": "string", "name": "courseName", "type": "string" },
      { "internalType": "string", "name": "issuedBy", "type": "string" },
      { "internalType": "uint256", "name": "issuedAt", "type": "uint256" },
      { "internalType": "bool", "name": "exists", "type": "bool" }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      { "internalType": "bytes32", "name": "certHash", "type": "bytes32" }
    ],
    "name": "revokeCertificate",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "getTotalCertificates",
    "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "owner",
    "outputs": [{ "internalType": "address", "name": "", "type": "address" }],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [{ "internalType": "address", "name": "newOwner", "type": "address" }],
    "name": "transferOwnership",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  }
];

module.exports = CONTRACT_ABI;
