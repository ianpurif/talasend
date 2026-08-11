# Tala Send

Tala Send is a web app for sending XLM through the Stellar network. It connects
to the Freighter wallet, displays the wallet balance, validates payment details,
and shows the transaction result after a transfer.

The app does not ask for or store the user's wallet secret key.

## GitHub repository

[https://github.com/ianpurif/talasend](https://github.com/ianpurif/talasend)

## Run locally

### Requirements

- Node.js 18 or newer
- npm
- [Freighter wallet](https://www.freighter.app/) browser extension

### Setup

1. Clone the repository.

   ```bash
   git clone https://github.com/ianpurif/talasend.git
   cd talasend
   ```

2. Install the packages.

   ```bash
   npm install
   ```

3. Open Freighter and select Stellar Testnet.

4. Start the development server.

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

6. Connect Freighter to Tala Send.

## Screenshots

### Wallet connected state and balance displayed

The connected wallet address and current XLM balance appear in the payment
workspace.

![Wallet connected state and balance displayed](./public/Wallet-connected-state.png)

### Successful Testnet transaction

The completed XLM payment is visible on Stellar Expert.

![Successful Testnet transaction](./public/Successful-testnet-transaction.png)

### Transaction result shown to the user

Tala Send confirms the transfer and adds it to the recent activity list.

![Transaction result shown to the user](./public/transaction-result-shown-to-user.png)
