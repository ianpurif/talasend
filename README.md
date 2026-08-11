# Tala Send

Tala Send is a focused interface for sending XLM on Stellar with Freighter. It
keeps wallet connection, validation, signing, submission, and
on-chain verification clear at every step.

Tala Send does not custody funds or request a wallet secret key.

## Product surfaces

- `/` — public product landing page
- `/send` — wallet connection, balance, Friendbot funding, and XLM transfer flow
- `/guide` — Freighter and Stellar setup guidance

## Local setup

Requirements: Node.js 18 or newer and the Freighter browser extension.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Unlock Freighter before
connecting.

## Production build

```bash
npm run build
npm run start
```
