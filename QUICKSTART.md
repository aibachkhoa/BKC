# Quick Start - BachKhoaCoin

Hướng dẫn nhanh để bắt đầu với BachKhoaCoin trong 5 phút!

## Bắt Đầu Nhanh

### 1⃣ Cài Đặt (2 phút)

```bash
# Cài đặt dependencies
npm install
```

### 2⃣ Cấu Hình (1 phút)

```bash
# Tạo file .env
cp .env.example .env

# Chỉnh sửa .env với editor của bạn
# - Thêm PRIVATE_KEY (nếu deploy thật)
# - Các field khác optional cho local test
```

### 3⃣ Test (1 phút)

```bash
# Biên dịch
npm run compile

# Chạy tests
npm test
```

### 4⃣ Deploy Local (1 phút)

**Terminal 1:**
```bash
npm run node
```

**Terminal 2:**
```bash
npm run deploy:localhost
```

## Các Lệnh Quan Trọng

### Development
```bash
npm run compile          # Biên dịch contracts
npm test                 # Chạy tests
npm run coverage         # Test coverage
npm run node             # Khởi động local node
```

### Deployment
```bash
npm run deploy:localhost # Deploy local
npm run deploy:sepolia   # Deploy Sepolia testnet
npm run deploy:mainnet   # Deploy Ethereum mainnet
```

### Utilities
```bash
npx hardhat console --network sepolia       # Mở console
npx hardhat run scripts/interact.js         # Tương tác với contract
npx hardhat run scripts/verify.js           # Verify contract
```

## Deploy Lên Testnet (Chi Tiết)

### Bước 1: Lấy Testnet ETH
- Truy cập: https://sepoliafaucet.com/
- Nhập địa chỉ ví
- Nhận testnet ETH

### Bước 2: Cấu Hình .env
```env
PRIVATE_KEY=your_private_key_here
SEPOLIA_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR_API_KEY
ETHERSCAN_API_KEY=your_etherscan_api_key
INITIAL_SUPPLY=1000000000
```

### Bước 3: Deploy
```bash
npm run deploy:sepolia
```

### Bước 4: Verify
```bash
npx hardhat run scripts/verify.js --network sepolia
```

### Bước 5: Test
```bash
npx hardhat run scripts/interact.js --network sepolia
```

## Links Hữu Ích

- **Sepolia Faucet**: https://sepoliafaucet.com/
- **Alchemy** (RPC): https://www.alchemy.com/
- **Etherscan** (API): https://etherscan.io/apis
- **Sepolia Explorer**: https://sepolia.etherscan.io/
- **Hardhat Docs**: https://hardhat.org/docs

## Tài Liệu Chi Tiết

- [README.md](./README.md) - Tài liệu đầy đủ
- [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) - Hướng dẫn deploy chi tiết
- [SECURITY.md](./SECURITY.md) - Best practices bảo mật

## Tips

### Kiểm Tra Balance
```bash
npx hardhat console --network sepolia
```
```javascript
const [signer] = await ethers.getSigners();
console.log("Address:", signer.address);
const balance = await ethers.provider.getBalance(signer.address);
console.log("Balance:", ethers.formatEther(balance), "ETH");
```

### Tương Tác Với Contract
```javascript
const BKC = await ethers.getContractFactory("BachKhoaCoin");
const bkc = await BKC.attach("CONTRACT_ADDRESS");

// Xem thông tin
await bkc.name();                    // "BachKhoaCoin"
await bkc.symbol();                  // "BKC"
await bkc.totalSupply();             // Total supply
await bkc.balanceOf(signer.address); // Your balance

// Transfer
await bkc.transfer("0x...", ethers.parseUnits("100", 18));
```

## Lưu Ý Quan Trọng

1. **Private Key**: KHÔNG BAO GIỜ commit file `.env` hoặc share private key
2. **Testnet First**: Luôn test trên Sepolia trước khi deploy mainnet
3. **Gas Fees**: Đảm bảo có đủ ETH cho gas
4. **Backup**: Backup deployment info và private key an toàn

## Gặp Vấn Đề?

### Lỗi "Cannot find module"
```bash
rm -rf node_modules package-lock.json
npm install
```

### Lỗi "insufficient funds"
- Cần thêm ETH vào ví (testnet hoặc mainnet)

### Tests fail
```bash
npx hardhat clean
npm run compile
npm test
```

### Contract không verify
- Kiểm tra ETHERSCAN_API_KEY trong .env
- Đảm bảo contract đã được deploy thành công

## Support

Cần giúp đỡ? Tham khảo:
- [Hardhat Documentation](https://hardhat.org/docs)
- [OpenZeppelin Docs](https://docs.openzeppelin.com/)
- [Ethereum Docs](https://ethereum.org/developers)

---

**Happy Coding!**

