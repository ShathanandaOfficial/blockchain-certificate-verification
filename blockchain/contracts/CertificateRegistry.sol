// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * @title CertificateRegistry
 * @dev Stores and verifies certificate hashes on-chain
 */
contract CertificateRegistry {

    address public owner;

    struct Certificate {
        string studentName;
        string studentId;
        string courseName;
        string issuedBy;
        uint256 issuedAt;
        bool exists;
    }

    // hash => Certificate
    mapping(bytes32 => Certificate) private certificates;

    // Keep track of all hashes for listing
    bytes32[] private allHashes;

    // Events
    event CertificateIssued(
        bytes32 indexed certHash,
        string studentName,
        string studentId,
        string courseName,
        uint256 issuedAt
    );

    event CertificateRevoked(bytes32 indexed certHash);

    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can call this");
        _;
    }

    constructor() {
        owner = msg.sender;
    }

    /**
     * @dev Issue a new certificate
     */
    function issueCertificate(
        bytes32 certHash,
        string memory studentName,
        string memory studentId,
        string memory courseName,
        string memory issuedBy
    ) public onlyOwner {
        require(!certificates[certHash].exists, "Certificate already exists");

        certificates[certHash] = Certificate({
            studentName: studentName,
            studentId: studentId,
            courseName: courseName,
            issuedBy: issuedBy,
            issuedAt: block.timestamp,
            exists: true
        });

        allHashes.push(certHash);

        emit CertificateIssued(certHash, studentName, studentId, courseName, block.timestamp);
    }

    /**
     * @dev Verify if a certificate hash is valid
     */
    function verifyCertificate(bytes32 certHash) public view returns (bool) {
        return certificates[certHash].exists;
    }

    /**
     * @dev Get certificate details by hash
     */
    function getCertificateDetails(bytes32 certHash)
        public
        view
        returns (
            string memory studentName,
            string memory studentId,
            string memory courseName,
            string memory issuedBy,
            uint256 issuedAt,
            bool exists
        )
    {
        Certificate memory cert = certificates[certHash];
        return (
            cert.studentName,
            cert.studentId,
            cert.courseName,
            cert.issuedBy,
            cert.issuedAt,
            cert.exists
        );
    }

    /**
     * @dev Revoke a certificate (admin only)
     */
    function revokeCertificate(bytes32 certHash) public onlyOwner {
        require(certificates[certHash].exists, "Certificate does not exist");
        delete certificates[certHash];
        emit CertificateRevoked(certHash);
    }

    /**
     * @dev Get total certificate count
     */
    function getTotalCertificates() public view returns (uint256) {
        return allHashes.length;
    }

    /**
     * @dev Transfer ownership
     */
    function transferOwnership(address newOwner) public onlyOwner {
        require(newOwner != address(0), "Invalid address");
        owner = newOwner;
    }
}
