const hre = require("hardhat");
const { ethers } = require("hardhat");

/**
 * Demo script để transfer BKC giữa các accounts
 * Usage: npx hardhat run scripts/demo-transfer.js --network localhost
 */
async function main() {
  console.log("\n╔═══════════════════════════════════════════════════════════════╗");
  console.log("║     🎮 DEMO TRANSFER BACHKHOACOIN (BKC)                      ║");
  console.log("╚═══════════════════════════════════════════════════════════════╝\n");

  // Get contract address from deployment file
  const fs = require("fs");
  const deploymentPath = "./deployments/localhost.json";
  
  if (!fs.existsSync(deploymentPath)) {
    console.log("❌ Chưa deploy contract! Chạy: npm run deploy:localhost");
    return;
  }
  
  const deployment = JSON.parse(fs.readFileSync(deploymentPath, "utf8"));
  const contractAddress = deployment.contractAddress;
  
  console.log("📍 Contract Address:", contractAddress);
  console.log("🌐 Network: localhost\n");

  // Get signers (test accounts)
  const [owner, user1, user2, user3] = await ethers.getSigners();
  
  console.log("👥 ACCOUNTS:");
  console.log("─────────────────────────────────────────────────────────────────");
  console.log("Account 0 (Owner): ", owner.address);
  console.log("Account 1 (User1): ", user1.address);
  console.log("Account 2 (User2): ", user2.address);
  console.log("Account 3 (User3): ", user3.address);
  console.log("");

  // Get contract instance
  const BachKhoaCoin = await ethers.getContractFactory("BachKhoaCoin");
  const bkc = BachKhoaCoin.attach(contractAddress);

  // Helper function to display balance
  async function showBalance(address, label) {
    const balance = await bkc.balanceOf(address);
    const formatted = ethers.formatUnits(balance, 18);
    console.log(`   ${label}: ${parseFloat(formatted).toLocaleString()} BKC`);
  }

  // Show initial balances
  console.log("📊 SỐ DƯ BAN ĐẦU:");
  console.log("─────────────────────────────────────────────────────────────────");
  await showBalance(owner.address, "Owner ");
  await showBalance(user1.address, "User1 ");
  await showBalance(user2.address, "User2 ");
  await showBalance(user3.address, "User3 ");
  console.log("");

  // =================================================================
  // DEMO 1: Owner → User1 (100,000 BKC)
  // =================================================================
  console.log("💸 DEMO 1: Owner chuyển 100,000 BKC cho User1");
  console.log("─────────────────────────────────────────────────────────────────");
  
  const amount1 = ethers.parseUnits("100000", 18);
  console.log("🔄 Đang gửi transaction...");
  
  const tx1 = await bkc.transfer(user1.address, amount1);
  console.log("📝 Transaction Hash:", tx1.hash);
  
  console.log("⏳ Đợi confirmation...");
  await tx1.wait();
  
  console.log("✅ Transfer thành công!");
  console.log("");
  console.log("📊 Số dư sau transfer:");
  await showBalance(owner.address, "Owner ");
  await showBalance(user1.address, "User1 ");
  console.log("");

  // =================================================================
  // DEMO 2: Owner → User2 (50,000 BKC)
  // =================================================================
  console.log("💸 DEMO 2: Owner chuyển 50,000 BKC cho User2");
  console.log("─────────────────────────────────────────────────────────────────");
  
  const amount2 = ethers.parseUnits("50000", 18);
  console.log("🔄 Đang gửi transaction...");
  
  const tx2 = await bkc.transfer(user2.address, amount2);
  console.log("📝 Transaction Hash:", tx2.hash);
  
  console.log("⏳ Đợi confirmation...");
  await tx2.wait();
  
  console.log("✅ Transfer thành công!");
  console.log("");
  console.log("📊 Số dư sau transfer:");
  await showBalance(owner.address, "Owner ");
  await showBalance(user2.address, "User2 ");
  console.log("");

  // =================================================================
  // DEMO 3: User1 → User3 (25,000 BKC)
  // =================================================================
  console.log("💸 DEMO 3: User1 chuyển 25,000 BKC cho User3");
  console.log("─────────────────────────────────────────────────────────────────");
  
  const amount3 = ethers.parseUnits("25000", 18);
  console.log("🔄 Đang gửi transaction...");
  
  // Connect contract với user1 để user1 gửi
  const bkcAsUser1 = bkc.connect(user1);
  const tx3 = await bkcAsUser1.transfer(user3.address, amount3);
  console.log("📝 Transaction Hash:", tx3.hash);
  
  console.log("⏳ Đợi confirmation...");
  await tx3.wait();
  
  console.log("✅ Transfer thành công!");
  console.log("");
  console.log("📊 Số dư sau transfer:");
  await showBalance(user1.address, "User1 ");
  await showBalance(user3.address, "User3 ");
  console.log("");

  // =================================================================
  // DEMO 4: User2 → User1 (10,000 BKC)
  // =================================================================
  console.log("💸 DEMO 4: User2 chuyển 10,000 BKC cho User1");
  console.log("─────────────────────────────────────────────────────────────────");
  
  const amount4 = ethers.parseUnits("10000", 18);
  console.log("🔄 Đang gửi transaction...");
  
  const bkcAsUser2 = bkc.connect(user2);
  const tx4 = await bkcAsUser2.transfer(user1.address, amount4);
  console.log("📝 Transaction Hash:", tx4.hash);
  
  console.log("⏳ Đợi confirmation...");
  await tx4.wait();
  
  console.log("✅ Transfer thành công!");
  console.log("");
  console.log("📊 Số dư sau transfer:");
  await showBalance(user2.address, "User2 ");
  await showBalance(user1.address, "User1 ");
  console.log("");

  // =================================================================
  // FINAL SUMMARY
  // =================================================================
  console.log("╔═══════════════════════════════════════════════════════════════╗");
  console.log("║     📊 TỔNG KẾT SỐ DƯ CUỐI CÙNG                              ║");
  console.log("╚═══════════════════════════════════════════════════════════════╝");
  console.log("");
  await showBalance(owner.address, "Owner ");
  await showBalance(user1.address, "User1 ");
  await showBalance(user2.address, "User2 ");
  await showBalance(user3.address, "User3 ");
  console.log("");

  // Verify total supply
  const totalSupply = await bkc.totalSupply();
  console.log("🔢 Total Supply:", ethers.formatUnits(totalSupply, 18), "BKC");
  console.log("");

  console.log("✅ Demo hoàn tất!");
  console.log("───────────────────────────────────────────────────────────────────");
  console.log("🎯 Các transactions đã thực hiện:");
  console.log("   1. Owner → User1: 100,000 BKC");
  console.log("   2. Owner → User2: 50,000 BKC");
  console.log("   3. User1 → User3: 25,000 BKC");
  console.log("   4. User2 → User1: 10,000 BKC");
  console.log("───────────────────────────────────────────────────────────────────\n");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Lỗi:", error);
    process.exit(1);
  });
