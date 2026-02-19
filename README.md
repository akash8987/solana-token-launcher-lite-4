# Solana Token Launcher Lite

An expert-grade, beginner-friendly tool to interact with the Solana blockchain. This repository provides a streamlined approach to creating SPL tokens, minting supply, and managing token accounts.

## Features
* **Token Creation:** Initialize new SPL tokens on Devnet or Mainnet.
* **Minting:** Easily mint initial supply to a specified wallet.
* **Metadata Ready:** Prepared for integration with Metaplex standards.
* **Flat Structure:** All logic contained in a single, readable script for easy deployment.

## Prerequisites
* Node.js installed.
* A Solana wallet filesystem keypair.
* Connection to a Solana RPC (Devnet by default).

## Quick Start
1. Install dependencies: `npm install`
2. Configure your secret key in `index.ts`.
3. Run the launcher: `node index.ts`

## Security
Always keep your private keys secure. Never commit your `.env` or secret key files to version control.
