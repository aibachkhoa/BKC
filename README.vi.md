# BachKhoaCoin (BKC)

[English](./README.md) | **Tiếng Việt**

![BachKhoaCoin Logo](./BKC.png)

BachKhoaCoin (BKC) là token ERC-20 trên Ethereum, xây dựng trên các contract đã được audit của OpenZeppelin, kèm bộ công cụ Hardhat để test, triển khai và xác minh.

## Mục lục

- [Tính năng](#tính-năng)
- [Thông tin token](#thông-tin-token)
- [Yêu cầu hệ thống](#yêu-cầu-hệ-thống)
- [Cài đặt](#cài-đặt)
- [Cấu hình](#cấu-hình)
- [Biên dịch và test](#biên-dịch-và-test)
- [Triển khai](#triển-khai)
- [Xác minh contract](#xác-minh-contract)
- [Tương tác với contract](#tương-tác-với-contract)
- [Cấu trúc dự án](#cấu-trúc-dự-án)
- [Bảo mật](#bảo-mật)
- [Tài liệu](#tài-liệu)
- [Đóng góp](#đóng-góp)
- [Giấy phép](#giấy-phép)
- [Về AIBachKhoa](#về-aibachkhoa)
- [Miễn trừ trách nhiệm](#miễn-trừ-trách-nhiệm)

## Tính năng

- **ERC-20**: tuân thủ đầy đủ tiêu chuẩn ERC-20.
- **Burnable**: người giữ token có thể đốt token của mình để giảm tổng cung.
- **Pausable**: chủ sở hữu có thể tạm dừng mọi giao dịch khi khẩn cấp.
- **EIP-2612 Permit**: phê duyệt không tốn gas bằng chữ ký.
- **Tổng cung cố định**: toàn bộ token được mint khi triển khai, không có chức năng mint thêm.
- **Ownable**: một chủ sở hữu, có thể chuyển giao quyền sở hữu.
- **Đã kiểm thử**: 27 test case cho triển khai, chuyển token, allowance, đốt token, tạm dừng, quyền sở hữu và permit.

## Thông tin token

| Thuộc tính | Giá trị |
|------------|---------|
| Tên | BachKhoaCoin |
| Ký hiệu | BKC |
| Decimals | 18 |
| Tổng cung ban đầu | 1.000.000.000 BKC (tùy chỉnh được) |
| Chuẩn | ERC-20 |
| Compiler | Solidity ^0.8.24 |
| Giấy phép | Apache-2.0 |

## Yêu cầu hệ thống

- Node.js 18 trở lên
- npm
- Git

## Cài đặt

```bash
git clone https://github.com/aibachkhoa/BKC.git
cd BKC
npm install
```

## Cấu hình

Test trên máy không cần cấu hình gì. Để triển khai lên testnet hoặc mainnet, sao chép file mẫu rồi điền thông tin:

```bash
cp .env.example .env
```

| Biến | Mục đích |
|------|----------|
| `PRIVATE_KEY` | Private key của ví triển khai |
| `SEPOLIA_RPC_URL` | RPC endpoint của Sepolia (Alchemy, Infura hoặc QuickNode) |
| `MAINNET_RPC_URL` | RPC endpoint của mainnet |
| `ETHERSCAN_API_KEY` | Dùng để xác minh contract trên Etherscan |
| `COINMARKETCAP_API_KEY` | Không bắt buộc, dùng để báo cáo chi phí gas theo USD |
| `REPORT_GAS` | Đặt `true` để bật báo cáo gas |
| `INITIAL_SUPPLY` | Tổng cung ban đầu tính theo token (chưa nhân 10^18) |

Không bao giờ commit file `.env` hoặc chia sẻ private key. File này đã có trong `.gitignore`.

API key lấy miễn phí tại [Alchemy](https://www.alchemy.com/) hoặc [Infura](https://infura.io/), [Etherscan](https://etherscan.io/apis) và [CoinMarketCap](https://coinmarketcap.com/api/).

## Biên dịch và test

```bash
npm run compile      # biên dịch contract vào artifacts/
npm test             # chạy bộ test
npm run coverage     # tạo báo cáo coverage trong coverage/
```

Để hiển thị lượng gas trong kết quả test:

```bash
REPORT_GAS=true npm test
```

## Triển khai

### Mạng local

Khởi động Hardhat node ở một terminal, rồi triển khai từ terminal khác:

```bash
npm run node
npm run deploy:localhost
```

### Sepolia testnet

Ví triển khai cần có Sepolia ETH, lấy từ faucet như [sepoliafaucet.com](https://sepoliafaucet.com/).

```bash
npm run deploy:sepolia
```

### Ethereum mainnet

Lệnh này triển khai contract thật và tốn ETH thật. Trước khi chạy, hãy test kỹ trên Sepolia, rà soát contract và đảm bảo ví triển khai đủ ETH trả phí gas.

```bash
npm run deploy:mainnet
```

Mỗi lần triển khai ghi thông tin (địa chỉ, ví triển khai, giao dịch) vào `deployments/<network>.json`.

## Xác minh contract

Sau khi triển khai lên Sepolia hoặc mainnet, xác minh mã nguồn trên Etherscan:

```bash
npx hardhat verify --network sepolia <CONTRACT_ADDRESS> "<INITIAL_SUPPLY_IN_WEI>"
```

`INITIAL_SUPPLY_IN_WEI` là số token nhân với 10^18. Với tổng cung một tỷ token:

```bash
npx hardhat verify --network sepolia 0x1234567890123456789012345678901234567890 "1000000000000000000000000000"
```

## Tương tác với contract

Các script có sẵn:

```bash
npm run info -- --network sepolia        # xem thông tin contract đã triển khai
npm run interact -- --network sepolia    # chạy các thao tác mẫu
```

Hoặc dùng Hardhat console:

```bash
npx hardhat console --network sepolia
```

```javascript
const BKC = await ethers.getContractFactory("BachKhoaCoin");
const bkc = await BKC.attach("CONTRACT_ADDRESS");

await bkc.name();
await bkc.totalSupply();
await bkc.balanceOf("ADDRESS");

await bkc.transfer("RECIPIENT_ADDRESS", ethers.parseUnits("100", 18));

// Chỉ owner
await bkc.pause();
await bkc.unpause();
```

Sau khi contract được xác minh, các hàm trên cũng dùng được trên Etherscan ở tab "Read Contract" và "Write Contract".

## Cấu trúc dự án

```
BKC/
├── contracts/
│   └── BachKhoaCoin.sol        # Contract token
├── scripts/
│   ├── deploy.js               # Triển khai
│   ├── verify.js               # Xác minh trên Etherscan
│   ├── info.js                 # Xem thông tin contract đã triển khai
│   ├── interact.js             # Các thao tác mẫu
│   ├── demo-transfer.js        # Demo chuyển token giữa các tài khoản local
│   ├── transfer-simple.js      # Script chuyển token tối giản
│   └── check-setup.js          # Kiểm tra môi trường cài đặt
├── test/
│   └── BachKhoaCoin.test.js    # Bộ test
├── website/                    # Trang giới thiệu token
├── website-examples/           # Ví dụ widget swap và tích hợp thanh toán
├── hardhat.config.js
├── .env.example
├── LICENSE
└── NOTICE
```

Các thư mục `artifacts/`, `cache/`, `coverage/` và `deployments/` được sinh tự động và không commit.

## Bảo mật

- Không commit `.env`, không chia sẻ private key. Dùng ví riêng để triển khai, và ví cứng cho mainnet.
- Contract xây trên OpenZeppelin Contracts 5.x. Bản thân dự án này chưa được bên thứ ba audit.
- Chủ sở hữu có thể tạm dừng mọi giao dịch. Hãy bảo vệ khóa của owner, và cân nhắc chuyển quyền sở hữu sang ví multisig trên mainnet.

Trước khi triển khai mainnet:

- [ ] Tất cả test đều pass
- [ ] Đã xem báo cáo coverage
- [ ] Đã triển khai và chạy thử trên Sepolia
- [ ] Code đã được review
- [ ] Đã kiểm tra chi phí gas
- [ ] Đã cân nhắc audit bên thứ ba

Xem [SECURITY.md](./SECURITY.md) để biết chi tiết và cách báo cáo lỗ hổng.

## Tài liệu

| File | Nội dung |
|------|----------|
| [QUICKSTART.md](./QUICKSTART.md) | Cài đặt nhanh và bảng lệnh |
| [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) | Hướng dẫn triển khai testnet và mainnet từng bước |
| [SECURITY.md](./SECURITY.md) | Lưu ý bảo mật và báo cáo lỗ hổng |
| [TOKENOMICS.md](./TOKENOMICS.md) | Mô hình phân bổ token mẫu |
| [FAQ.md](./FAQ.md) | Câu hỏi thường gặp |

## Đóng góp

Mọi đóng góp đều được chào đón. Fork repository, tạo feature branch rồi mở pull request. Vui lòng chạy `npm test` trước khi gửi.

## Giấy phép

Copyright 2025 [AIBachKhoa](https://aibachkhoa.com).

Phân phối theo giấy phép Apache License 2.0. Xem [LICENSE](./LICENSE) và [NOTICE](./NOTICE).

## Về AIBachKhoa

BachKhoaCoin được phát triển và giữ bản quyền bởi **[AIBachKhoa](https://aibachkhoa.com)**, đơn vị xây dựng các công cụ AI thực dụng cho lập trình viên và doanh nghiệp.

- **Sản phẩm AI**: CrewAI Platform (nền tảng chạy AI agent), BKSafe (giám sát và bảo mật cho macOS), GenVideo (tạo video bằng AI), MelodiAI (phòng thu nhạc AI).
- **Ứng dụng và game**: các ứng dụng di động như BVoice (ghi biên bản cuộc họp tiếng Việt), LocalLex (tra cứu văn bản pháp luật offline) cùng nhiều game.
- **Dịch vụ**: phát triển phần mềm theo yêu cầu, tích hợp AI, hỗ trợ và bảo trì.

Xem toàn bộ sản phẩm hoặc liên hệ hợp tác tại **[aibachkhoa.com](https://aibachkhoa.com)**.

## Miễn trừ trách nhiệm

Phần mềm được cung cấp "nguyên trạng", không kèm bất kỳ bảo đảm nào. Không nội dung nào trong repository này là lời khuyên tài chính hay đầu tư. Nhà phát triển không chịu trách nhiệm về bất kỳ tổn thất nào phát sinh từ việc sử dụng token hoặc mã nguồn này.
