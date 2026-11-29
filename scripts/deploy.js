const hre = require("hardhat");
const { ethers } = require("hardhat");

async function main() {
  console.log("====================================");
  console.log("🚀 BachKhoaCoin (BKC) Deployment");
  console.log("====================================\n");

  // Get the deployer account
  const [deployer] = await ethers.getSigners();
  console.log("📝 Deploying contracts with account:", deployer.address);
  
  // Get deployer balance
  const balance = await ethers.provider.getBalance(deployer.address);
  console.log("💰 Account balance:", ethers.formatEther(balance), "ETH\n");

  // Get initial supply from environment variable or use default
  const INITIAL_SUPPLY = process.env.INITIAL_SUPPLY || "1000000000"; // 1 billion tokens
  const initialSupplyInWei = ethers.parseUnits(INITIAL_SUPPLY, 18);
  
  console.log("📊 Token Configuration:");
  console.log("   - Name: BachKhoaCoin");
  console.log("   - Symbol: BKC");
  console.log("   - Decimals: 18");
  console.log("   - Initial Supply:", INITIAL_SUPPLY, "BKC");
  console.log("   - Initial Supply (Wei):", initialSupplyInWei.toString(), "\n");

  console.log("🔨 Deploying BachKhoaCoin contract...");
  
  // Get the contract factory
  const BachKhoaCoin = await ethers.getContractFactory("BachKhoaCoin");
  
  // Deploy the contract
  const bkc = await BachKhoaCoin.deploy(initialSupplyInWei);
  
  // Wait for deployment to finish
  await bkc.waitForDeployment();
  
  const contractAddress = await bkc.getAddress();
  
  console.log("✅ BachKhoaCoin deployed successfully!");
  console.log("📍 Contract Address:", contractAddress);
  console.log("👤 Owner Address:", deployer.address, "\n");

  // Verify token info
  const tokenInfo = await bkc.getTokenInfo();
  console.log("🔍 Deployed Token Information:");
  console.log("   - Name:", tokenInfo.tokenName);
  console.log("   - Symbol:", tokenInfo.tokenSymbol);
  console.log("   - Decimals:", tokenInfo.tokenDecimals.toString());
  console.log("   - Total Supply:", ethers.formatUnits(tokenInfo.totalTokenSupply, 18), "BKC");
  console.log("   - Max Supply:", ethers.formatUnits(tokenInfo.maxTokenSupply, 18), "BKC");
  console.log("   - Is Paused:", tokenInfo.isPaused, "\n");

  // Get deployer's balance
  const deployerBalance = await bkc.balanceOf(deployer.address);
  console.log("💼 Deployer's BKC Balance:", ethers.formatUnits(deployerBalance, 18), "BKC\n");

  console.log("====================================");
  console.log("📋 Deployment Summary");
  console.log("====================================");
  console.log("Contract Address:", contractAddress);
  console.log("Network:", hre.network.name);
  console.log("Block Number:", await ethers.provider.getBlockNumber());
  console.log("====================================\n");

  // Save deployment info to a file
  const fs = require("fs");
  const deploymentInfo = {
    network: hre.network.name,
    contractAddress: contractAddress,
    deployer: deployer.address,
    initialSupply: INITIAL_SUPPLY,
    deploymentTime: new Date().toISOString(),
    blockNumber: await ethers.provider.getBlockNumber()
  };

  const deploymentsDir = "./deployments";
  if (!fs.existsSync(deploymentsDir)) {
    fs.mkdirSync(deploymentsDir);
  }

  fs.writeFileSync(
    `${deploymentsDir}/${hre.network.name}.json`,
    JSON.stringify(deploymentInfo, null, 2)
  );

  console.log("💾 Deployment info saved to deployments/" + hre.network.name + ".json\n");

  // Instructions for verification
  if (hre.network.name !== "hardhat" && hre.network.name !== "localhost") {
    console.log("📝 To verify the contract on Etherscan, run:");
    console.log(`npx hardhat verify --network ${hre.network.name} ${contractAddress} "${initialSupplyInWei}"`);
    console.log("\n");
  }

  return contractAddress;
}

// Execute deployment
main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Deployment failed:", error);
    process.exit(1);
  });

