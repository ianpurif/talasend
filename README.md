# TalaSend — Stellar Testnet Payment dApp

![TalaSend Banner](./public/icon.png)

🌐 **Live Demo**: [https://talasend.vercel.app/](https://talasend.vercel.app/)

**TalaSend** is a decentralized application (dApp) built to enable instant, secure XLM payments on the **Stellar Testnet** using the **Freighter Wallet**.

TalaSend features a clean glassmorphism surface, real-time balance tracking, built-in validation, and direct Stellar Friendbot funding.

---

## 🚀 Features

- 📱 **Aesthetic**: Glassmorphism surfaces, SF system typography, spring tap interactions.
- 🔒 **Freighter Wallet Integration**: One-tap wallet connection, address display, and disconnect workflow.
- ⚡ **Stellar Testnet Verification**: Automatic network check ensuring active connection to Testnet.
- 💰 **Live XLM Balance**: Real-time account balance tracking from Horizon Testnet.
- 💸 **Payment Form with Validation**: Instant address validation, amount precision checks, and a Send Max shortcut.
- 🚰 **One-Click Friendbot Funding**: Instantly request 10,000 test XLM directly within the dApp.
- 🔗 **Stellar Expert Explorer Links**: Clickable transaction hashes linking directly to Stellar Expert Explorer.

---

## 🛠️ Setup Instructions (Run Locally)

### Prerequisites

- **Node.js**: Version 18+ (Node.js 22 recommended)
- **Freighter Wallet**: Extension installed in your browser ([Chrome](https://chrome.google.com/webstore/detail/freighter/bcacfldlkkdogcmkkibnjlakofdplcbk) | [Firefox](https://addons.mozilla.org/en-US/firefox/addon/freighter/))

### 1. Clone the Repository

Since TalaSend is inside the `Payment_dApp` folder of the repository, use Git sparse checkout:

```bash
git clone --filter=blob:none --no-checkout https://github.com/ianpurif/stellar.git
cd stellar
git sparse-checkout init --cone
git sparse-checkout set Payment_dApp
git checkout main
cd Payment_dApp
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start Local Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to test TalaSend locally.

### 4. Production Build

To verify the production build:

```bash
npm run build
npm run start
```

---

## 🖼️ Application Screenshots

### 1. Wallet Connected State

_Shows the connected Freighter account status with network badge and quick action options._

![Wallet Connected State](./public/connected_state.png)

---

### 2. Balance Displayed

_Displays the connected wallet's live XLM balance fetched directly from Horizon Testnet._

![Balance Displayed](./public/balance_display.png)

---

### 3. Successful Testnet Transaction

_Demonstrates a signed XLM payment transaction created and submitted through Freighter to Stellar Testnet._

![Successful Testnet Transaction](./public/testnet_transaction.png)

---

### 4. Transaction Result Shown to the User

_Displays the final transaction success alert containing the clickable transaction hash link to Stellar Expert Explorer._

![Transaction Result Shown to User](./public/transaction_result_to_the_user.png)

---

## ⚙️ Freighter & Network Setup

1. Open your **Freighter** extension.
2. Click the network dropdown at the top and select **"Test Net"**.
3. Connect your wallet in TalaSend and tap **"Get 10,000 Test XLM"** to fund your account via Stellar Friendbot.

---

## 📄 License

© 2026 TalaSend. All rights reserved. Built for Stellar Testnet.
