# Hướng Dẫn Triển Khai BachKhoaCoin

Tài liệu này cung cấp hướng dẫn chi tiết từng bước để triển khai BachKhoaCoin lên mạng Ethereum.

## Mục Lục

1. [Chuẩn Bị](#1-chuẩn-bị)
2. [Testing Local](#2-testing-local)
3. [Triển Khai Testnet](#3-triển-khai-testnet)
4. [Triển Khai Mainnet](#4-triển-khai-mainnet)
5. [Xác Minh Contract](#5-xác-minh-contract)
6. [Post-Deployment](#6-post-deployment)

---

## 1. Chuẩn Bị

### 1.1. Kiểm Tra Requirements

```bash
# Kiểm tra Node.js version (cần >= 18.x)
node --version

# Kiểm tra npm version
npm --version
```

### 1.2. Cài Đặt Dependencies

```bash
# Clone và cài đặt
cd BKC
npm install
```

### 1.3. Cấu Hình Environment

```bash
# Copy file mẫu
cp .env.example .env

# Chỉnh sửa .env
# Trên Windows: notepad .env
# Trên Linux/Mac: nano .env
```

Điền các thông tin sau trong `.env`:

```env
# KHÔNG BAO GIỜ COMMIT FILE NÀY!

# Private Key (lấy từ MetaMask: Settings > Security & Privacy > Show Private Key)
PRIVATE_KEY=your_private_key_without_0x_prefix

# RPC URLs
SEPOLIA_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR_API_KEY
MAINNET_RPC_URL=https://eth-mainnet.g.alchemy.com/v2/YOUR_API_KEY

# Etherscan API Key
ETHERSCAN_API_KEY=your_etherscan_api_key

# Initial Supply (số lượng token, không tính decimals)
INITIAL_SUPPLY=1000000000
```

### 1.4. Lấy API Keys

#### Alchemy (RPC Provider)
1. Truy cập https://www.alchemy.com/
2. Đăng ký tài khoản miễn phí
3. Tạo app mới cho Sepolia và Mainnet
4. Copy API Key vào `.env`

#### Etherscan (Contract Verification)
1. Truy cập https://etherscan.io/
2. Đăng ký tài khoản
3. Vào My Profile > API Keys
4. Tạo API Key mới
5. Copy vào `.env`

---

## 2. Testing Local

### 2.1. Compile Contract

```bash
npm run compile
```

**Kết quả mong đợi:**
```
Compiled 1 Solidity file successfully
```

### 2.2. Run Tests

```bash
npm test
```

**Kết quả mong đợi:**
```
  BachKhoaCoin
    Deployment
      ✓ Should deploy with correct name and symbol
      ✓ Should have 18 decimals
      ... (27 tests)
  
  27 passing
```

### 2.3. Check Test Coverage

```bash
npm run coverage
```

**Mục tiêu:** Coverage > 95%

### 2.4. Test Deploy Locally

**Terminal 1** - Khởi động local node:
```bash
npm run node
```

**Terminal 2** - Deploy:
```bash
npm run deploy:localhost
```

**Kết quả mong đợi:**
```
BachKhoaCoin deployed successfully!
Contract Address: 0x5FbDB2315678afecb367f032d93F642f64180aa3
```

### 2.5. Test Interaction

```bash
npx hardhat run scripts/interact.js --network localhost
```

---

## 3. Triển Khai Testnet

### 3.1. Lấy Sepolia ETH

1. Truy cập https://sepoliafaucet.com/
2. Nhập địa chỉ ví của bạn
3. Yêu cầu testnet ETH (thường cần 0.1-0.5 ETH)

**Kiểm tra balance:**
```bash
npx hardhat console --network sepolia
```

Trong console:
```javascript
const [signer] = await ethers.getSigners();
const balance = await ethers.provider.getBalance(signer.address);
console.log("Balance:", ethers.formatEther(balance), "ETH");
```

### 3.2. Deploy Lên Sepolia

```bash
npm run deploy:sepolia
```

**Lưu Output:**
```
BachKhoaCoin deployed successfully!
Contract Address: 0x1234...5678
Owner Address: 0xabcd...efgh
```

**Quan trọng:**
- Lưu contract address
- Kiểm tra trên https://sepolia.etherscan.io/
- File `deployments/sepolia.json` đã được tạo

### 3.3. Verify Contract

```bash
npm run verify --network sepolia
```

Hoặc thủ công:
```bash
npx hardhat verify --network sepolia CONTRACT_ADDRESS "INITIAL_SUPPLY_IN_WEI"
```

**Kiểm tra:**
- Vào Sepolia Etherscan
- Tìm contract address
- Tab "Contract" sẽ có dấu màu xanh

### 3.4. Test Trên Sepolia

```bash
npx hardhat run scripts/interact.js --network sepolia
```

**Test Cases:**
1. Kiểm tra token info
2. Transfer tokens
3. Approve và transferFrom
4. Burn tokens
5. Pause/Unpause (nếu bạn là owner)

**Thời gian test testnet:** Ít nhất 1-2 tuần

---

## 4. Triển Khai Mainnet

**CẢNH BÁO QUAN TRỌNG**

Đây là triển khai thực tế. Hãy chắc chắn:
- Đã test KỸ LƯỠNG trên testnet
- Tất cả tests đều pass
- Code đã được review
- Có đủ ETH cho gas (ước tính: 0.01-0.05 ETH)
- Đã backup private key an toàn
- Xem xét professional audit
- Chuẩn bị emergency plan

### 4.1. Final Checklist

```bash
# 1. Chạy lại tất cả tests
npm test

# 2. Kiểm tra coverage
npm run coverage

# 3. Compile lại
npm run compile

# 4. Check gas costs
REPORT_GAS=true npm test
```

### 4.2. Estimate Gas Costs

```bash
npx hardhat console --network mainnet
```

```javascript
const BKC = await ethers.getContractFactory("BachKhoaCoin");
const gasEstimate = await ethers.provider.estimateGas(
  BKC.getDeployTransaction(ethers.parseUnits("1000000000", 18))
);
const gasPrice = await ethers.provider.getGasPrice();
const cost = gasEstimate * gasPrice;
console.log("Estimated cost:", ethers.formatEther(cost), "ETH");
```

### 4.3. Deploy Lên Mainnet

**Kiểm tra lần cuối:**
```bash
# Xác nhận network
echo "Deploying to MAINNET - Are you sure? (yes/no)"
```

**Deploy:**
```bash
npm run deploy:mainnet
```

**Đợi confirmation:**
- Transaction sẽ mất 1-5 phút
- Đừng tắt terminal
- Lưu lại transaction hash

**Lưu thông tin:**
```
BachKhoaCoin deployed successfully!
Contract Address: 0x...
Transaction Hash: 0x...
Etherscan: https://etherscan.io/tx/0x...
```

### 4.4. Backup Deployment Info

```bash
# Copy deployment file
cp deployments/mainnet.json deployments/mainnet.backup.json

# Commit (sau khi verify)
git add deployments/mainnet.json
git commit -m "Deploy BachKhoaCoin to mainnet"
```

---

## 5. Xác Minh Contract

### 5.1. Verify Trên Etherscan

```bash
npx hardhat run scripts/verify.js --network mainnet
```

**Hoặc thủ công:**
```bash
npx hardhat verify \
  --network mainnet \
  CONTRACT_ADDRESS \
  "INITIAL_SUPPLY_IN_WEI"
```

### 5.2. Kiểm Tra Verification

1. Truy cập https://etherscan.io/address/CONTRACT_ADDRESS
2. Tab "Contract" có dấu xanh
3. Tab "Read Contract" - đọc được thông tin
4. Tab "Write Contract" - connect wallet và interact

---

## 6. Post-Deployment

### 6.1. Immediate Actions

1. **Verify Contract Info**
```bash
npx hardhat run scripts/interact.js --network mainnet
```

2. **Test Basic Functions**
   - Transfer nhỏ
   - Approve/TransferFrom
   - Kiểm tra balance

3. **Security Setup**
   - Consider multi-sig wallet cho owner
   - Set up monitoring
   - Prepare emergency procedures

### 6.2. Documentation

1. **Update README.md**
   - Thêm mainnet contract address
   - Thêm Etherscan links
   - Update instructions

2. **Announcement**
   - Thông báo contract address
   - Hướng dẫn add token vào wallet
   - Security guidelines cho users

3. **Token Addition**
   - Submit to CoinGecko
   - Submit to CoinMarketCap
   - Add to DeFi platforms

### 6.3. Monitoring

1. **Set up Alerts**
   - Large transfers
   - Ownership changes
   - Pause events

2. **Regular Checks**
   - Contract balance
   - Total supply
   - Holder distribution

### 6.4. Adding Token to MetaMask

**Cho Users:**
```
Network: Ethereum Mainnet
Contract Address: YOUR_CONTRACT_ADDRESS
Token Symbol: BKC
Decimals: 18
```

**Import Steps:**
1. Mở MetaMask
2. Chọn "Import tokens"
3. Nhập contract address
4. Symbol và decimals tự động điền
5. Click "Add Custom Token"

---

## Troubleshooting

### Lỗi: "insufficient funds for gas"
**Solution:** Thêm ETH vào ví

### Lỗi: "nonce too low"
**Solution:** 
```bash
npx hardhat clean
rm -rf cache artifacts
```

### Lỗi: "Already Verified"
**Solution:** Contract đã được verify, bỏ qua

### Transaction pending lâu
**Solution:** Tăng gas price hoặc đợi network ít traffic

### Contract không verify được
**Solution:** 
1. Kiểm tra constructor arguments
2. Đảm bảo compiler version đúng
3. Thử verify thủ công trên Etherscan

---

## Emergency Procedures

### Nếu Phát Hiện Lỗi Sau Deploy

1. **Pause Contract** (nếu là owner)
```javascript
const bkc = await ethers.getContractAt("BachKhoaCoin", CONTRACT_ADDRESS);
await bkc.pause();
```

2. **Thông Báo Users**
   - Announce trên social media
   - Update website/docs
   - Explain issue và plan

3. **Plan Fix**
   - Analyze issue
   - Prepare solution
   - Consider migration if needed

### Contact

Trong trường hợp khẩn cấp, liên hệ qua [aibachkhoa.com](https://aibachkhoa.com).

---

## Deployment Checklist

### Pre-Deployment
- [ ] All tests passing
- [ ] Test coverage > 95%
- [ ] Tested on testnet for 1-2 weeks
- [ ] Code reviewed
- [ ] Gas optimized
- [ ] Professional audit considered
- [ ] Emergency plan ready
- [ ] Sufficient ETH for gas
- [ ] Private key backed up safely

### During Deployment
- [ ] Correct network selected
- [ ] Initial supply verified
- [ ] Transaction confirmed
- [ ] Contract address saved
- [ ] Deployment info backed up

### Post-Deployment
- [ ] Contract verified on Etherscan
- [ ] Basic functions tested
- [ ] Documentation updated
- [ ] Monitoring set up
- [ ] Users notified
- [ ] Token submitted to listing sites

---

**Chúc bạn triển khai thành công!**

*Luôn nhớ: Measure twice, deploy once!*

