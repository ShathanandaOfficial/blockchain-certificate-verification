# 🔗 CertChain — Blockchain Certificate Verification System

A full-stack DApp (Decentralized Application) to issue and verify academic certificates on the Ethereum blockchain.

---

## 📁 Project Structure

```
blockchain-cert/
├── blockchain/          ← Smart contracts (Solidity + Hardhat)
│   ├── contracts/
│   │   └── CertificateRegistry.sol
│   ├── scripts/
│   │   └── deploy.js
│   ├── hardhat.config.js
│   ├── package.json
│   └── .env.example
│
├── backend/             ← Node.js + Express API
│   ├── routes/
│   │   └── certificates.js
│   ├── utils/
│   │   ├── blockchain.js
│   │   ├── contractABI.js
│   │   └── hash.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
└── frontend/            ← React (Vite + custom CSS)
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── FileDropzone.jsx
    │   │   └── CertificateCard.jsx
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── IssuePage.jsx
    │   │   ├── VerifyPage.jsx
    │   │   └── AdminPage.jsx
    │   ├── utils/
    │   │   └── api.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── vite.config.js
    └── package.json
```

---

## 🖥️ Software You Need to Install

### 1. Node.js (v18 or higher)
- **Download:** https://nodejs.org
- Verify: `node -v` and `npm -v`

### 2. MetaMask Browser Extension
- **Download:** https://metamask.io
- Install on Chrome or Firefox
- Create a new wallet and **save your Secret Recovery Phrase safely**

### 3. Git (optional but recommended)
- **Download:** https://git-scm.com

---

## 🔑 How to Get All Required Keys/Credentials

### A) Alchemy RPC URL (Free)
> This lets your app talk to the Ethereum blockchain

1. Go to https://alchemy.com → Sign up for free
2. Click **"Create App"**
3. Choose: Chain = **Ethereum**, Network = **Sepolia**
4. Click your app → **"API Key"** → Copy the HTTPS URL
5. It looks like: `https://eth-sepolia.g.alchemy.com/v2/abc123xyz`

### B) MetaMask Private Key
> This signs your blockchain transactions

1. Open MetaMask extension
2. Click the 3-dot menu → **"Account Details"**
3. Click **"Export Private Key"** → Enter your password
4. Copy the key (starts with long hex string, no 0x)
5. ⚠️ NEVER share this with anyone. NEVER push it to GitHub.

### C) Get Sepolia Test ETH (Free fake ETH for testing)
> You need test ETH to pay gas fees on the testnet

1. Go to https://sepoliafaucet.com
2. Connect your MetaMask wallet (copy your wallet address from MetaMask)
3. Request test ETH → It arrives in ~1 minute
4. You can also try: https://faucet.quicknode.com/ethereum/sepolia

### D) Etherscan API Key (Optional — for contract verification)
1. Go to https://etherscan.io → Register free account
2. Go to your profile → **"API Keys"** → Create new key
3. Copy the key

---

## ⚙️ Setup Instructions (Step by Step)

### STEP 1 — Setup Blockchain (Smart Contract)

```bash
cd blockchain-cert/blockchain
npm install
```

Create your `.env` file:
```bash
cp .env.example .env
```

Edit `.env` and fill in:
```
SEPOLIA_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR_KEY
PRIVATE_KEY=your_metamask_private_key
ETHERSCAN_API_KEY=your_etherscan_key   (optional)
```

Compile the contract:
```bash
npm run compile
```

### STEP 2 — Deploy the Contract

**Option A: Local testing (no real network)**
```bash
# Terminal 1 — Start local blockchain
npx hardhat node

# Terminal 2 — Deploy to local
npm run deploy:local
```

**Option B: Sepolia testnet (recommended for demo)**
```bash
npm run deploy:sepolia
```

After deploy you'll see:
```
✅ CertificateRegistry deployed to: 0xAbCd...1234
CONTRACT_ADDRESS=0xAbCd...1234
```

Copy that address — you need it for the backend!

---

### STEP 3 — Setup Backend

```bash
cd ../backend
npm install
```

Create `.env`:
```bash
cp .env.example .env
```

Edit `.env`:
```
PORT=5000
RPC_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR_KEY
PRIVATE_KEY=your_metamask_private_key
CONTRACT_ADDRESS=0xAbCd...1234   ← Paste from Step 2
FRONTEND_URL=http://localhost:5173
```

Start backend:
```bash
npm run dev
```

You should see:
```
🚀 Server running at http://localhost:5000
📋 Contract: 0xAbCd...1234
```

---

### STEP 4 — Setup Frontend

```bash
cd ../frontend
npm install
npm run dev
```

Open browser: **http://localhost:5173**

---

## 🧪 Testing the System

1. Go to **Issue** page
2. Upload any PDF/image
3. Fill in: Student Name, ID, Course, Institution
4. Click **Issue Certificate**
5. Wait ~15–30 seconds (blockchain confirmation)
6. Copy the **Certificate Hash** or **QR Code**

7. Go to **Verify** page
8. Upload the same file → Should say ✅ VALID
9. Upload a different file → Should say ❌ INVALID

---

## 💡 For Local Development (Faster Testing)

Use Hardhat's local blockchain — no real network, instant transactions:

```bash
# Terminal 1
cd blockchain
npx hardhat node

# Terminal 2
cd blockchain
npm run deploy:local
# Copy the contract address printed

# Update backend/.env:
RPC_URL=http://127.0.0.1:8545
CONTRACT_ADDRESS=<local address>
PRIVATE_KEY=<use one of the 20 test accounts printed by hardhat node>

# Terminal 3
cd backend && npm run dev

# Terminal 4
cd frontend && npm run dev
```

---

## 🗣️ Viva Preparation

| Question | Answer |
|---|---|
| Why blockchain? | Immutability + trustless verification — no central authority needed |
| Why hash not file? | Efficient, secure, cost-effective — hash changes if file changes |
| Why Ethereum? | Solidity support, established testnet, wide tooling |
| What is SHA-256? | One-way cryptographic function — same file always gives same hash |
| What if file is modified? | Even 1 byte change produces completely different hash → detected |
| Why not a database? | Database can be altered by admin; blockchain is immutable |
| What is a smart contract? | Self-executing code stored on blockchain — no middleman |
| What is gas? | Fee paid to Ethereum network for executing transactions |

---

## 🔐 Security Notes

- Never commit `.env` files to GitHub
- Add `.env` to `.gitignore`
- The private key controls your wallet — keep it safe
- This project uses testnet only — no real money involved

---

*Built with Solidity, Hardhat, Node.js, Express, React, Vite, and ethers.js*
