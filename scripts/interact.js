const hre = require("hardhat");
const { ethers } = require("hardhat");
const fs = require("fs");

/**
 * Interactive script to interact with deployed BachKhoaCoin contract
 * Usage: npx hardhat run scripts/interact.js --network sepolia
 */
async function main() {
  console.log("====================================");
  console.log("🔄 BachKhoaCoin Interaction Script");
  console.log("====================================\n");

  const network = hre.network.name;
  console.log("📡 Network:", network, "\n");

  // Load deployment info
  const deploymentPath = `./deployments/${network}.json`;
  
  if (!fs.existsSync(deploymentPath)) {
    console.log("❌ Deployment file not found:", deploymentPath);
    console.log("Please deploy the contract first");
    return;
  }

  const deploymentInfo = JSON.parse(fs.readFileSync(deploymentPath, "utf8"));
  const contractAddress = deploymentInfo.contractAddress;
  
  console.log("📍 Contract Address:", contractAddress);

  // Get signer
  const [signer] = await ethers.getSigners();
  console.log("👤 Your Address:", signer.address);
  
  const balance = await ethers.provider.getBalance(signer.address);
  console.log("💰 Your ETH Balance:", ethers.formatEther(balance), "ETH\n");

  // Get contract instance
  const BachKhoaCoin = await ethers.getContractFactory("BachKhoaCoin");
  const bkc = BachKhoaCoin.attach(contractAddress);

  console.log("====================================");
  console.log("📊 Token Information");
  console.log("====================================");

  // Get token info
  const info = await bkc.getTokenInfo();
  console.log("Name:", info.tokenName);
  console.log("Symbol:", info.tokenSymbol);
  console.log("Decimals:", info.tokenDecimals.toString());
  console.log("Total Supply:", ethers.formatUnits(info.totalTokenSupply, 18), "BKC");
  console.log("Max Supply:", ethers.formatUnits(info.maxTokenSupply, 18), "BKC");
  console.log("Paused:", info.isPaused);

  // Get owner
  const owner = await bkc.owner();
  console.log("Owner:", owner);
  console.log("You are owner:", owner.toLowerCase() === signer.address.toLowerCase(), "\n");

  console.log("====================================");
  console.log("💼 Your Token Balance");
  console.log("====================================");

  // Get your balance
  const yourBalance = await bkc.balanceOf(signer.address);
  console.log("Balance:", ethers.formatUnits(yourBalance, 18), "BKC\n");

  // Example operations (commented out - uncomment to use)
  
  console.log("====================================");
  console.log("📝 Example Operations");
  console.log("====================================");
  console.log("Uncomment the code in scripts/interact.js to perform operations:\n");
  
  console.log("// Transfer tokens");
  console.log('// const tx1 = await bkc.transfer("RECIPIENT_ADDRESS", ethers.parseUnits("100", 18));');
  console.log('// await tx1.wait();');
  console.log('// console.log("✅ Transfer completed");\n');

  console.log("// Approve tokens");
  console.log('// const tx2 = await bkc.approve("SPENDER_ADDRESS", ethers.parseUnits("50", 18));');
  console.log('// await tx2.wait();');
  console.log('// console.log("✅ Approval completed");\n');

  console.log("// Burn tokens");
  console.log('// const tx3 = await bkc.burn(ethers.parseUnits("10", 18));');
  console.log('// await tx3.wait();');
  console.log('// console.log("✅ Burn completed");\n');

  console.log("// Pause contract (owner only)");
  console.log('// const tx4 = await bkc.pause();');
  console.log('// await tx4.wait();');
  console.log('// console.log("✅ Contract paused");\n');

  console.log("// Unpause contract (owner only)");
  console.log('// const tx5 = await bkc.unpause();');
  console.log('// await tx5.wait();');
  console.log('// console.log("✅ Contract unpaused");\n');

  /*
  // Example: Transfer tokens
  console.log("====================================");
  console.log("💸 Transferring Tokens");
  console.log("====================================");
  
  const recipientAddress = "0x..."; // Replace with actual address
  const transferAmount = ethers.parseUnits("100", 18);
  
  console.log("Transferring", ethers.formatUnits(transferAmount, 18), "BKC to", recipientAddress);
  
  const tx = await bkc.transfer(recipientAddress, transferAmount);
  console.log("Transaction hash:", tx.hash);
  console.log("Waiting for confirmation...");
  
  await tx.wait();
  console.log("✅ Transfer completed!\n");
  
  // Check new balance
  const newBalance = await bkc.balanceOf(signer.address);
  console.log("Your new balance:", ethers.formatUnits(newBalance, 18), "BKC");
  */

  console.log("====================================");
  console.log("✅ Script completed");
  console.log("====================================\n");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Error:", error);
    process.exit(1);
  });

