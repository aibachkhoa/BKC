# BachKhoaCoin Official Website

Website chính thức và demo cho BachKhoaCoin (BKC).

## Quick Start

### Cách 1: Mở Trực Tiếp

```bash
# Mở file trong browser
open index.html
```

### Cách 2: Local Server (Khuyến nghị)

```bash
# Python
python -m http.server 8000

# Node.js
npx http-server -p 8000

# PHP
php -S localhost:8000
```

Sau đó vào: http://localhost:8000

## Features

- **Responsive Design** - Hoạt động tốt trên mọi thiết bị
- **MetaMask Integration** - Connect wallet dễ dàng
- **Real-time Balance** - Cập nhật số dư tự động
- **Transfer Function** - Chuyển BKC đơn giản
- **Modern UI** - Thiết kế đẹp và chuyên nghiệp
- **Error Handling** - Xử lý lỗi thông minh

## Customization

### Thay Đổi Contract Address

```javascript
// Trong index.html, tìm dòng:
const BKC_CONTRACT = '0x7418fF4300262A8439C06901824e72a846Ef544c';
// Đổi thành contract address của bạn
```

### Thay Đổi Màu Sắc

```css
/* Trong <style>, tìm :root và sửa: */
:root {
    --primary: #667eea;   /* Màu chính */
    --secondary: #764ba2; /* Màu phụ */
}
```

### Thay Đổi Logo

Thay file `BKC.png` trong thư mục gốc.

## Mobile Responsive

Website tự động điều chỉnh cho:
- Mobile phones
- Tablets
- Desktop
- Large screens

## Technical Stack

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with gradients and animations
- **JavaScript** - ES6+ features
- **Ethers.js** - Ethereum integration
- **Web3** - Blockchain interaction

## Deploy Options

### 1. GitHub Pages

```bash
git add .
git commit -m "Add website"
git push origin main

# Settings → Pages → Enable
# URL: https://username.github.io/repo-name/website/
```

### 2. Netlify

1. Drag & drop folder `website/` vào Netlify.com
2. Website live ngay!

### 3. Vercel

```bash
vercel --prod
```

### 4. Custom Domain

Sau khi deploy, config custom domain:
- `www.bachkhoacoin.com`
- `bkc.finance`
- etc.

## Features Breakdown

### Connect Wallet
- Auto-detect MetaMask
- Display wallet address
- Show BKC balance

### Transfer
- Input validation
- Address verification
- Transaction tracking
- Success/Error alerts

### Add to MetaMask
- One-click add token
- Auto-fill contract details

### Etherscan Integration
- Direct link to contract
- View transactions
- Verify contract code

## Security

- No server-side code
- No private key storage
- Client-side only
- MetaMask handles security

## Troubleshooting

### MetaMask not detected
- Install MetaMask extension
- Reload page

### Wrong network
- Switch to Sepolia in MetaMask

### Transaction fails
- Check BKC balance
- Check ETH for gas
- Verify recipient address

## Future Enhancements

- [ ] Price chart integration
- [ ] Transaction history
- [ ] Multi-language support
- [ ] Dark mode
- [ ] Swap integration (Uniswap widget)

## Support

Need help? Check:
- [Main README](../README.md)
- [Deployment Guide](../DEPLOYMENT_GUIDE.md)
- [FAQ](../FAQ.md)

---

*Developed by [AIBachKhoa](https://aibachkhoa.com)*

