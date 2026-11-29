# Frequently Asked Questions (FAQ)

Các câu hỏi thường gặp về BachKhoaCoin (BKC).

## Tổng Quan

### Q: BachKhoaCoin (BKC) là gì?
**A:** BachKhoaCoin (BKC) là một ERC-20 token được xây dựng trên mạng Ethereum, tuân thủ các tiêu chuẩn của OpenZeppelin và được thiết kế để triển khai lên mainnet một cách chuyên nghiệp.

### Q: Tại sao chọn Ethereum?
**A:** Ethereum là blockchain lớn nhất và an toàn nhất cho smart contracts, với:
- Bảo mật cao
- Hệ sinh thái DeFi phong phú
- Hỗ trợ rộng rãi từ exchanges và wallets
- Cộng đồng developer lớn

### Q: BKC có an toàn không?
**A:** Có, BKC được xây dựng với:
- OpenZeppelin contracts (đã được audit)
- Comprehensive test coverage
- Best practices security
- Pausable emergency feature

---

## Token Economics

### Q: Tổng cung của BKC là bao nhiêu?
**A:** 1,000,000,000 BKC (1 tỷ tokens) - cung cố định, không thể tạo thêm.

### Q: Có thể mint thêm BKC không?
**A:** Không. Smart contract không có mint function. Total supply là cố định và chỉ có thể giảm thông qua burn.

### Q: Token có phải là deflationary không?
**A:** Có, BKC là deflationary token:
- Không thể mint thêm
- Holders có thể burn tokens
- Total supply chỉ có thể giảm theo thời gian

### Q: Burn token hoạt động như thế nào?
**A:** Bất kỳ holder nào cũng có thể burn tokens của họ bằng cách gọi function `burn()`. Tokens bị burn sẽ bị xóa vĩnh viễn và total supply sẽ giảm.

---

## Tính Năng

### Q: Pause function là gì?
**A:** Pause function cho phép owner tạm dừng tất cả token transfers trong trường hợp khẩn cấp (security incidents, bugs). Chỉ owner mới có quyền pause/unpause.

### Q: Tại sao cần pause function?
**A:** Để bảo vệ holders trong trường hợp:
- Phát hiện bug nghiêm trọng
- Security breach
- Cần thời gian để fix vấn đề

### Q: EIP-2612 Permit là gì?
**A:** Cho phép gasless approvals - users có thể approve tokens bằng signature thay vì gửi transaction, tiết kiệm gas fees.

---

## Deployment & Technical

### Q: Làm sao để deploy BKC?
**A:** Xem hướng dẫn chi tiết trong:
- [README.md](./README.md) - Tổng quan
- [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) - Chi tiết từng bước
- [QUICKSTART.md](./QUICKSTART.md) - Hướng dẫn nhanh

### Q: Cần gì để deploy lên mainnet?
**A:** 
- ETH cho gas fees (ước tính 0.01-0.05 ETH)
- Private key của ví deployer
- RPC endpoint (Alchemy, Infura)
- Etherscan API key (để verify)

### Q: Chi phí deploy lên mainnet là bao nhiêu?
**A:** Khoảng 0.01-0.05 ETH tùy vào gas price. Chạy estimate trước khi deploy:
```bash
REPORT_GAS=true npm test
```

### Q: Có cần audit không?
**A:** Khuyến nghị có audit chuyên nghiệp trước mainnet deploy, đặc biệt nếu:
- Token có giá trị lớn
- Nhiều users
- Tích hợp với DeFi protocols

---

## Security

### Q: Private key có an toàn không?
**A:** Private key KHÔNG BAO GIỜ được:
- Commit lên Git
- Share với ai
- Lưu trong file không mã hóa

Nên sử dụng:
- Hardware wallet cho mainnet
- Environment variables cho development
- Multi-sig wallet cho ownership

### Q: File .env có được commit không?
**A:** KHÔNG! File `.env` chứa private key và không được commit. Chỉ commit `.env.example`.

### Q: Làm sao để bảo vệ dự án?
**A:**
- Không commit sensitive data
- Sử dụng `.gitignore`
- Test kỹ trên testnet
- Code review
- Monitor contract sau deploy

---

## Development

### Q: Cần kiến thức gì để sử dụng dự án này?
**A:**
- JavaScript/Node.js cơ bản
- Hiểu về Ethereum và smart contracts
- Biết sử dụng terminal
- Git basics (nếu clone repo)

### Q: Tests có quan trọng không?
**A:** RẤT quan trọng! Luôn chạy tests trước khi deploy:
```bash
npm test
npm run coverage
```

### Q: Làm sao để test contract?
**A:**
```bash
# Compile
npm run compile

# Run tests
npm test

# Coverage
npm run coverage

# Local deployment
npm run node          # Terminal 1
npm run deploy:localhost  # Terminal 2
```

### Q: Có thể customize contract không?
**A:** Có, bạn có thể:
- Thay đổi initial supply
- Thêm/bớt features
- Customize tokenomics

Nhưng nhớ:
- Update tests accordingly
- Re-verify security
- Test thoroughly

---

## Deployment Networks

### Q: Nên deploy lên network nào?
**A:**
1. **Local** - Development & testing
2. **Sepolia Testnet** - Public testing
3. **Ethereum Mainnet** - Production

### Q: Testnet ETH lấy ở đâu?
**A:** 
- Sepolia: https://sepoliafaucet.com/
- Hoặc: https://faucets.chain.link/sepolia

### Q: Mainnet và testnet khác nhau gì?
**A:**
| Aspect | Testnet | Mainnet |
|--------|---------|---------|
| ETH | Free | Phải mua |
| Value | Không có giá trị | Có giá trị thực |
| Users | Developers | Real users |
| Purpose | Testing | Production |

---

## Using with MetaMask

### Q: Làm sao add BKC vào MetaMask?
**A:**
1. Mở MetaMask
2. Click "Import tokens"
3. Nhập:
   - Contract Address: địa chỉ contract bạn đã deploy
   - Symbol: BKC
   - Decimals: 18
4. Click "Add Custom Token"

### Q: Tại sao không thấy BKC trong ví?
**A:** Bạn cần:
1. Add token vào MetaMask (như trên)
2. Đảm bảo đang ở đúng network
3. Có BKC trong ví đó

### Q: Transfer BKC như thế nào?
**A:** Giống như transfer ETH:
1. Mở MetaMask
2. Chọn BKC token
3. Click "Send"
4. Nhập địa chỉ và số lượng
5. Confirm transaction

---

## Token Information

### Q: Xem thông tin token ở đâu?
**A:**
```bash
npx hardhat run scripts/info.js --network sepolia
```

### Q: Kiểm tra balance như thế nào?
**A:**
1. **MetaMask**: Add token và xem
2. **Etherscan**: Vào địa chỉ ví
3. **Console**:
```javascript
npx hardhat console --network sepolia
const bkc = await ethers.getContractAt("BachKhoaCoin", "CONTRACT_ADDRESS");
await bkc.balanceOf("YOUR_ADDRESS");
```

### Q: Contract address ở đâu?
**A:** Sau khi deploy, xem trong:
- Console output
- File `deployments/[network].json`
- Etherscan transaction

---

## After Deployment

### Q: Sau khi deploy cần làm gì?
**A:**
1. Verify contract trên Etherscan
2. Test basic functions
3. Update documentation
4. Announce deployment
5. Set up monitoring

### Q: Verify contract là gì?
**A:** Verify cho phép:
- Source code hiển thị trên Etherscan
- Users có thể read/write contract
- Tăng trust và transparency

### Q: Làm sao để verify?
**A:**
```bash
npx hardhat run scripts/verify.js --network sepolia
```

### Q: Có thể thay đổi contract sau deploy không?
**A:** KHÔNG. Smart contracts là immutable. Nếu cần sửa:
- Deploy contract mới
- Migrate users
- Update documentation

---

## Troubleshooting

### Q: Lỗi "insufficient funds for gas"?
**A:** Bạn cần thêm ETH vào ví để trả gas fees.

### Q: Lỗi "nonce too low"?
**A:**
```bash
npx hardhat clean
rm -rf cache artifacts
```

### Q: Tests fail?
**A:**
```bash
rm -rf node_modules
npm install
npm run compile
npm test
```

### Q: Cannot find module?
**A:**
```bash
npm install
```

### Q: Contract deployment failed?
**A:** Kiểm tra:
- Đủ ETH cho gas
- RPC URL đúng
- Private key đúng
- Network đúng

---

## Best Practices

### Q: Best practices khi deploy?
**A:**
- Test thoroughly trên testnet
- Run full test suite
- Code review
- Backup private key
- Document everything
- Monitor after deploy

### Q: Best practices cho holders?
**A:**
- Keep private key safe
- Use hardware wallet
- Verify contract address
- Don't share credentials
- Backup seed phrase

### Q: Best practices cho developers?
**A:**
- Follow security guidelines
- Write comprehensive tests
- Use version control
- Document code
- Stay updated with best practices

---

## Support & Resources

### Q: Cần help thêm?
**A:** Tham khảo:
- [README.md](./README.md) - Documentation
- [Hardhat Docs](https://hardhat.org/docs)
- [OpenZeppelin](https://docs.openzeppelin.com/)
- [Ethereum.org](https://ethereum.org/developers)

### Q: Có cộng đồng nào không?
**A:** Hiện chưa có kênh cộng đồng riêng. Theo dõi dự án trên GitHub và trang [aibachkhoa.com](https://aibachkhoa.com).

### Q: Report bug ở đâu?
**A:** Mở issue trên GitHub. Riêng lỗ hổng bảo mật, xem quy trình báo cáo riêng trong [SECURITY.md](./SECURITY.md).

---

## Legal & Disclaimer

### Q: Token có legal không?
**A:** Tùy thuộc vào jurisdiction của bạn. Tham khảo luật sư về:
- Securities laws
- Token classification
- Tax implications
- Regulatory compliance

### Q: Có warranty không?
**A:** Không. Token được cung cấp "as is" theo Apache License 2.0. Không có bảo đảm. Sử dụng với trách nhiệm của bạn.

### Q: Team có trách nhiệm gì?
**A:** Team cung cấp code và documentation. Không chịu trách nhiệm về:
- Losses từ việc sử dụng token
- Security breaches
- Market performance
- Third-party integrations

---

## Quick Answers

```
Q: BKC là gì?           A: ERC-20 token on Ethereum
Q: Total supply?        A: 1,000,000,000 BKC (fixed)
Q: Có thể mint thêm?    A: Không
Q: Có thể burn?         A: Có
Q: Network nào?         A: Ethereum Mainnet
Q: Cần gì để deploy?    A: ETH, private key, RPC URL
Q: Chi phí deploy?      A: ~0.01-0.05 ETH
Q: An toàn không?       A: Có, dùng OpenZeppelin
Q: Open source?         A: Có, Apache License 2.0
```

---

**Có câu hỏi khác?**

Mở issue trên GitHub hoặc liên hệ qua [aibachkhoa.com](https://aibachkhoa.com).

---

**Last Updated**: October 2025

