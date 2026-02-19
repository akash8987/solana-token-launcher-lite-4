import { 
    Connection, 
    Keypair, 
    LAMPORTS_PER_SOL, 
    clusterApiUrl 
} from '@solana/web3.js';
import { 
    createMint, 
    getOrCreateAssociatedTokenAccount, 
    mintTo 
} from '@solana/spl-token';

async function launchToken() {
    // 1. Setup Connection and Signer
    const connection = new Connection(clusterApiUrl('devnet'), 'confirmed');
    const payer = Keypair.generate();

    console.log("Generating new payer address:", payer.publicKey.toBase58());

    // 2. Airdrop SOL for transaction fees (Devnet only)
    const airdropSignature = await connection.requestAirdrop(
        payer.publicKey,
        2 * LAMPORTS_PER_SOL
    );
    await connection.confirmTransaction(airdropSignature);

    // 3. Create New Token Mint
    const mint = await createMint(
        connection,
        payer,            // Payer
        payer.publicKey,  // Mint Authority
        payer.publicKey,  // Freeze Authority
        9                 // Decimals
    );

    console.log("Token Mint Created:", mint.toBase58());

    // 4. Create Token Account for Payer
    const tokenAccount = await getOrCreateAssociatedTokenAccount(
        connection,
        payer,
        mint,
        payer.publicKey
    );

    console.log("Token Account Created:", tokenAccount.address.toBase58());

    // 5. Mint Tokens to the Account
    await mintTo(
        connection,
        payer,
        mint,
        tokenAccount.address,
        payer.publicKey,
        1000000000000 // Minting 1000 tokens (9 decimals)
    );

    console.log("Successfully minted 1000 tokens to:", tokenAccount.address.toBase58());
}

launchToken().catch(console.error);
