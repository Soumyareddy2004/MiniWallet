import Web3 from "web3";
import dotenv from "dotenv";

dotenv.config();

const web3 = new Web3(`https://sepolia.infura.io/v3/${process.env.INFURA_API_KEY}`);

const pk = process.env.PRIVATE_KEY;

// Create account from private key
const account = web3.eth.accounts.privateKeyToAccount(pk);
web3.eth.accounts.wallet.add(account);

async function sendTx() {
  try {
    // Print sender address & balance before sending
    const balanceBefore = await web3.eth.getBalance(account.address);
    console.log(`💰 Balance before: ${web3.utils.fromWei(balanceBefore, "ether")} ETH`);

    const tx = {
      from: account.address,
      to: "0x4EEDeC411bc12dBfA869CF9592a8dc7E505dFafa", // recipient
      value: web3.utils.toWei("0.001", "ether"), // amount
      gas: 21000,
    };

    // Send transaction
    const receipt = await web3.eth.sendTransaction(tx);
    console.log("✅ Transaction successful:", receipt.transactionHash);

    // Print balance after sending
    const balanceAfter = await web3.eth.getBalance(account.address);
    console.log(`💰 Balance after: ${web3.utils.fromWei(balanceAfter, "ether")} ETH`);
  } catch (error) {
    console.error("❌ Transaction failed:", error);
  }
}

sendTx();
