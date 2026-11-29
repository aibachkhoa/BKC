const fs = require('fs');
const path = require('path');

/**
 * Check if the project is properly set up
 * Usage: node scripts/check-setup.js
 */

console.log("\n╔════════════════════════════════════════════╗");
console.log("║  BachKhoaCoin - Setup Verification        ║");
console.log("╚════════════════════════════════════════════╝\n");

let allGood = true;
const issues = [];
const warnings = [];

// Check Node.js version
console.log("📦 Checking Node.js version...");
const nodeVersion = process.version;
const majorVersion = parseInt(nodeVersion.split('.')[0].substring(1));
if (majorVersion >= 18) {
  console.log("   ✅ Node.js version:", nodeVersion, "(OK)");
} else {
  console.log("   ❌ Node.js version:", nodeVersion, "(Need >= 18.x)");
  issues.push("Node.js version is too old. Please upgrade to >= 18.x");
  allGood = false;
}

// Check required files
console.log("\n📁 Checking project files...");
const requiredFiles = [
  'package.json',
  'hardhat.config.js',
  '.env.example',
  '.gitignore',
  'contracts/BachKhoaCoin.sol',
  'scripts/deploy.js',
  'scripts/verify.js',
  'scripts/interact.js',
  'test/BachKhoaCoin.test.js',
  'README.md'
];

requiredFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`   ✅ ${file}`);
  } else {
    console.log(`   ❌ ${file} (missing)`);
    issues.push(`Missing file: ${file}`);
    allGood = false;
  }
});

// Check if node_modules exists
console.log("\n📚 Checking dependencies...");
if (fs.existsSync('node_modules')) {
  console.log("   ✅ node_modules directory exists");
  
  // Check key packages
  const keyPackages = ['hardhat', 'ethers', '@openzeppelin/contracts'];
  keyPackages.forEach(pkg => {
    if (fs.existsSync(`node_modules/${pkg}`)) {
      console.log(`   ✅ ${pkg} installed`);
    } else {
      console.log(`   ⚠️  ${pkg} not found`);
      warnings.push(`Package ${pkg} might not be installed properly`);
    }
  });
} else {
  console.log("   ❌ node_modules not found");
  issues.push("Dependencies not installed. Run: npm install");
  allGood = false;
}

// Check .env file
console.log("\n⚙️  Checking environment configuration...");
if (fs.existsSync('.env')) {
  console.log("   ✅ .env file exists");
  
  // Check if it has key variables
  const envContent = fs.readFileSync('.env', 'utf8');
  const requiredVars = ['PRIVATE_KEY', 'SEPOLIA_RPC_URL', 'ETHERSCAN_API_KEY'];
  
  requiredVars.forEach(varName => {
    if (envContent.includes(varName + '=')) {
      const value = envContent.match(new RegExp(varName + '=(.*)'));
      if (value && value[1] && value[1].trim() && !value[1].includes('your_')) {
        console.log(`   ✅ ${varName} is set`);
      } else {
        console.log(`   ⚠️  ${varName} needs to be configured`);
        warnings.push(`${varName} is not configured in .env`);
      }
    } else {
      console.log(`   ⚠️  ${varName} not found in .env`);
      warnings.push(`${varName} missing from .env`);
    }
  });
} else {
  console.log("   ⚠️  .env file not found");
  warnings.push("Create .env from .env.example for deployment");
}

// Check if .env is in .gitignore
console.log("\n🔒 Checking .gitignore...");
if (fs.existsSync('.gitignore')) {
  const gitignoreContent = fs.readFileSync('.gitignore', 'utf8');
  if (gitignoreContent.includes('.env')) {
    console.log("   ✅ .env is in .gitignore");
  } else {
    console.log("   ❌ .env NOT in .gitignore (SECURITY RISK!)");
    issues.push(".env should be added to .gitignore to prevent committing secrets");
    allGood = false;
  }
}

// Check contracts directory
console.log("\n📝 Checking contracts...");
if (fs.existsSync('contracts')) {
  const contracts = fs.readdirSync('contracts');
  console.log(`   ✅ Found ${contracts.length} contract(s):`);
  contracts.forEach(contract => {
    console.log(`      - ${contract}`);
  });
} else {
  console.log("   ❌ contracts directory not found");
  issues.push("contracts directory is missing");
  allGood = false;
}

// Check test directory
console.log("\n🧪 Checking tests...");
if (fs.existsSync('test')) {
  const tests = fs.readdirSync('test');
  console.log(`   ✅ Found ${tests.length} test file(s):`);
  tests.forEach(test => {
    console.log(`      - ${test}`);
  });
} else {
  console.log("   ❌ test directory not found");
  issues.push("test directory is missing");
  allGood = false;
}

// Check scripts directory
console.log("\n🚀 Checking scripts...");
if (fs.existsSync('scripts')) {
  const scripts = fs.readdirSync('scripts').filter(f => f.endsWith('.js'));
  console.log(`   ✅ Found ${scripts.length} script(s):`);
  scripts.forEach(script => {
    console.log(`      - ${script}`);
  });
} else {
  console.log("   ❌ scripts directory not found");
  issues.push("scripts directory is missing");
  allGood = false;
}

// Check documentation
console.log("\n📚 Checking documentation...");
const docs = ['README.md', 'QUICKSTART.md', 'DEPLOYMENT_GUIDE.md', 'SECURITY.md', 'FAQ.md', 'TOKENOMICS.md'];
let docCount = 0;
docs.forEach(doc => {
  if (fs.existsSync(doc)) {
    console.log(`   ✅ ${doc}`);
    docCount++;
  } else {
    console.log(`   ⚠️  ${doc} (optional)`);
  }
});
console.log(`   📖 ${docCount}/${docs.length} documentation files found`);

// Check for logo
console.log("\n🖼️  Checking assets...");
if (fs.existsSync('BKC.png')) {
  console.log("   ✅ BKC.png logo found");
} else {
  console.log("   ⚠️  BKC.png logo not found");
  warnings.push("Logo file BKC.png is missing");
}

// Final summary
console.log("\n╔════════════════════════════════════════════╗");
console.log("║              Summary                       ║");
console.log("╚════════════════════════════════════════════╝\n");

if (allGood && issues.length === 0) {
  console.log("🎉 All checks passed! Your setup looks good!\n");
} else if (issues.length > 0) {
  console.log("❌ Some issues need to be fixed:\n");
  issues.forEach((issue, i) => {
    console.log(`   ${i + 1}. ${issue}`);
  });
  console.log("");
}

if (warnings.length > 0) {
  console.log("⚠️  Warnings (optional, but recommended):\n");
  warnings.forEach((warning, i) => {
    console.log(`   ${i + 1}. ${warning}`);
  });
  console.log("");
}

// Next steps
console.log("📋 Next Steps:\n");

if (issues.length > 0) {
  console.log("   1. Fix the issues listed above");
  console.log("   2. Run this script again to verify");
} else if (!fs.existsSync('node_modules')) {
  console.log("   1. Install dependencies: npm install");
  console.log("   2. Configure .env: cp .env.example .env");
  console.log("   3. Compile contracts: npm run compile");
  console.log("   4. Run tests: npm test");
} else if (!fs.existsSync('.env')) {
  console.log("   1. Configure .env: cp .env.example .env");
  console.log("   2. Edit .env with your settings");
  console.log("   3. Compile contracts: npm run compile");
  console.log("   4. Run tests: npm test");
} else {
  console.log("   1. Compile contracts: npm run compile");
  console.log("   2. Run tests: npm test");
  console.log("   3. Deploy to testnet: npm run deploy:sepolia");
  console.log("   4. Verify contract: npx hardhat run scripts/verify.js --network sepolia");
}

console.log("\n📖 For more information, see:");
console.log("   - README.md for complete documentation");
console.log("   - QUICKSTART.md for quick start guide");
console.log("   - DEPLOYMENT_GUIDE.md for deployment steps\n");

// Exit code
if (allGood && issues.length === 0) {
  console.log("✅ Setup verification completed successfully!\n");
  process.exit(0);
} else {
  console.log("❌ Setup verification found issues that need attention.\n");
  process.exit(1);
}

