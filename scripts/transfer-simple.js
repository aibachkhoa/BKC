const hre = require("hardhat");
const { ethers } = require("hardhat");
const fs = require("fs");

/**
 * Simple transfer script - Customize as needed
 * Usage: npx hardhat run scripts/transfer-simple.js --network localhost
 */
async function main() {
  console.log("\n💸 BachKhoaCoin Transfer Tool\n");

  // ================================================================
  // CẤU HÌNH - SỬA PHẦN NÀY
  // ================================================================
  
  const FROM_ACCOUNT_INDEX = 0;  // Account gửi (0 = owner, 1 = user1, ...)
  const TO_ADDRESS = "0x70997970C51812dc3A010C7d01b50e0d17dc79C8"; // Địa chỉ nhận
  const AMOUNT = "1000"; // Số lượng BKC (không cần thêm 18 số 0)
  
  // ================================================================

  // Get contract address
  const deployment = JSON.parse(fs.readFileSync("./deployments/localhost.json", "utf8"));
  const contractAddress = deployment.contractAddress;

  // Get accounts
  const accounts = await ethers.getSigners();
  const fromAccount = accounts[FROM_ACCOUNT_INDEX];

  console.log("📍 Contract:", contractAddress);
  console.log("👤 From:", fromAccount.address);
  console.log("👤 To:", TO_ADDRESS);
  console.log("💰 Amount:", AMOUNT, "BKC\n");

  // Get contract
  const BachKhoaCoin = await ethers.getContractFactory("BachKhoaCoin");
  const bkc = BachKhoaCoin.attach(contractAddress);

  // Check balance
  const balance = await bkc.balanceOf(fromAccount.address);
  const balanceFormatted = ethers.formatUnits(balance, 18);
  console.log("📊 Current balance:", balanceFormatted, "BKC");

  const amountWei = ethers.parseUnits(AMOUNT, 18);
  if (balance < amountWei) {
    console.log("❌ Không đủ số dư!");
    return;
  }

  // Transfer
  console.log("🔄 Transferring...");
  const bkcAsFrom = bkc.connect(fromAccount);
  const tx = await bkcAsFrom.transfer(TO_ADDRESS, amountWei);
  
  console.log("📝 Transaction hash:", tx.hash);
  console.log("⏳ Waiting for confirmation...");
  
  await tx.wait();
  
  console.log("✅ Transfer successful!");

  // Show new balances
  const newBalanceFrom = await bkc.balanceOf(fromAccount.address);
  const newBalanceTo = await bkc.balanceOf(TO_ADDRESS);
  
  console.log("\n📊 New Balances:");
  console.log("   From:", ethers.formatUnits(newBalanceFrom, 18), "BKC");
  console.log("   To:", ethers.formatUnits(newBalanceTo, 18), "BKC\n");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Error:", error);
    process.exit(1);
  });
