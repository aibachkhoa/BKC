const hre = require("hardhat");
const { ethers } = require("hardhat");
const fs = require("fs");

/**
 * Quick info script to display deployed contract information
 * Usage: npx hardhat run scripts/info.js --network sepolia
 */
async function main() {
  const network = hre.network.name;

  console.log("\n╔════════════════════════════════════════════╗");
  console.log("║     BachKhoaCoin - Contract Info          ║");
  console.log("╚════════════════════════════════════════════╝\n");

  console.log("📡 Network:", network.toUpperCase());

  // Check if deployment file exists
  const deploymentPath = `./deployments/${network}.json`;
  
  if (!fs.existsSync(deploymentPath)) {
    console.log("\n❌ No deployment found for this network");
    console.log("💡 Deploy first using: npm run deploy:" + network);
    console.log("");
    return;
  }

  // Load deployment info
  const deploymentInfo = JSON.parse(fs.readFileSync(deploymentPath, "utf8"));
  const contractAddress = deploymentInfo.contractAddress;

  console.log("\n📋 Deployment Information");
  console.log("─────────────────────────────────────────────");
  console.log("Contract Address:", contractAddress);
  console.log("Deployer:", deploymentInfo.deployer);
  console.log("Deployment Time:", new Date(deploymentInfo.deploymentTime).toLocaleString());
  console.log("Block Number:", deploymentInfo.blockNumber);
  console.log("Initial Supply:", deploymentInfo.initialSupply, "BKC");

  // Get contract instance
  const BachKhoaCoin = await ethers.getContractFactory("BachKhoaCoin");
  const bkc = BachKhoaCoin.attach(contractAddress);

  // Get token info
  console.log("\n📊 Token Information");
  console.log("─────────────────────────────────────────────");
  
  try {
    const info = await bkc.getTokenInfo();
    console.log("Name:", info.tokenName);
    console.log("Symbol:", info.tokenSymbol);
    console.log("Decimals:", info.tokenDecimals.toString());
    console.log("Total Supply:", ethers.formatUnits(info.totalTokenSupply, 18), "BKC");
    console.log("Max Supply:", ethers.formatUnits(info.maxTokenSupply, 18), "BKC");
    console.log("Paused:", info.isPaused ? "⏸️  YES" : "▶️  NO");

    const owner = await bkc.owner();
    console.log("Owner:", owner);

    // Get deployer's current balance
    console.log("\n💼 Owner Balance");
    console.log("─────────────────────────────────────────────");
    const ownerBalance = await bkc.balanceOf(deploymentInfo.deployer);
    console.log("Balance:", ethers.formatUnits(ownerBalance, 18), "BKC");
    
    const percentage = (Number(ownerBalance) / Number(info.totalTokenSupply) * 100).toFixed(2);
    console.log("Percentage:", percentage + "%");

    // Network info
    console.log("\n🌐 Network Information");
    console.log("─────────────────────────────────────────────");
    const currentBlock = await ethers.provider.getBlockNumber();
    console.log("Current Block:", currentBlock);
    console.log("Blocks Since Deploy:", currentBlock - deploymentInfo.blockNumber);

    // Links
    console.log("\n🔗 Links");
    console.log("─────────────────────────────────────────────");
    
    let explorerUrl;
    if (network === "mainnet") {
      explorerUrl = "https://etherscan.io";
    } else if (network === "sepolia") {
      explorerUrl = "https://sepolia.etherscan.io";
    } else {
      explorerUrl = null;
    }

    if (explorerUrl) {
      console.log("Contract:", explorerUrl + "/address/" + contractAddress);
      console.log("Token:", explorerUrl + "/token/" + contractAddress);
    } else {
      console.log("Local network - no explorer available");
    }

    // Add token to MetaMask
    console.log("\n🦊 Add to MetaMask");
    console.log("─────────────────────────────────────────────");
    console.log("Contract Address:", contractAddress);
    console.log("Token Symbol: BKC");
    console.log("Decimals: 18");

  } catch (error) {
    console.log("\n❌ Error reading contract:", error.message);
    console.log("\nPossible reasons:");
    console.log("- Contract not deployed to this network");
    console.log("- RPC connection issues");
    console.log("- Wrong network selected");
  }

  console.log("\n╔════════════════════════════════════════════╗");
  console.log("║              End of Report                 ║");
  console.log("╚════════════════════════════════════════════╝\n");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("\n❌ Error:", error);
    process.exit(1);
  });

