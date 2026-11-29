const hre = require("hardhat");
const fs = require("fs");

/**
 * Script to verify BachKhoaCoin contract on Etherscan
 * Usage: npx hardhat run scripts/verify.js --network sepolia
 */
async function main() {
  console.log("====================================");
  console.log("🔍 BachKhoaCoin Contract Verification");
  console.log("====================================\n");

  const network = hre.network.name;
  console.log("📡 Network:", network);

  if (network === "hardhat" || network === "localhost") {
    console.log("❌ Cannot verify on local network");
    console.log("Please deploy to a public network (sepolia or mainnet)\n");
    return;
  }

  // Load deployment info
  const deploymentPath = `./deployments/${network}.json`;
  
  if (!fs.existsSync(deploymentPath)) {
    console.log("❌ Deployment file not found:", deploymentPath);
    console.log("Please deploy the contract first\n");
    return;
  }

  const deploymentInfo = JSON.parse(fs.readFileSync(deploymentPath, "utf8"));
  const contractAddress = deploymentInfo.contractAddress;
  const initialSupply = deploymentInfo.initialSupply;
  
  console.log("📍 Contract Address:", contractAddress);
  console.log("📊 Initial Supply:", initialSupply, "BKC\n");

  // Calculate initial supply in wei
  const { ethers } = require("hardhat");
  const initialSupplyInWei = ethers.parseUnits(initialSupply, 18);
  
  console.log("🔨 Starting verification...");
  console.log("Constructor arguments:", initialSupplyInWei.toString(), "\n");

  try {
    await hre.run("verify:verify", {
      address: contractAddress,
      constructorArguments: [initialSupplyInWei.toString()],
    });

    console.log("✅ Contract verified successfully!");
    console.log(`🔗 View on Etherscan: https://${network === 'mainnet' ? '' : network + '.'}etherscan.io/address/${contractAddress}\n`);
    
  } catch (error) {
    if (error.message.includes("Already Verified")) {
      console.log("ℹ️ Contract is already verified!");
      console.log(`🔗 View on Etherscan: https://${network === 'mainnet' ? '' : network + '.'}etherscan.io/address/${contractAddress}\n`);
    } else {
      console.error("❌ Verification failed:", error.message);
      console.log("\nTry manual verification:");
      console.log(`npx hardhat verify --network ${network} ${contractAddress} "${initialSupplyInWei.toString()}"\n`);
    }
  }

  console.log("====================================");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

